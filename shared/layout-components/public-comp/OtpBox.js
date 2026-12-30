"use client"
/* Mobile number + OTP block using the MSG91 widget with our own UI (same logic as nextjs-website OtpBox).
   After a correct OTP the widget returns a signed token; the server checks it before it trusts the number. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";

const SCRIPTS = ["https://verify.msg91.com/otp-provider.js", "https://verify.phone91.com/otp-provider.js"];
const SLOW = "The verification service did not answer. Please try again. (On localhost the MSG91 captcha does not work: test on your real domain, or switch the widget captcha off in MSG91 while testing.)";
const digits = (s) => String(s).replace(/\D/g, "");
const msgOf = (r) => (r && (r.message || r.error || r.msg) ? String(r.message || r.error || r.msg) : "");

const inputCls = "py-2 px-3 block w-full border-gray-200 rounded-sm text-sm focus:border-primary focus:ring-primary dark:bg-bgdark dark:border-white/10 dark:text-white/70";
const linkCls = "text-blue-500 hover:text-blue-700 hover:underline disabled:opacity-50";

/** { enabled, widgetId, tokenAuth } from the server, null while loading */
export function useOtpConfig() {
    const [ config, setConfig ] = useState(null)
    useEffect(()=>{
        axios.get('/api/otp/request/').then(r=>setConfig(r.data)).catch(()=>setConfig({ enabled: false }))
    }, [])
    return config
}

function phoneError(cc, num) {
    const c = digits(cc), n = digits(num);
    if (!/^[1-9]\d{0,3}$/.test(c)) return "Enter the country code, e.g. +91.";
    if (c === "91" ? !/^[6-9]\d{9}$/.test(n) : !/^\d{6,12}$/.test(n)) return c === "91" ? "Enter a valid 10-digit mobile number." : "Enter a valid mobile number.";
    return "";
}

/* the widget runs a captcha first; if it cannot finish no callback ever comes back, so give up after 15 s */
function guarded(ok, bad, onTimeout) {
    let done = false;
    const t = setTimeout(() => { if (!done) { done = true; onTimeout(); } }, 15000);
    const once = (fn) => (r) => { if (!done) { done = true; clearTimeout(t); fn(r); } };
    return [once(ok), once(bad)];
}

/**
 * onChange({ country_code, phone, otp_token, verified }) is called whenever one of these changes.
 * canSend() may return an error text to stop the first OTP (e.g. name / e-mail not filled yet).
 */
