/* Mobile OTP (MSG91 widget) helpers. Server only: imported by app/api/otp/request/route.js.
   Same logic as the nextjs-website signup: the browser sends/checks the OTP with MSG91 and receives a signed
   access token; the server checks that token with MSG91 before it trusts the number. */
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { cookies } from "next/headers";

const cfg = () => ({
  widgetId: process.env.MSG91_WIDGET_ID || "366c69676149343032313636",
  tokenAuth: process.env.MSG91_TOKEN_AUTH || "269369T9ch4ECa3YyN6b18ff89P1",
  authkey: process.env.MSG91_AUTHKEY || "269369AIilt1Kc05c9a1be5",
  national: process.env.MSG91_PHONE_FORMAT === "national",
});
export const otpEnabled = () => { const c = cfg(); return !!(c.widgetId && c.tokenAuth && c.authkey); };
/** Public widget settings for the browser (never the authkey) */
export const widgetConfig = () => { const c = cfg(); return { widgetId: c.widgetId, tokenAuth: c.tokenAuth }; };

/* ---------- backend API ---------- */
const API = (process.env.AUTH_API || "https://api.scrapegenius.com/api/v22/").replace(/\/?$/, "/");

export async function apiCall(method, apiPath, body = null, token = null) {
  const headers = { Accept: "application/json", "User-Agent": "Website-Client" };
  if (body !== null) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const r = await fetch(API + apiPath, {
      method, headers, body: body === null ? undefined : JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout(20000),
    });
    const j = await r.json().catch(() => null);
    const isObj = j && typeof j === "object";
    return {
      ok: r.ok && isObj, net: !isObj, status: r.status,
      data: isObj ? j.data ?? null : null,
      errors: isObj && j.errors && typeof j.errors === "object" ? j.errors : {},
    };
  } catch (e) {
    console.error("backend:", apiPath, e.message);
    return { ok: false, net: true, status: 0, data: null, errors: {} };
  }
}

/* ---------- number + token ---------- */
/** { cc, number, full } if country code + number look right, else null */
export function parsePhone(cc, number) {
  const c = String(cc || "").trim().replace(/^\+/, ""), n = String(number || "").trim().replace(/[\s-]/g, "");
  if (!/^[1-9]\d{0,3}$/.test(c) || !/^\d{6,12}$/.test(n)) return null;
  if (c === "91" && !/^[6-9]\d{9}$/.test(n)) return null;
  return { cc: c, number: n, full: c + n };
}
/** The number in the format the backend API stores */
export const apiPhone = (p) => (cfg().national ? p.number : `+${p.full}`);

/** every number-like value (10-15 digits) in an object, e.g. the verified mobile in the token payload */
const numbersIn = (v, out = []) => {
  if (v && typeof v === "object") Object.values(v).forEach((x) => numbersIn(x, out));
  else if ((typeof v === "string" || typeof v === "number") && /^\+?\d{10,15}$/.test(String(v))) out.push(String(v).replace(/^\+/, ""));
  return out;
};

/* an access token can be used once (kept for 24 h) */
const used = new Map();
function firstUse(token) {
  const now = Date.now();
  for (const [k, t] of used) if (t < now - 86400000) used.delete(k);
  if (used.has(token)) return false;
  used.set(token, now);
  return true;
}

/** { ok, error } : checks the widget token with MSG91 and that it belongs to this number */
async function verifyOtpToken(token, phone) {
  const fail = (error = "Mobile verification failed. Please verify your mobile number again.") => ({ ok: false, error });
  if (!token || token.length > 4000) return fail("Please verify your mobile number with the OTP.");
  let res;
  try {
    const r = await fetch("https://control.msg91.com/api/v5/widget/verifyAccessToken", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ authkey: cfg().authkey, "access-token": token }), cache: "no-store", signal: AbortSignal.timeout(15000),
    });
    res = { status: r.status, body: await r.json().catch(() => ({})) };
  } catch { return fail("We could not reach the verification service. Please try again in a moment."); }
  if (res.status !== 200 || String(res.body.type || "").toLowerCase() !== "success") { console.error("msg91: verifyAccessToken refused", res.status, res.body.code, res.body.message); return fail(`Mobile verification failed: ${res.body.message || "please verify your mobile number again."}`); }
  let jwt = {};
  try { jwt = JSON.parse(Buffer.from(token.split(".")[1] || "", "base64url").toString("utf8")); } catch {}
  const found = [...numbersIn(res.body), ...numbersIn(jwt)];
  if (found.length && !found.includes(phone.full) && !found.includes(phone.number)) return fail();
  if (!firstUse(token)) return fail("This verification was already used. Please verify your mobile number again.");
  return { ok: true, error: "" };
}

/** Checks the number and OTP token sent by a form -> { phone, error }. A token works once. */
export async function checkOtp(body) {
  const phone = parsePhone(body.country_code, body.phone);
  if (!phone) return { phone: null, error: "Please enter a valid mobile number and verify it with the OTP." };
  const r = await verifyOtpToken(String(body.otp_token || ""), phone);
  return r.ok ? { phone, error: "" } : { phone: null, error: r.error };
}

