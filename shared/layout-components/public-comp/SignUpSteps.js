"use client"
/* Sign up steps 2 (verify e-mail) and 3 (complete), same flow as signup.php + signupStep.php on the PHP website. */
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signupStep } from "@/shared/apis/api";

const primaryCls = "w-full py-3 px-5 inline-flex justify-center items-center gap-3 rounded-md border border-transparent font-semibold bg-indigo-300 text-white hover:bg-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all text-lg disabled:opacity-50";
const outlineCls = "w-full py-2 px-5 inline-flex justify-center items-center rounded-md border border-indigo-300 font-semibold text-indigo-500 hover:bg-indigo-100 focus:outline-none transition-all text-sm disabled:opacity-50";

const SignUpSteps = ({ account, onRestart }) => {
    const router = useRouter()
    const [ busy, setBusy ] = useState("")
    const [ note, setNote ] = useState({ text: "", bad: false })
    const [ done, setDone ] = useState("") // final message
    const [ expired, setExpired ] = useState(false)
    const [ wait, setWait ] = useState(0) // resend countdown (seconds)

    useEffect(()=>{
        if (wait <= 0) return undefined;
        const t = setTimeout(() => setWait((w) => w - 1), 1000);
        return () => clearTimeout(t);
    }, [wait])

    useEffect(()=>{
        if (!done) return undefined;
        const t = setTimeout(() => router.push("/signin"), 6000);
        return () => clearTimeout(t);
    }, [done])

    const run = async (action) => {
        setBusy(action)
        setNote({ text: "", bad: false })
        try {
            const r = await signupStep(action)
            if (r.wait) setWait(r.wait)
            if (r.status === "done") setDone(r.message)
            else if (r.status === "restarted") onRestart()
            else {
                if (r.status === "expired") setExpired(true)
                setNote({ text: r.message, bad: r.status === "error" || r.status === "not_verified" })
            }
        } catch {
            setNote({ text: "We could not reach the server. Please try again.", bad: true })
        } finally {
            setBusy("")
        }
    }

    const steps = [
        ...(account.hasPhone ? [{ label: "Mobile verified", icon: "ri-checkbox-circle-line", state: "done" }] : []),
        { label: "Verify email", icon: "ri-mail-line", state: done ? "done" : "now" },
        { label: "Complete", icon: "ri-check-line", state: done ? "done" : "next" },
    ]
    const stateCls = { done: "bg-green-100 text-green-700", now: "bg-indigo-200 text-indigo-700", next: "bg-white text-gray-400" }

    return (
        <main id="content" className="w-full max-w-md mx-auto px-8 py-12 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 rounded-xl shadow-lg lg:shadow-none" role="status" aria-live="polite">
            <div className="flex flex-col gap-4 text-center">
                <ol className="flex gap-2 text-xs font-semibold" aria-label="Sign-up steps">
                    {steps.map((s) => (
                        <li key={s.label} className={`flex-1 rounded-md px-2 py-2 ${stateCls[s.state]}`}>
                            <i className={`${s.icon} block text-lg`}></i>{s.label}
                        </li>
                    ))}
                </ol>

                <h2 className="text-2xl font-bold text-gray-700">{done ? "Sign up complete" : "Verify your email"}</h2>
                <p className="text-sm text-gray-600">
                    {done || <>Your account is created. We have sent a verification link to <b>{account.email}</b>. Open it (check spam too), then come back here and click <b>Complete sign up</b>.</>}
                </p>

                {
                    !done && !expired &&
                    <>
                        <button type="button" className={primaryCls} disabled={!!busy} onClick={()=>run("complete")}>
                            { busy === "complete" ? <span className="animate-pulse">Please wait...</span> : "I have verified, Complete sign up" }
                        </button>
                        <button type="button" className={outlineCls} disabled={!!busy || wait > 0} onClick={()=>run("resend")}>
                            { wait > 0 ? `Resend verification email (${wait}s)` : "Resend verification email" }
                        </button>
                    </>
                }

                { note.text && <p className={`text-sm font-semibold ${note.bad ? "text-red-500" : "text-green-600"}`}>{note.text}</p> }

                { (done || expired) && <Link href={"/signin"} className={primaryCls}>Go to Sign in</Link> }

                {
                    !done &&
                    <p className="text-xs text-gray-500">
                        Wrong email?{" "}
                        <button type="button" className="font-semibold text-indigo-500 hover:underline" disabled={!!busy} onClick={()=>run("restart")}>Start a new sign up</button>
                    </p>
                }
            </div>
        </main>
    )
}

export default SignUpSteps
