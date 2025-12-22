import React, { useState, useRef, useEffect } from 'react'
import { GravityStarsBackground } from '../animate-ui/components/backgrounds/gravity-stars'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import './verify.css'

function Verify() {
    const { email } = useParams()
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [Loding, setLoding] = useState(true)
    const inputRefs = useRef([])
    let navigate = useNavigate();
    async function verify() {

        let res = await axios.post(`http://192.46.209.204:5000/verify/${email}`)

        // console.log(res.data);

        if (res.data.status == false && res.data.loggedin == false) {
            navigate("/login")

        }

        if (res.data.message) {
            toast.error(res.data.message)
        }

        if (res.data.status == true) {
            setLoding(false)

            toast.success("verification code sent")
        }

    }
    useEffect(() => {

        verify()

    }, [])


    const handleOtpChange = (index, value) => {
        const numValue = value.replace(/\D/g, '')
        if (numValue.length > 1) return

        const newOtp = [...otp]
        newOtp[index] = numValue
        setOtp(newOtp)

        if (numValue && index < 5) {
            inputRefs.current[index + 1]?.focus()
        }
    }

    const handleBackspace = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus()
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const otpCode = otp.join('')

        if (otpCode.length !== 6) {
            toast.error('Please enter all 6 digits')
            return
        }

        try {
            // console.log(otpCode);
            
            let res=await axios.post("http://192.46.209.204:5000/check",{otp:otpCode})

            if(res.data.success==false){
                toast.error(res.data.message)
            }

            else if(res.data.success==true){
                toast.success(res.data.message)

                navigate("/")
            }
            

            
        } catch (error) {
            console.error(error)
            toast.error('Verification failed')
        }
    }

    return (
        <>
            <GravityStarsBackground className="fixed inset-0 w-full h-full bg-black -z-50 text-white" />

            <div className="w-full min-h-screen flex justify-center items-center p-4 sm:p-8 lg:py-12">
                <form
                    onSubmit={handleSubmit}
                    className="backdrop-blur-sm bg-white/4 shadow-2xl rounded-3xl px-6 sm:px-10 py-8 sm:py-10 w-full max-w-md flex flex-col gap-6 border border-white/12"
                >
                    {/* LOGO + TITLE */}
                    <div className="flex flex-col items-center mb-2 text-center">
                        <div className="mb-3 p-3 rounded-full bg-linear-to-r from-[#6C63FF] to-blue-500 shadow-lg shadow-[#6C63FF]/50">
                            <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
                                <circle cx="24" cy="24" r="24" fill="white" opacity="0.1" />
                                <text x="50%" y="55%" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif" dy=".3em">LC</text>
                            </svg>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-white via-[#6C63FF] to-blue-400 tracking-tight">Let's Colab</h1>
                        <p className="text-sm text-white/70 mt-2">Verify your email</p>
                        <p className="text-xs text-white/50 mt-1 flex justify-center items-center">

                            We sent a code to

                            {Loding ? (

                                <span className="inline-flex items-center gap-1 ml-1">
                                    <span className="loading-spinner"></span>
                                </span>


                            ) : (
                                " " +
                                email
                            )}

                        </p>
                    </div>

                    {/* OTP INPUTS */}
                    <div className="flex justify-center gap-2 sm:gap-3 w-full">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(ref) => (inputRefs.current[index] = ref)}
                                type="text"
                                maxLength="1"
                                value={digit}
                                disabled={Loding}
                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                onKeyDown={(e) => handleBackspace(index, e)}
                                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/15 text-white text-center text-lg font-bold border-2 border-white/30 focus:outline-none focus:border-[#6C63FF] focus:bg-white/20 focus:shadow-lg focus:shadow-[#6C63FF]/20 transition-all"
                                placeholder="0"
                            />
                        ))}
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                        type="submit"
                        className="mt-4 py-3.5 rounded-xl bg-linear-to-r from-[#6C63FF] to-blue-500 text-white font-semibold text-base shadow-lg shadow-[#6C63FF]/40 hover:shadow-xl hover:shadow-[#6C63FF]/60 hover:scale-105 transition-all duration-300 active:scale-95"
                    >
                        Verify
                    </button>

                    {/* RESEND LINK */}
                    <div className="text-center text-white/70 text-sm">
                        Didn't receive a code?{' '}
                        <button
                            type="button"
                            onClick={verify}
                            className="text-[#6C63FF] hover:text-blue-400 font-semibold transition-colors"
                        >
                            Resend
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Verify