const OtpBox = ({ widget, onChange, canSend, resetSignal = 0 }) => {
    const state = useRef({ ready: false, failed: false, reqId: null })
    const [ cc, setCc ] = useState("+91")
    const [ phone, setPhone ] = useState("")
    const [ code, setCode ] = useState("")
    const [ token, setToken ] = useState("")
    const [ step, setStep ] = useState("idle") // idle -> sent -> verified
    const [ note, setNote ] = useState({ text: "", bad: false })
    const [ busy, setBusy ] = useState(false)
    const [ wait, setWait ] = useState(0) // resend countdown (seconds)

    const say = (text, bad = false) => setNote({ text, bad })

    useEffect(()=>{
        onChange({ country_code: cc, phone, otp_token: token, verified: step === "verified" })
    }, [cc, phone, token, step])

    /* load the MSG91 widget script (exposeMethods: sendOtp / verifyOtp / retryOtp on window) */
    useEffect(()=>{
        const start = () => {
            if (typeof window.initSendOTP !== "function") { state.current.failed = true; return; }
            window.initSendOTP({ widgetId: widget.widgetId, tokenAuth: widget.tokenAuth, exposeMethods: true, success() {}, failure() {} });
            state.current.ready = true;
        };
        if (typeof window.initSendOTP === "function") { start(); return; }
        const load = (i) => {
            const s = document.createElement("script");
            s.src = SCRIPTS[i]; s.async = true;
            s.onload = start;
            s.onerror = () => { if (i + 1 < SCRIPTS.length) load(i + 1); else state.current.failed = true; };
            document.head.appendChild(s);
        };
        load(0);
    }, [widget.widgetId, widget.tokenAuth])

    useEffect(()=>{
        if (wait <= 0) return undefined;
        const t = setTimeout(() => setWait((w) => w - 1), 1000);
        return () => clearTimeout(t);
    }, [wait])

    /* the widget needs a moment after loading */
    const whenReady = useCallback((fn) => {
        let tries = 0;
        (function go() {
            const w = state.current;
            if (w.ready) return fn();
            if (w.failed || ++tries > 40) { say("Could not load the verification service. Please refresh the page and try again.", true); setBusy(false); return undefined; }
            return setTimeout(go, 250);
        })();
    }, [])

    const send = (isRetry = false) => {
        const err = (!isRetry && canSend && canSend()) || phoneError(cc, phone);
        if (err) { say(err, true); return; }
        setBusy(true); say("Sending OTP...");
        whenReady(() => {
            const [ok, bad] = guarded(
                (r) => { state.current.reqId = msgOf(r) || state.current.reqId; setStep("sent"); setBusy(false); say(`OTP sent to +${digits(cc)}${digits(phone)}.`); setWait(30); },
                (r) => { setBusy(false); say(msgOf(r) || "Could not send the OTP. Please check the number and try again.", true); },
                () => { setBusy(false); say(SLOW, true); },
            );
            if (isRetry && typeof window.retryOtp === "function") window.retryOtp("11", ok, bad, state.current.reqId);
            else window.sendOtp(digits(cc) + digits(phone), ok, bad);
        });
    }

    const verify = () => {
        const v = digits(code);
        if (v.length < 4) { say("Enter the OTP you received.", true); return; }
        setBusy(true); say("Checking...");
        whenReady(() => {
            const [ok, bad] = guarded(
                (r) => {
                    setBusy(false);
                    const t = msgOf(r);
                    if (!t) { say("Verification did not complete. Please try again.", true); return; }
                    setToken(t); setStep("verified"); setWait(0); say("OTP verified successfully!");
                },
                (r) => { setBusy(false); say(msgOf(r) || "Wrong OTP. Please try again.", true); },
                () => { setBusy(false); say(SLOW, true); },
            );
            window.verifyOtp(v, ok, bad, state.current.reqId);
        });
    }

    const changeNumber = () => { setStep("idle"); setCode(""); setToken(""); state.current.reqId = null; setWait(0); say(""); }
    /* the server refused the verification: the number has to be verified again */
    useEffect(()=>{ if(resetSignal) changeNumber() }, [resetSignal])
    const enter = (fn) => (e) => { if (e.key === "Enter") { e.preventDefault(); fn(); } }
    const locked = step !== "idle"

    return (
        <>
            <div>
                <label className="block text-sm mb-2 dark:text-white">Phone Number</label>
                <div className="relative flex justify-between items-center gap-2">
                    <div className="w-20 shrink-0">
                        <input type="tel" value={cc} onChange={(e)=>setCc(e.target.value)} maxLength={5} aria-label="Country code" readOnly={locked} className={inputCls} />
                    </div>
                    <input type="tel" name="phone" value={phone} onChange={(e)=>setPhone(e.target.value)} onKeyDown={enter(()=>{ if(step === "idle") send() })}
                        placeholder="Enter your phone" maxLength={14} inputMode="numeric" readOnly={locked} className={inputCls} required />
                    {
                        step !== "verified" &&
                        <div className="shrink-0 text-end whitespace-nowrap">
                            <button type="button" disabled={busy && step === "idle"} className={linkCls} onClick={()=> step === "sent" ? changeNumber() : send()}>
                                { step === "sent" ? "Change" : busy ? "Sending..." : "Send OTP" }
                            </button>
                        </div>
                    }
                </div>
                {
                    note.text &&
                    <span className={`${note.bad ? "text-red-500" : "text-green-500 italic"} text-xs font-bold`} aria-live="polite">{note.text}</span>
                }
            </div>
            {
                step === "sent" &&
                <div>
                    <label className="block text-sm mb-2 dark:text-white">Enter OTP</label>
                    <div className="relative flex justify-between items-center">
                        <input type="text" value={code} onChange={(e)=>setCode(e.target.value)} onKeyDown={enter(verify)} placeholder="Enter OTP"
                            className={inputCls} maxLength={8} inputMode="numeric" autoComplete="one-time-code" autoFocus />
                        <div className="w-28 text-end">
                            <button type="button" disabled={busy} className={linkCls} onClick={verify}>Verify OTP</button>
                        </div>
                    </div>
                    <button type="button" disabled={wait > 0 || busy} className={`${linkCls} text-xs mt-1`} onClick={()=>send(true)}>
                        { wait > 0 ? `Resend OTP in ${wait}s` : "Resend OTP" }
                    </button>
                </div>
            }
        </>
    )
}

export default OtpBox
