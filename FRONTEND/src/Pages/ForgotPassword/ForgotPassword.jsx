import React from 'react'
import { useState } from 'react'
import EmailForm from './EmailForm'
import VerifyOTP from './VerifyOTP'
import { sendOtp, verifyOtp, resetPassword, resendOtp } from '../../Services/userAuth'
import { toast } from 'react-toastify'
import ResetPassword from './ResetPassword'
import { useNavigate } from 'react-router-dom'
import {isValidEmail} from '../../utils/validator'
const ForgotPassword = () => {

    const [step, setStep] = useState(1)
    const [email, setEmail] = useState("")
    const [otp, setOtp] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [coolDown, setCoolDown] = useState(0)

    const navigate = useNavigate()

    const handleSendOtp = async () => {
        try {
            if (!email) {
            toast.error("Enter Email")
            return
        }
        
        if(!isValidEmail(email)){
              toast.error("Email format is wrong")
              return
            }

        setLoading(true)
        const response  = await sendOtp(email)
        setStep(2)
        setCoolDown(response?.data?.resendAfter)
        toast.success("Otp Sent")
        } catch (error) {
            toast.error(error?.response?.data?.message)
        }finally{
            setLoading(false)
        }
        
    }

    const handleVerifyOtp = async () => {

        try {

            if (!email || !otp) {
                toast.error("Enter All Details")
                return
            }
            setLoading(true)
            const response = await verifyOtp(email, otp)
            setStep(3)
            toast.success("Otp Verified")
            console.log(response)
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message)
        }
        finally{
            setLoading(false)
        }
    }

    const handleResendOtp = async () => {
        try {
            setLoading(true)
            const response = await resendOtp(email)
            toast.success("Otp Resended")
            setCoolDown(response?.data.resendAfter)
            console.log(response)
        } catch (error) {
            console.log(error)
            setCoolDown(error?.response?.data.resendAfter)
            toast.error(error?.response?.statusText)
        }
        finally{
            setLoading(false)
        }

    }

    const handleResetPassword = async () => {
        try {
            setLoading(true)
            await resetPassword(email, newPassword)
            toast.success("Password Changed Successfully")
            navigate('/user/login')
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message)
        }
        finally{
            setLoading(false)
        }

    }

    return (
        <section className='h-screen flex justify-center items-center'>
            {
                step === 1 && (
                    <EmailForm loading={loading} email={email} setEmail={setEmail} handleSendOtp={handleSendOtp} />
                )
            }

            {
                step === 2 && (
                    <VerifyOTP
                        loading={loading}
                        setLoading={setLoading}
                        coolDown={coolDown}
                        setCoolDown={setCoolDown}
                        otp={otp}
                        setOtp={setOtp}
                        handleVerifyOtp={handleVerifyOtp}
                        handleResendOtp={handleResendOtp}
                    />
                )
            }

            {
                step === 3 && (
                    <ResetPassword
                        loading={loading}
                        newPassword={newPassword}
                        setNewPassword={setNewPassword}
                        handleResetPassword={handleResetPassword} />
                )
            }
        </section>
    )
}

export default ForgotPassword