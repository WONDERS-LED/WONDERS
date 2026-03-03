import React from 'react'
import notfoundImage from "../assets/PageNotFound.png"
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div className='h-screen w-screen flex flex-col justify-center items-center gap-10'>
            <img src={notfoundImage} className='h-60 md:h-80 w-100 md:w-150 object-contian' alt="404 Not Found" />
            <Link 
            to={'/home'}
            className='text-xl font-semibold text-[#84BD00] underline'
            >
                Go to Home
             </Link>
    </div>
  )
}

export default PageNotFound