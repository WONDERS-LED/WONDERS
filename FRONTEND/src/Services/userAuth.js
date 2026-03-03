import API from './axios.js'

export const signUp = async(userData)=>{
    const response = await API.post('user/signup',userData)
    return response
} 

export const login = async(userData)=>{
    const response = await API.post('user/login',userData)
    return response
}

export const googleLogin = async(token)=>{
    const response = await API.post('user/google',{token},
        {withCredentials:true})
    return response
}

export const getProfile = async()=>{
    try {
        const response = await API.get('user/profile',{
        withCredentials:true
    })
    return response
    }catch(error){
        if(error.response?.status == 401){
            return null
        }
        return 
    }
    
}

export const logout = async()=>{
    const response = await API.post('user/logout')
    return response
}

export const sendOtp = async (email)=>{
    email = email?.toLowerCase()
    return await API.post('user/forgot-password',{email})
}

export const verifyOtp =  async function (email,otp) {
    email = email?.toLowerCase()
    return await API.post('user/verify-otp',{email,otp})
}

export const resendOtp = async function(email){
    email = email?.toLowerCase()
    return await API.post('user/resend-otp',{email})            
}

export const resetPassword =  async function (email,newPassword) {
    email = email?.toLowerCase()
    return await API.post('user/reset-password',{email,newPassword})
}
