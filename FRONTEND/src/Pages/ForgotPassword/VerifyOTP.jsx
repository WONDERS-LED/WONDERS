import React from 'react'
import { useEffect } from 'react'


const VerifyOTP = ({ loading, coolDown, setCoolDown, otp, setOtp, handleVerifyOtp, handleResendOtp }) => {

    useEffect(()=>{
        if (coolDown <= 0) return
        const interval = setInterval(() => {
            setCoolDown(prev =>{
                if(prev <= 1){
                    clearInterval(interval)
                    return 0
                }
                return prev - 1
            })
        }, 1000)
        return () => clearInterval(interval)

    },[coolDown])

    return (
        <div className='p-4 bg-white flex flex-col gap-10 h-screen md:h-fit w-full md:w-1/4 
        border border-[#84BD00] rounded-2xl'>
            <h2 className="mt-4 text-4xl text-center font-semibold text-[#84BD00] mb-4">
                Verify OTP
            </h2>
            <div className='w-full flex flex-col  gap-7.5 px-4'>
                <input type="number"
                    placeholder='Enter your OTP'
                    name="OTP"
                    required
                    className='w-full border-b-2 outline-none border-b-[#84BD00]'
                    value={otp}
                    onChange={(e) => {
                        setOtp(e.target.value)
                    }}
                />
                {coolDown > 0 ? (
                    <div className='flex items-center gap-2'>
                    <button
                        disabled={true}
                        className='text-gray-700 font-medium bg-transparent cursor-not-allowed '
                    >
                        Resend otp
                    </button>
                    <p className='text-gray-700'>
                        Please Wait for {coolDown}sec.
                    </p>
                    </div>
                )
                    :
                    (
                        
                            <button
                                onClick={() => {
                                    handleResendOtp()
                                }}
                                className='text-gray-700 font-medium bg-transparent cursor-pointer'>
                                Resend otp
                            </button>
                        
                    )
                }
                <button
                    onClick={() => handleVerifyOtp()}
                    disabled={loading}
                    className={`ml-13 md:ml-18 mb-0 md:mb-4 w-1/2 ${loading ? "cursor-not-allowed bg-[#84BD00]/70 py-2 px-4 rounded-2xl text-white font-semibold  transition-all"
                        : "bg-[#84BD00] py-2 px-4 rounded-2xl text-white font-semibold hover:bg-gray-200 hover:text-[#84BD00]  cursor-pointer transition-all"}  `}>Verify</button>
            </div>
        </div>
    )
}

export default VerifyOTP