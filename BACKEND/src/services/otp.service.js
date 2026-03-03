const crypto = require("crypto")

const otpGenerator = function(){
    return  Math.floor(100000 + Math.random() * 900000).toString()
}


const hashOtp = function(otp){
    return crypto.createHash("sha256").update(otp).digest("hex")
} 

module.exports = {otpGenerator,hashOtp}