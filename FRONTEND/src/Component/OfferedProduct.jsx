import React from 'react'
import { Link } from 'react-router-dom'

const OfferedProduct = () => {
  return (
    <section className='h-fit md:h-125 w-screen md:w-full md:p-20 hidden md:flex flex-col md:flex-row justify-between md:items-center gap-7'>
        <Link to={'/product/30w-flood-light'} className='relative h-full w-full bg-[#b2d3ac7a] flex items-center overflow-hidden'>
            <div className='h-full w-full pl-14 flex flex-col justify-center gap-7'>
                <p className='text-lg font-semibold text-[#84BD00]'>GET 30% OFF</p>
                <h4 className='text-3xl font-semibold'>30W Flood Light</h4>
                <button
                className='w-1/4 px-4 text-white font-semibold p-4 bg-[#84BD00] 
                border border-[#84BD00] hover:bg-white hover:text-[#84BD00] cursor-pointer
                transition-all'>View Details</button>
            </div>
            <img src="/Hero1.png" 
            className='absolute object-contain -right-13 h-70 w-100'
            alt="1st Product" />
        </Link>
        <Link to={'/product/28w-without-sensor-street-light-1'} className='relative h-full w-full bg-[#b2d3ac7a] flex items-center overflow-hidden'>
            <div className='h-full w-full pl-14 flex flex-col justify-center gap-7'>
                <p className='text-lg font-semibold text-[#84BD00]'>GET 15% OFF</p>
                <h4 className='text-3xl font-semibold'>28W Street Light</h4>
                <button className='w-1/4 px-4 text-white font-semibold p-4 bg-[#84BD00] 
                border border-[#84BD00] hover:bg-white hover:text-[#84BD00] 
                cursor-pointer transition-all'>View Details</button>
            </div>
            <img src="/Hero2.png" 
            className='absolute object-contain right-10 h-90 w-60'
            alt="1st Product" />
        </Link>
    </section>
  )
}

export default OfferedProduct