/* ---------- sign up steps 2 (verify e-mail) and 3 (complete) ---------- */
/* The new account's details wait for 24 hours in an encrypted httpOnly cookie (the PHP site uses its server session),
   so the step survives a page refresh. The browser cannot read the cookie's contents. */
const PENDING_COOKIE = "sg_signup";
const PENDING_TTL = 86400;
const cookieKey = () => crypto.createHash("sha256").update(`signup-pending|${process.env.SESSION_SECRET || cfg().authkey}`).digest();

export function setSignupPending(p) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", cookieKey(), iv);
  const enc = Buffer.concat([c.update(JSON.stringify(p), "utf8"), c.final()]);
  cookies().set(PENDING_COOKIE, Buffer.concat([iv, c.getAuthTag(), enc]).toString("base64url"), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/",
    maxAge: Math.max(1, PENDING_TTL - Math.floor((Date.now() - p.at) / 1000)),
  });
}

export function getSignupPending() {
  try {
    const raw = Buffer.from(cookies().get(PENDING_COOKIE)?.value || "", "base64url");
    const d = crypto.createDecipheriv("aes-256-gcm", cookieKey(), raw.subarray(0, 12));
    d.setAuthTag(raw.subarray(12, 28));
    const p = JSON.parse(Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString("utf8"));
    return Date.now() - p.at > PENDING_TTL * 1000 ? null : p;
  } catch { return null; }
}

export const clearSignupPending = () => cookies().set(PENDING_COOKIE, "", { path: "/", maxAge: 0 });
/* ---------- pending phones ---------- */
/* The backend refuses a phone number until the e-mail is verified, so a number verified at sign up waits here
   (pending-phones.json in the project root) and is saved at the user's first sign in. */
const FILE = path.join(process.cwd(), "pending-phones.json");
const MAX_TRIES = 8;
const KEEP_DAYS = 90;
const keyOf = (email) => crypto.createHash("sha256").update(String(email).trim().toLowerCase()).digest("hex");

let queue = Promise.resolve(); // one change at a time
function update(change) {
  queue = queue.then(async () => {
    let d = {};
    try { d = JSON.parse(await fs.readFile(FILE, "utf8")) || {}; } catch {}
    change(d);
    const cut = Date.now() - KEEP_DAYS * 86400000;
    for (const k of Object.keys(d)) if (!d[k] || d[k].at < cut) delete d[k];
    await fs.writeFile(FILE, JSON.stringify(d));
  }).catch((e) => console.error("pending phone:", e.message));
  return queue;
}

export const addPendingPhone = (email, phone) => update((d) => { d[keyOf(email)] = { phone, at: Date.now(), tries: 0 }; });

export const removePendingPhone = (email) => update((d) => { delete d[keyOf(email)]; });

/** Saves a phone number on the account. Sends the full profile body the API uses; the other fields keep the
    account's current values so they are not erased. */
export const savePhone = (token, phone, user = {}) => {
  const keep = (v) => String(v ?? "");
  return apiCall("POST", "restricted/update_profile_details", {
    phone: phone.startsWith("+") || cfg().national ? phone : `+${phone}`, // numbers already waiting in the file have no "+"
    country: keep(user.country) || "india",
    address: keep(user.address),
    reseller_phone: keep(user.reseller_phone),
    reseller_email: keep(user.reseller_email),
    company_name: keep(user.company_name),
    company_registered_year: keep(user.company_registered_year),
  }, token);
};

/** Saves the waiting number for this e-mail, if any. Returns true when saved. */
export async function applyPendingPhone(email, token, user = {}) {
  let entry;
  try { entry = JSON.parse(await fs.readFile(FILE, "utf8"))[keyOf(email)]; } catch { return false; }
  if (!entry?.phone || !token) return false;
  const r = await savePhone(token, entry.phone, user);
  const saved = r.status >= 200 && r.status < 300;
  console.log("phone save: at sign in", r.status, JSON.stringify(r.errors));
  await update((d) => {
    const k = keyOf(email);
    if (saved || (d[k]?.tries || 0) + 1 >= MAX_TRIES) delete d[k]; else if (d[k]) d[k].tries += 1;
  });
  return saved;
}

/* ---------- rate limit ---------- */
const hits = new Map();
const recent = (key, windowMs) => (hits.get(key) || []).filter((t) => t > Date.now() - windowMs);
export const tooMany = (key, max, windowMs) => recent(key, windowMs).length >= max;
export function hit(key, windowMs) {
  if (hits.size > 5000) hits.clear();
  hits.set(key, [...recent(key, windowMs), Date.now()]);
}
export const clearHits = (key) => hits.delete(key);
/** true = allowed (and counted), false = too many */
export function allow(key, max = 5, windowMs = 600000) {
  if (tooMany(key, max, windowMs)) return false;
  hit(key, windowMs);
  return true;
}
