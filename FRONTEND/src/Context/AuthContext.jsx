import React, { useEffect, useMemo, useRef, useState, } from 'react'
import { getProfile, logout, signUp, login,googleLogin } from '../Services/userAuth'
import { AuthContext } from '../Context/CreatedContexts'

export const AuthContextProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(false)
    const isLoggedOut = useRef(false)

    const checkAuth = async () => {

        try {
            if (isLoggedOut.current) {
                setLoading(false)
                return
            }
            const response = await getProfile()
            if (!response) {
                isLoggedOut.current = true
                setUser(null)
                return
            }
            setUser(response?.data?.user)
            
        } catch (error) {
            setUser(null)
            console.error(error)
        } finally {
            setLoading(false)
        }

    }


    useEffect(() => {
        try {
            checkAuth()
        } catch (error) {
            console.error(error)
            return null
        }
    },[])


    const userSignUp = async (userData) => {
        try {
            setLoading(true)

            const response = await signUp(userData)

            setUser(response?.data?.user)
            isLoggedOut.current = false

            return response

        } catch (error) {
            setUser(null)
            throw error   // let component handle toast/navigation
        } finally {
            setLoading(false)
        }
    }

    const userLogin = async (userData) => {
        try {
            setLoading(true)

            const response = await login(userData)

            setUser(response?.data?.user)
            isLoggedOut.current = false

            return response

        } catch (error) {
            setUser(null)
            throw error   // let component handle toast/navigation
        } finally {
            setLoading(false)
        }
    }

    const googleSignIn = async(token)=>{

        try {
            setLoading(true)
            const response = await googleLogin(token);
            setUser(response?.data?.user)
            console.log(response)
            isLoggedOut.current = false
            return response
        } catch (error) {
             setUser(null)
             console.error("Error in Google Auth Context :- ", error)
        }finally{
            setLoading(false)
        }

    }

    const userlogout = async () => {
        const response = await logout()
        isLoggedOut.current = true
        setUser(null)
        return response
    }

    const value = useMemo(() => ({
        user,
        setUser,
        userSignUp,
        userLogin,
        googleSignIn,
        userlogout,
        loading,
        setLoading
    }), [user, loading])

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
