const mongoose = require('mongoose')
const bcrypt = require("bcryptjs")
const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        trim:true
    },

    password:{
        type:String,
        select:false,  
        minlength : 6
    },

    email:{
        type:String,
        required:true,
        unique:true,
        index:true,
        lowercase:true
    },

    authProvider:{
        type:String,
        enum:["local","google"],
        default:"local"
    },

    googleId:{
        type:String
    },

    avatar:{
        type:String
    },

    isVerified:{
        type:Boolean,
        default:false
    },

    resetPasswordOTP:{
        type:String
    },
    
    
    resetPasswordOTPExpiry:{
        type:Date,
        index:true
    },

    isOTPVerified : {
        type:Boolean,
        default:false
    },

    otpAttempts:{
        type : Number,
        default : 0
    },

    resendOTPCount : {
        type : Number,
        default : 0
    },

    resendOTPLastSentAt :{
        type : Date
    }

},{timestamps:true})

userSchema.pre('save',async function(){
    
    try {
    const user = this

    if(this.authProvider !== "local"){
        return 
    }

    if(!this.isModified('password') || !this.password){
        return 
    }
        const hashSalt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(this.password,hashSalt)
        user.password = hashPassword
    } catch (error) {
        console.log("Error at userSchema Pre function :- ",error)
        throw error
    }
})

userSchema.methods.comparePassword = function(password){
    
    return bcrypt.compare(password,this.password)
    
}
const User = mongoose.model("User",userSchema)
module.exports = User
