const jwt = require('jsonwebtoken')
const User = require("../schemas/userSchema")

const authentication = async function (req, res, next) {

    try {

        let token;

        if (req.cookies?.token) {
            token = req.cookies?.token;
        }

        if (!token &&
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1]
        }

        if (!token) {
            return 
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY)

        const user = await User.findById(decode.id).select('-password')

        if (!user) {
            return res.status(401).json({
                message: "User not Exists"
            })
        }

        req.user = user

        next()
    } catch (error) {
        console.error("Auth Error:", error)
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}

const optionalAuth = async function(req,res,next){


     try {

        let token;

        if (req.cookies?.token) {
            token = req.cookies?.token;
        }

        if (!token &&
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1]
        }

        if (!token) {
            return next()
        }

        try {
            
            const decode = jwt.verify(token, process.env.JWT_SECRET_KEY)
    
            const user = await User.findById(decode.id).select('-password')
    
            if (!user) {
                return res.status(401).json({
                    message: "User not Exists"
                })
            }
    
            req.user = user

        } catch (error) {
            console.error("Optional error during token :- ",error)
        }

        next()
    } catch (error) {
        console.error("Optional Auth Error:", error)
        next()
    }

}

module.exports = {
    authentication,
    optionalAuth
}