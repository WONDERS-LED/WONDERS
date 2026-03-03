const { OAuth2Client } = require("google-auth-library")
const { tokenGeneration } = require("../utils/jwt.js")
const User = require("../schemas/userSchema.js")
const { otpGenerator, hashOtp } = require('../services/otp.service.js')
const {isValidEmail} = require('../utils/validator.js')
const sendEmail = require("../utils/sendEmail.js")


const signUp = async (req, res) => {

    try {
        const { name, password } = req.body
        const email = req.body.email?.toLowerCase().trim()
        if (!name || !password || !email) {
            return res.status(400).json({
                message: "Please Enter all details"
            })
        }

        if(!isValidEmail(email)){
            return res.status(400).json({
                message: "Please Enter Valid Mail"
            })
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password should have atleast 6 character long"
            })
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists. Please Login",
            })
        }

        const newUser = await User.create({
            name,
            password,
            email,
            authProvider: "local",
            isVerified: true
        })

        const token = tokenGeneration(newUser._id)

        if (!token) {
            return res.status(500).json({
                message: "Error at Signup due to token generation"
            })
        }

        res.cookie("token", token, {
            httpOnly: true,
            secure : process.env.NODE_ENV === "production" || false,
            sameSite : "strict",
            maxAge : 7 * 24 * 60 * 60 * 1000
        })
        
        return res.status(201).json({
            success: true,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
            },
            message: "SignUp Successfully"
        })

    } catch (error) {
        console.error("Sinup Controller :- ", error)
        return res.status(500).json({ message: "Internal Server Error" })
    }
}


const login = async function (req, res) {

    try {

        const { password } = req.body
        const email = req.body.email?.toLowerCase().trim()
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password Required",
                success: false
            })
        }

         if(!isValidEmail(email)){
            return res.status(400).json({
                message: "Please Enter Valid Mail"
            })
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password should have atleast 6 character long"
            })
        }

        const user = await User.findOne({ email }).select('+password')

        if (!user) {
            return res.status(401).json({
                message: "Invalid Credentials",
            })
        }

        if (user.authProvider !== "local") {
            return res.status(400).json({
                message: "Please Login with Google"
            })
        }

        const isMatched = await user.comparePassword(password)

        if (!isMatched) {
            return res.status(401).json({
                message: "Invalid Credentials"
            })
        }

        const token = tokenGeneration(user._id)

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production" || false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        
        return res.status(200).json({
            message: "SignIn Successful",
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            }
        })
    } catch (error) {
        console.error("Login Controller :- ", error)
        return res.status(500).json({ message: "Internal Server Error" })
    }
}

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
const googleAuth = async function (req, res) {

    try {

        const { token } = req.body

        if (!token) {
            return res.status(400).json({
                message: "Google Token Missing"
            })
        }

        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID
        })

        const payload = ticket.getPayload()

        const {
            email,
            name,
            picture,
            sub: googleId,
            email_verified
        } = payload

        if (!email_verified) {
            return res.status(401).json({ message: "Google email is not Verified" })
        }

        let user = await User.findOne({ email })



        if (user && user.authProvider === "local" && !user.googleId) {
            return res.status(400).json({
                message: "Account is not linked with Google.Please login manually"
            })
        }

        if (!user) {
            user = await User.create({
                name,
                email,
                googleId,
                avatar: picture,
                authProvider: "google",
                isVerified: true
            })
        }

        const jwtToken = tokenGeneration(user._id)


        res.cookie("token", jwtToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production" || false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        
        return res.status(200).json({
            message: "Sign Successfull",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        })

    } catch (error) {
        console.error("Google Auth Controller :- ", error)
        return res.status(500).json({ message: "Internal Server Error" })
    }

}

const profile = async function (req, res) {

    try {

        const { id, name, email, avatar, authProvider, isVerified } = req.user

        res.status(200).json({
            message: "Profile Fetched",
            success: true,
            user: {
                id,
                name,
                email,
                avatar,
                authProvider,
                isVerified
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(400).json({
            message: "Profile not Fetched"
        })
    }

}

const forgotPassword = async function (req, res) {

    try {

        const email = req.body.email?.toLowerCase().trim()

        if (!email) {
            return res.status(400).json({
                message: "Email is Required"
            })
        }

        if(!isValidEmail(email)){
            return res.status(400).json({
                message: "Please Enter Valid Mail"
            })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            })
        }

        if (user.authProvider !== "local") {
            return res.status(400).json({
                message: "Password Reset not for Google Account"
            })
        }

        const otp = otpGenerator()
        const hashedOtp = hashOtp(otp)

        user.resetPasswordOTP = hashedOtp
        user.resetPasswordOTPExpiry = Date.now() + 10 * 60 * 1000
        user.isOTPVerified = false
        user.otpAttempts = 0
        user.resendOTPCount = 0
        user.resendOTPLastSentAt = Date.now()

        await user.save()

        await sendEmail({
            to: user.email,
            subject: "Reset Password OTP",
            message: `Your OTP is ${otp}.It is valid for 10min`
        })

        return res.status(200).json({
            message: "If this email exists, an OTP has been sent",
            resendAfter : 60
        })
    } catch (error) {
        console.error("Forgot Password Error :- ", error)
        return res.status(500).json("Internal Server Error")
    }

}

const verifyOtp = async function (req, res) {

    try {

        const { otp } = req.body
        const email = req.body.email?.toLowerCase().trim()

        if (!email || !otp) {
            return res.status(400).json({
                message: "Email and OTP Required"
            })
        }

         if(!isValidEmail(email)){
            return res.status(400).json({
                message: "Please Enter Valid Mail"
            })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                message: " User not found"
            })
        }

        if (user.isOTPVerified) {
            return res.status(400).json({
                message: "OTP already verified"
            })
        }

        if (!user.resetPasswordOTPExpiry || user.resetPasswordOTPExpiry < Date.now()) {
            user.resetPasswordOTP = undefined
            user.resetPasswordOTPExpiry = undefined
            await user.save()

            return res.status(410).json({
                message: "OTP Expired"
            })
        }

        if (user.otpAttempts >= 5) {
            user.resetPasswordOTP = undefined
            user.resetPasswordOTPExpiry = undefined
            await user.save()
            return res.status(429).json({
                message: "Too many invalid OTP attempts. Please resend OTP"
            })
        }


        const hashedOtp = hashOtp(otp)

        if (user.resetPasswordOTP !== hashedOtp) {

            user.otpAttempts += 1;
            await user.save()

            return res.status(400).json({
                message: "Invalid OTP"
            })
        }

        user.otpAttempts = 0
        user.resendOTPCount = 0
        user.isOTPVerified = true
        user.resendOTPLastSentAt = undefined

        await user.save()

        return res.status(200).json({
            message: "OTP Verified"
        })

    } catch (error) {
        console.error("Error at Verify OTP :- ", error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }

}

