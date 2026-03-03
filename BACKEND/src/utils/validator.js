const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const isValidEmail = function(email){
    return emailRegex.test(email)
} 
module.exports = {isValidEmail}