import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from './Context/CreatedContexts'
import { toast } from 'react-toastify'

const Info = () => {

    const { user, userlogout } = useContext(AuthContext)

    const dropDownRef = useRef(null)
    const [setting, setSetting] = useState(false)

    const userLogout = async () => {

        try {
           const response = await userlogout()
            if (response && response?.status == "200") {
                toast.success("User Logout Successfully")
            }
        }
        catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        const handleClickOutSide = (e) => {
            if (dropDownRef.current && !dropDownRef.current.contains(e.target)) {
                setSetting(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutSide)
        return () => {
            document.removeEventListener("mousedown", handleClickOutSide)
        }
    }, [])

    return (
        <section className=' bg-[#84BD00] py-2 md:py-3 px-3 md:px-16 text-white text-base font-sm md:font-extrabold md:text-lg
         flex justify-end md:justify-between items-center'>
            <h2 className='hidden md:block'>+91-8054778711</h2>
            <h2 className='hidden md:block'>Lighting Your World is our Responsibility</h2>
            <div
                ref={dropDownRef}
                className='relative'>
                <button
                    onClick={() => setSetting(prev => !prev)}
                    className='flex items-center gap-1 cursor-pointer'>
                    <p>Settings</p>
                    <i className={`fa-solid fa-angle-down transition-transform duration-300
                     ${setting ? "rotate-180" : ""}`}></i>
                </button>

                {/* Drop Down */}

                <div
                    ref={dropDownRef}
                    className={`absolute z-40 shadow-xl/30 rounded-2xl flex 
                flex-col gap-2 top-8 right-0  p-5 font-medium text-[#84BD00] bg-white
                transition-all duration-700 ease-in-out
                 ${setting ? "opacity-100 translate-y-2 pointer-events-auto"
                            : "opacity-0 translate-y-0 pointer-events-none"}`}
                >
                    {user ? <Link to={'/user/profile'} className='rounded-xl hover:bg-white
                     hover:text-[#84BD00]  transition-all'>Profile</Link>
                        :
                        <Link to={'/user/login'} className='rounded-xl hover:bg-white
                     hover:text-[#84BD00]  transition-all'>Login</Link>
                    }
                    <p>Wishlist</p>
                    <p>Cart</p>
                    {user && <button
                    className='rounded-xl hover:bg-white
                     hover:text-[#84BD00]  transition-all cursor-pointer'
                    onClick={()=>userLogout()}
                    >Logout</button>
                    }
                </div>
            </div>
        </section>
    )
}

export default Info