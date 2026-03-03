const {rateLimit} = require("express-rate-limit")

const otpRateLimiter = rateLimit({
    windowMs : 15 * 60 * 1000,
    max : 5,
    message :{
        message : "Too many Request. Please try again later"
    },
    standardHeaders : true,
    legacyHeaders:FinalizationRegistry
})

module.exports = {otpRateLimiter}