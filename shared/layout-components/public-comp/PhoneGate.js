"use client"
/* Shown after a Google sign in of an account without a mobile number: the user is signed in only after the
   number is verified with OTP (same as verify-phone.php on the PHP website). */
import React, { useRef, useState } from "react";
import { savePhone } from "@/shared/apis/api";
import OtpBox, { useOtpConfig } from "./OtpBox";

const PhoneGate = ({ session, onDone, onCancel }) => {
    const config = useOtpConfig()
    const otp = useRef({ verified: false })
    const [ error, setError ] = useState("")
    const [ otpReset, setOtpReset ] = useState(0)
    const [ loading, setLoading ] = useState(false)

    const handleSubmit = async (e)=>{
        e.preventDefault()
        if(!otp.current.verified) {
            setError("Please verify your mobile number with the OTP.")
            return
        }
        setError("")
        setLoading(true)
        try {
            await savePhone({ ...otp.current, authToken: session.access_token, country: session.user.country, address: session.user.address })
            onDone(session)
        } catch (err) {
            if(err.response?.status === 401) onCancel()
            else {
                setOtpReset((n) => n + 1) // the OTP token works once
                setError(err.response?.data?.errors?.otp || "We could not save your number right now. Please try again.")
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-white dark:bg-bgdark flex justify-center items-center">
            <main className="w-full max-w-md mx-auto p-6">
                <div className="p-4 sm:p-7">
                    <div className="text-center">
                        <h1 className="block text-2xl font-bold text-gray-800 dark:text-white">Verify your mobile number</h1>
                        <p className="text-sm text-gray-600 dark:text-white/70 mt-2">Hi <b>{session.user.name || "there"}</b>, please add and verify your mobile number to continue.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="grid gap-y-4 mt-5">
                        {
                            config?.enabled &&
                            <OtpBox widget={config} resetSignal={otpReset} onChange={(value)=>{ otp.current = value }} />
                        }
                        { error && <p className="text-red-500 text-xs text-center">{error}</p> }
                        <button type="submit"
                            className={`py-2 px-3 inline-flex justify-center items-center gap-2 rounded-sm border border-transparent font-semibold bg-primary text-white hover:bg-primary focus:outline-none focus:ring-0 transition-all text-sm ${loading ? "opacity-[0.6]" : ""}`}>
                            { loading ? <span className="animate-pulse">Please wait...</span> : "Save and continue" }
                        </button>
                        <p className="text-center text-sm text-gray-600 dark:text-white/70">
                            Not you?
                            <button type="button" onClick={onCancel} className="text-primary decoration-2 hover:underline font-medium ms-1">Log out</button>
                        </p>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default PhoneGate
