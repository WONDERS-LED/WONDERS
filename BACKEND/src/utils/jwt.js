const jwt = require('jsonwebtoken')

const tokenGeneration = function(userId){

    try {
        const token = jwt.sign(
            {id:userId},
            process.env.JWT_SECRET_KEY,
            { expiresIn: "7d" }
        )
        return token
    } catch (error) {
        console.log("Error at JWT token generation :- ",error)
        throw error
    }
}

const verifyToken = function(token){
    try {
        const verifiedToken = jwt.verify(token)
        return verifiedToken
    } catch (error) {
        console.log("Error at JWT token verification :- ",error)
        throw error
    }
}

module.exports = {tokenGeneration,verifyToken}