const resendOTP = async function (req, res) {

    try {

        const email = req.body.email?.toLowerCase().trim()

        if (!email) {
            return res.status(400).json({
                message: "Email is Required"
            })
        }

        if(!isValidEmail(email)){
            return res.status(400).json({
                message: "Please Enter Valid Mail"
            })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            })
        }

        if (user.authProvider !== "local") {
            return res.status(400).json({
                message: "Password Reset not for Google Account"
            })
        }

        if (user.isOTPVerified) {
            return res.status(400).json({
                message: "OTP already verified"
            })
        }

        if (user.resendOTPCount >= 5 || user.otpAttempts >= 5) {
            user.resetPasswordOTP = undefined
            user.resetPasswordOTPExpiry = undefined
            await user.save()
            return res.status(400).json({
                message: "Reset OTP limit reached"
            })
        }

        if (user.resendOTPLastSentAt) {
            const diff = Date.now() - user.resendOTPLastSentAt.getTime()
            if (diff < 60 * 1000) {
                const wait = Math.ceil((60 * 1000 - diff) / 1000)
                return res.status(429).json({
                    message: `Please wait ${wait}sec. Before requesting another OTP`,
                    resendAfter : wait
                })
            }
        }

        const otp = otpGenerator()
        const hashedOtp = hashOtp(otp)

        user.resetPasswordOTP = hashedOtp
        user.resetPasswordOTPExpiry = Date.now() + 10 * 60 * 1000
        user.isOTPVerified = false
        user.otpAttempts = 0
        user.resendOTPCount += 1
        user.resendOTPLastSentAt = Date.now()

        await user.save()

        await sendEmail({
            to: user.email,
            subject: "Reset Password OTP",
            message: `Your OTP is ${otp}.It is valid for 10min`
        })

        return res.status(200).json({
            message: "If this email exists, an OTP has been sent",
            resendAfter : 60
        })
    } catch (error) {
        console.error("Resend OTP Error :- ", error)
        return res.status(500).json("Internal Server Error")
    }

}

const resetPassword = async function (req, res) {

    try {

        const { newPassword } = req.body
        const email = req.body.email?.toLowerCase().trim()

        if (!email || !newPassword) {
            return res.status(400).json({
                message: "Email and NewPassword Required",
                success: false
            })
        }

         if(!isValidEmail(email)){
            return res.status(400).json({
                message: "Please Enter Valid Mail"
            })
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                message: "Password should have atleast 6 character long"
            })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: "Invalid Credentials",
            })
        }

        if (user.authProvider !== "local") {
            return res.status(400).json({
                message: "Please Login with Google"
            })
        }

        if (!user.resetPasswordOTPExpiry || user.resetPasswordOTPExpiry < Date.now()) {
            return res.status(400).json({
                message: "OTP Expired"
            })
        }

        if (!user.isOTPVerified) {
            return res.status(400).json({
                message: "OTP is not Verified"
            })
        }


        user.password = newPassword
        user.resetPasswordOTP = undefined
        user.resetPasswordOTPExpiry = undefined
        user.isOTPVerified = false
        user.otpAttempts = 0
        user.resendOTPCount = 0
        user.resendOTPLastSentAt = undefined

        await user.save()

        res.status(200).json({
            message: "Password Reset Successful",
            success: true
        })


    } catch (error) {
        console.error("Login Controller :- ", error)
        return res.status(500).json({ message: "Internal Server Error" })
    }

}

const logout = async function (req, res) {

    try {

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production" || false,
            sameSite: "strict",
            path: '/'
        })

        return res.status(200).json({
            message: "Logout Successfully",
            success: true
        })

    } catch (error) {
        console.error(error)
        return res.status(400).json({
            success: false,
            message: "Logout Failed"
        })
    }

}

const allowOnlyLocal = function (req, res, next) {

    try {
        const { authProvider } = req.user
        if (authProvider !== "local") {
            return res.status(403).json({
                message: "Password Change not allowed.Due to Google Login",
            })
        }
        next()
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Sever Error"
        })
    }

}


module.exports = {
    signUp,
    login,
    forgotPassword,
    verifyOtp,
    resendOTP,
    resetPassword,
    googleAuth,
    profile,
    logout,
    allowOnlyLocal
}

