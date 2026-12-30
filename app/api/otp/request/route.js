/* Sign up / sign in with mobile OTP (same behaviour as the nextjs-website signup).
   GET  -> widget settings for the browser
   POST -> { action: "signup" | "login" | "google" | "save-phone", ... } */
import { NextResponse } from "next/server";
import {
  otpEnabled, widgetConfig, apiCall, checkOtp, forgetNumber, apiPhone,
  addPendingPhone, applyPendingPhone, savePhone, allow,
} from "@/shared/apis/otp-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* errors use the backend's shape, so the forms read them the same way as before */
const fail = (errors, status = 400) => NextResponse.json({ errors }, { status });
const ok = (data) => NextResponse.json({ data });
const passOn = (r) => fail(r.net ? { email: "Something went wrong. Please try again after some time." } : r.errors, r.status >= 400 ? r.status : 502);

const parentEmail = (body) => process.env.PARENT_EMAIL || String(body.ParentEmail || "");

export async function GET() {
  return NextResponse.json(otpEnabled() ? { enabled: true, ...widgetConfig() } : { enabled: false });
}

/** Adds the verified number waiting from sign up, and says whether a number still has to be verified */
async function finishLogin(data) {
  const { user, access_token: token } = data;
  const hadPending = await applyPendingPhone(user.email || "", token, user);
  return ok({ ...data, phoneRequired: !hadPending && otpEnabled() && !String(user.phone || "").trim() });
}

async function login(body) {
  const r = await apiCall("POST", "login", { email: body.email, password: body.password });
  if (!r.ok || !r.data?.user || !r.data?.access_token) return passOn(r);
  return r.data.user.verified ? finishLogin(r.data) : ok(r.data);
}

async function google(body) {
  const r = await apiCall("POST", "signuploginwithgoogle", { googletoken: body.googletoken, ParentEmail: parentEmail(body) });
  const { user, access_token: token } = r.data || {};
  if (!r.ok || !user || !token) return passOn(r);
  if (!user.verified) { // send the verification mail
    await apiCall("POST", "verification", { email: user.email || "" }, token);
    return fail({ email: "A mail has been sent to verify (it may be in spam). Please verify." }, 403);
  }
  return finishLogin(r.data);
}

async function signup(body, request) {
  let phone = null;
  if (otpEnabled()) { // the OTP token is checked with MSG91 before the account is created
    const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
    if (!allow(`signup|${ip}`, 12)) return fail({ otp: "Too many attempts. Please wait a few minutes and try again." }, 429);
    const o = await checkOtp(body);
    if (o.error) return fail({ otp: o.error });
    phone = o.phone;
  }
  const { name, email, password, confirmPassword } = body;
  const number = phone ? apiPhone(phone) : "";
  const create = (withPhone) => apiCall("POST", "signup", {
    name, email, phone: withPhone ? number : "", password, confirmPassword, rememberMe: true, otp: "", otp_verified: withPhone, ParentEmail: parentEmail(body),
  });
  let r = await create(!!number);
  // if the backend refuses the request only because of the number, create the account without it
  if (number && !r.ok && !r.net && r.status < 500 && !r.errors.email && !r.errors.password) {
    console.error("signup with phone refused:", r.status, JSON.stringify(r.errors));
    r = await create(false);
  }
  if (!r.ok) return passOn(r);
  if (number) await addPendingPhone(email, number); // backup: saved again at the first sign in
  await saveProfileAfterSignup({ name, email, password }, number);
  forgetNumber();
  return ok(r.data);
}

/** Saves name, country and the verified number right after the account is created */
async function saveProfileAfterSignup({ name, email, password }, phone) {
  const l = await apiCall("POST", "login", { email, password });
  if (!l.ok || !l.data?.access_token) { console.error("phone save: login after signup failed", l.status); return; }
  const r = await apiCall("POST", "restricted/update_profile_details", { name, email, phone, country: "india" }, l.data.access_token);
  console.log("phone save: after signup", r.status, JSON.stringify(r.errors));
}

async function savePhoneNumber(body, request) {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (!allow(`phone-save|${ip}`, 10)) return fail({ otp: "Too many attempts. Please wait a few minutes." }, 429);
  const o = await checkOtp(body);
  if (o.error) return fail({ otp: o.error });
  const r = await savePhone(String(body.authToken || ""), apiPhone(o.phone), body);
  if (r.status >= 200 && r.status < 300) { forgetNumber(); return ok({ saved: true }); }
  return fail({ otp: "We could not save your number right now. Please try again." }, r.status === 401 ? 401 : 502);
}

const actions = { signup, login, google, "save-phone": savePhoneNumber };

export async function POST(request) {
  try {
    const body = await request.json();
    const run = Object.hasOwn(actions, body.action) ? actions[body.action] : null;
    if (!run) return fail({ email: "Invalid request" });
    return await run(body, request);
  } catch (error) {
    console.error("auth request error:", error.message);
    return fail({ email: "Something went wrong. Please try again after some time." }, 500);
  }
}
