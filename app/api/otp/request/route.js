/* Sign up / sign in with mobile OTP. Same flow as the PHP reseller website
   (indexs.php, signupStep.php, logins.php, savePhone.php).
   GET  -> widget settings for the browser + a sign up waiting at "verify your email"
   POST -> { action: "signup" | "signup-resend" | "signup-complete" | "signup-restart" | "login" | "google" | "save-phone", ... } */
import { NextResponse } from "next/server";
import {
  otpEnabled, widgetConfig, apiCall, checkOtp, apiPhone, addPendingPhone, applyPendingPhone, removePendingPhone, savePhone,
  setSignupPending, getSignupPending, clearSignupPending, allow, tooMany, hit, clearHits,
} from "@/shared/apis/otp-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GOOGLE_CLIENT_ID = "814721069109-v5vk5ahio8guutc53ha8vsjkh36raa7d.apps.googleusercontent.com";
const RESEND_WAIT = 60; // seconds between "Resend" clicks
const RESEND_MAX = 5; // resends per sign up
const LOGIN_WINDOW = 900000; // 15 minutes
const VERIFY_MAIL = "A mail has been sent to verify (it may be in spam). Please verify.";
const UNREACHABLE = "We could not reach the server. Please try again.";

/* errors use the backend's shape, so the forms read them the same way as before */
const fail = (errors, status = 400) => NextResponse.json({ errors }, { status });
const ok = (data) => NextResponse.json({ data });
const passOn = (r) => fail(r.net ? { email: "Something went wrong. Please try again after some time." } : r.errors, r.status >= 400 ? r.status : 502);

