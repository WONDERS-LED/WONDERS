const express = require('express')

const {signUp,login,forgotPassword,
    verifyOtp,resendOTP,googleAuth,profile,
    logout,resetPassword
} = require('../controller/userController.js')

const {authentication, optionalAuth} = require('../middleware/auth.middleware.js')
const {otpRateLimiter} = require('../middleware/otpRateLimiter.js')

const router = express.Router()
// Post Routes

// User Routes
router.post('/signup',signUp)
router.post('/login',login)
router.post('/google',googleAuth)
router.post('/logout',authentication,logout)

// Forgot Password Route
router.post('/forgot-password',otpRateLimiter,forgotPassword)
router.post('/verify-otp',otpRateLimiter,verifyOtp)
router.post('/resend-otp',otpRateLimiter,resendOTP)
router.post('/reset-password',resetPassword)

router.get('/profile',authentication,profile)



module.exports = router