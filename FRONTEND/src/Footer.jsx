import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='h-full md:h-100 w-screen md:w-full 
    p-10 px-5 bg-[#000000d9] flex flex-col md:flex-row  md:justify-start items-center'>

      {/* Desc and Social Link */}
      <div className='h-full  w-screen md:w-1/3 flex justify-center'>
        <div className='h-full w-full flex flex-col  items-start gap-5'>
          <img src="/mainLogo.png"
            alt="logo"
            className='md:relative right-20 object-contain h-24 w-screen md:w-full' />
          <div className='flex flex-col gap-3 ml-6.5 text-normal text-white font-semibold break-all'>
            <div className='flex items-center gap-3'>
              <i className="fa-solid fa-location-dot"></i>
              <p>Patiala-147003,Punjab</p>
            </div>
            <div className='flex items-center gap-3'>
              <i className="fa-solid fa-phone"></i>
              <p>+91-8054778711</p>
            </div>
            <div className='flex items-center gap-3'>
              <i className="fa-solid fa-envelope"></i>
              <p>wondersled07@gmail.com</p>
            </div>
            <div className='flex items-center gap-3'>
              <i className="fa-solid fa-envelope"></i>
              <p>wondersled07@gmail.com</p>
            </div>
          </div>
          <div className='mt-2 w-screen md:w-[67%] flex justify-center items-center gap-10'>
            <div className='bg-white p-1 rounded-full transition-all hover:bg-[#84BD00] 
            group cursor-pointer'>
              <i className="fa-brands fa-x-twitter text-black 
             group-hover:text-white fa-xl transition-all"></i>
            </div>
            {/* Facebook */}
            <div className='bg-white p-1 rounded-full transition-all hover:bg-[#84BD00] 
            group cursor-pointer '>
              <i className="fa-brands fa-facebook text-black 
             group-hover:text-white fa-xl transition-all"></i>
            </div>
            {/* Twitter */}
            <div className='bg-white p-1 rounded-full transition-all hover:bg-[#84BD00] 
            group cursor-pointer'>
              <i className="fa-brands fa-youtube  text-black 
             group-hover:text-white fa-xl transition-all"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Service */}

      <div className='mt-14 ml-10 md:mt-20.5  h-full w-screen md:w-1/4 flex flex-col md:items-start  justify-start gap-7'>
        <h2 className='text-3xl md:text-xl font-bold text-white'>Quick Links</h2>
        <div className='flex md:flex-col items-center md:items-start  gap-3'>
          <div className='flex items-center gap-2 text-white hover:text-[#84BD00] 
        hover:scale-105 transition-all cursor-pointer'>
            <i className="fa-solid fa-angle-right"></i>
            <Link to={'/about'}>About Us</Link>
          </div>
          <div className='flex items-center gap-2 text-white hover:text-[#84BD00] 
        hover:scale-105 transition-all cursor-pointer'>
            <i className="fa-solid fa-angle-right"></i>
            <Link to={'/products'}>Our Products</Link>
          </div>
        </div>
      </div>

      {/* Working Hours */}

      <div className='mt-14 ml-10 md:mt-20.5 h-full w-screen md:w-1/4 flex flex-col  md:items-start md:justify-start gap-3 md:gap-7'>
        <h2 className='text-2xl md:text-xl font-bold text-white'>Business Hours</h2>
        <div className='flex flex-col md:gap-3'>
          <div className=' text-white hover:text-[#84BD00] 
         transition-all'>
            <p className='text-white font-medium'>Monday-Sunday</p>
            <p className='text-xl'>09:00 am - 07:00 pm</p>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer