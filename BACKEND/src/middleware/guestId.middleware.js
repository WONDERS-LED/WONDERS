const {v4 : uuidv4} = require('uuid')

const ensureGuestId = function(req,res,next){

    try {
        
        if(req.user){
            req.userId = req.user._id
            req.guestId = null
            return next();
        }

        let guestId = req.cookies?.guestId

        if(!guestId){
            guestId = `guest_${uuidv4()}`;

            res.cookie('guestId',guestId,{
                httpOnly : true,
                maxAge : 7 * 24 * 60 *  60 * 1000,
                secure : process.env.NODE_ENV === "production",
                sameSite : 'lax' 
            })
        }

        req.userId = null
        req.guestId = guestId

        next()

    } catch (error) {
        console.error("Guest ID middleware error :- ",error)
        req.userId = null
        req.guestId = `guest_temp_${Date.now()}`
        next()
    }
}


module.exports = {
    ensureGuestId
}