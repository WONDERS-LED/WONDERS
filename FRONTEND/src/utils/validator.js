const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const isValidEmail = function(email){
    return emailRegex.test(email)
} 