const parentEmail = (body) => process.env.PARENT_EMAIL || String(body.ParentEmail || "");
const clientIp = (request) => (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
const stepInfo = (p) => ({ email: p.email, hasPhone: !!p.phone });

/** true when the request comes from a page of this website */
function sameOrigin(request) {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin" || site === "none";
  const from = request.headers.get("origin") || request.headers.get("referer");
  if (!from) return true;
  try {
    const host = new URL(from).host.toLowerCase();
    return [request.headers.get("x-forwarded-host"), request.headers.get("host")].some((h) => String(h || "").toLowerCase() === host);
  } catch { return false; }
}

export async function GET() {
  const p = getSignupPending();
  const pending = p ? stepInfo(p) : null;
  return NextResponse.json(otpEnabled() ? { enabled: true, ...widgetConfig(), pending } : { enabled: false, pending });
}

/* ---------- sign up ---------- */
/** Signs in with the new account. Works before the e-mail is verified. */
async function signupLogin({ email, password }) {
  const r = await apiCall("POST", "login", { email, password, ParentEmail: "youremail@gmail.com" });
  return { token: r.data?.access_token || "", verified: !!r.data?.user?.verified, status: r.status, user: r.data?.user || {} };
}

/** Keeps the account for steps 2 and 3 (verify e-mail, complete) */
function openStep({ email, password }, phone, token) {
  const p = { email, password, phone, token: String(token || "").slice(0, 1500), at: Date.now() };
  setSignupPending(p);
  return ok(stepInfo(p));
}

async function signup(body, request) {
  if (!allow(`signup|${clientIp(request)}`, 12)) return fail({ otp: "Too many attempts. Please wait a few minutes and try again." }, 429);
  const { name, email, password } = body;
  if (String(password || "").length < 8) return fail({ password: "password length must be 8 or more" });

  let number = "";
  if (otpEnabled()) { // the OTP token is checked with MSG91 before the account is created
    const o = await checkOtp(body);
    if (o.error) return fail({ otp: o.error });
    number = apiPhone(o.phone);
  }

  const r = await apiCall("POST", "signup", { name, email, password, ParentEmail: parentEmail(body) });
  const { user, access_token: token } = r.data || {};
  if (user) {
    // the number waits until the e-mail is verified (step 3, or the first sign in)
    if (number) {
      await addPendingPhone(email, number);
      if (user.verified && token) await applyPendingPhone(email, token, user);
    }
    return openStep({ email, password }, number, token);
  }

  // Already registered: if the password is right, this is the same person coming back
  if (/alre?ady|registered|exist/i.test(String(r.errors.email || ""))) {
    const again = await signupLogin({ email, password });
    if (again.token && !again.verified) {
      if (number) await addPendingPhone(email, number);
      return openStep({ email, password }, number, again.token);
    }
    if (again.token) {
      if (number) { await addPendingPhone(email, number); await applyPendingPhone(email, again.token, again.user); }
      return fail({ email: "This email is already registered and verified. Please sign in." }, 409);
    }
    return fail({ email: "This email is already registered. Please sign in, or use Forgot password." }, 409);
  }
  return passOn(r);
}

/** Steps 2 and 3 work only for the sign up started in this browser */
function step(handler) {
  return async (body, request) => {
    if (!allow(`signup-step|${clientIp(request)}`, 40)) return ok({ status: "error", message: "Too many requests. Please wait a few minutes." });
    const p = getSignupPending();
    if (!p) return ok({ status: "expired", message: "This sign-up page has expired. Please sign in; if your email is verified, your mobile number will be saved then." });
    return handler(p);
  };
}

/** Sends the verification e-mail again */
const resend = step(async (p) => {
  const wait = RESEND_WAIT - Math.floor((Date.now() - (p.resentAt || 0)) / 1000);
  if (wait > 0) return ok({ status: "wait", wait, message: `Please wait ${wait} seconds before asking again.` });
  if ((p.resends || 0) >= RESEND_MAX) return ok({ status: "error", message: "Too many resends. Please check your spam folder or contact us." });

  let token = p.token;
  let status = token ? (await apiCall("POST", "verification", { email: p.email }, token)).status : 401;
  if (status === 401 || status === 403) { // old token: sign in for a fresh one and try once more
    const l = await signupLogin(p);
    if (l.verified) return ok({ status: "verified", message: "Your email is already verified. Click Complete sign up." });
    if (l.token) { token = l.token.slice(0, 1500); status = (await apiCall("POST", "verification", { email: p.email }, l.token)).status; }
  }
  if (status < 200 || status >= 300) {
    console.error("signup: resend verification", status);
    return ok({ status: "error", message: status === 0 ? UNREACHABLE : "Could not send the email right now. Please try again in a minute." });
  }
  setSignupPending({ ...p, token, resentAt: Date.now(), resends: (p.resends || 0) + 1 });
  return ok({ status: "sent", wait: RESEND_WAIT, message: `Verification email sent again to ${p.email}. Please check your inbox and spam folder.` });
});

/** Last step: the e-mail must be verified, then the mobile number is saved on the account */
const complete = step(async (p) => {
  const l = await signupLogin(p);
  if (!l.token) {
    console.error("signup: complete could not sign in", l.status);
    return ok({ status: "error", message: l.status === 0 ? UNREACHABLE : "We could not finish your sign up right now. Please try again in a minute." });
  }
  if (!l.verified) return ok({ status: "not_verified", message: `Your email is not verified yet. Open the link we sent to ${p.email} (check spam too), then click Complete sign up again.` });

  let saved = true;
  if (p.phone) {
    await addPendingPhone(p.email, p.phone); // if saving fails now, the next sign in tries again
    // the number comes from the sign up cookie, so it is sent even if the pending file could not be written
    const r = await savePhone(l.token, p.phone, l.user);
    saved = !!String((await signupLogin(p)).user.phone || "").trim(); // read back: is it really on the account?
    console.log("phone save: complete sign up", r.status, JSON.stringify(r.data ?? r.errors), "on account:", saved);
    if (saved) await removePendingPhone(p.email);
  }
  clearSignupPending();
  return ok({
    status: "done",
    message: saved
      ? "Your email and mobile number are verified. Your account is ready. Please sign in."
      : "Your email is verified and your account is ready. Your mobile number will be saved when you sign in.",
  });
});

/** "Wrong email? Start a new sign up" */
async function restart() {
  clearSignupPending();
  return ok({ status: "restarted" });
}

/* ---------- sign in ---------- */
/** Saves a number waiting from sign up; an account that still has no phone must verify one before continuing */
async function finishLogin(data) {
  const { user, access_token: token } = data;
  const hadPending = await applyPendingPhone(user.email || "", token, user);
  return ok({ ...data, phoneRequired: !hadPending && otpEnabled() && !String(user.phone || "").trim() });
}

async function login(body, request) {
  // at most 8 failed attempts per e-mail+IP and 40 per IP in 15 minutes
  const ip = clientIp(request);
  const userKey = `login|${ip}|${String(body.email || "").trim().toLowerCase()}`;
  const ipKey = `login-ip|${ip}`;
  if (tooMany(userKey, 8, LOGIN_WINDOW) || tooMany(ipKey, 40, LOGIN_WINDOW)) return fail({ email: "Too many sign-in attempts. Please wait 15 minutes and try again." }, 429);

  const r = await apiCall("POST", "login", { email: body.email, password: body.password, ParentEmail: "youremail@gmail.com" });
  const { user, access_token: token } = r.data || {};
  if (!user) {
    if (!r.net) { hit(userKey, LOGIN_WINDOW); hit(ipKey, LOGIN_WINDOW); }
    return passOn(r);
  }
  if (!user.verified) { // send the verification mail; no session for an unverified account
    await apiCall("POST", "verification", { email: user.email }, token);
    return ok({ user: { email: user.email, verified: false } });
  }
  clearHits(userKey);
  return finishLogin(r.data);
}

async function googleTokenValid(idToken) {
  try {
    const r = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`, { cache: "no-store", signal: AbortSignal.timeout(15000) });
    const p = await r.json();
    return r.ok && p.aud === GOOGLE_CLIENT_ID && Number(p.exp) >= Date.now() / 1000;
  } catch { return false; }
}

async function google(body) {
  if (!(await googleTokenValid(String(body.googletoken || "")))) return fail({ email: "Invalid or expired Google token" }, 401);
  const r = await apiCall("POST", "signuploginwithgoogle", { googletoken: body.googletoken, ParentEmail: parentEmail(body) });
  const { user, access_token: token } = r.data || {};
  if (!user || !token) return passOn(r);
  if (!user.verified) {
    await apiCall("POST", "verification", { email: user.email || "" }, token);
    return fail({ email: VERIFY_MAIL }, 403);
  }
  return finishLogin(r.data);
}

async function savePhoneNumber(body, request) {
  if (!allow(`phone-save|${clientIp(request)}`, 10)) return fail({ otp: "Too many attempts. Please wait a few minutes." }, 429);
  if (!body.authToken) return fail({ otp: "Please sign in again." }, 401);
  const o = await checkOtp(body);
  if (o.error) return fail({ otp: o.error });
  const r = await savePhone(String(body.authToken), apiPhone(o.phone), body.user || {});
  console.log("phone save: after google sign in", r.status, JSON.stringify(r.errors));
  if (r.status >= 200 && r.status < 300) return ok({ saved: true });
  if (r.status === 401) return fail({ otp: "Your session has expired. Please sign in again." }, 401);
  return fail({ otp: "We could not save your number right now. Please try again." }, 502);
}

const actions = {
  signup, "signup-resend": resend, "signup-complete": complete, "signup-restart": restart,
  login, google, "save-phone": savePhoneNumber,
};

export async function POST(request) {
  try {
    if (!sameOrigin(request)) return fail({ email: "Request blocked." }, 403);
    const body = await request.json();
    const run = Object.hasOwn(actions, body.action) ? actions[body.action] : null;
    if (!run) return fail({ email: "Invalid request" });
    return await run(body, request);
  } catch (error) {
    console.error("auth request error:", error.message);
    return fail({ email: "Something went wrong. Please try again after some time." }, 500);
  }
}
