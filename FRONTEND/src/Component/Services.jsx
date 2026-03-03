import React from 'react'

const Services = () => {
  return (
    <section className='mt-10 md:mt-0 my-3 md:mx-3 p-4 h-full flex flex-col md:flex-row items-start  md:justify-center md:items-center gap-3'>
        <div className='bg-white p-4 gap-4 flex justify-center items-center'>
            <i className="fa-solid fa-truck-fast fa-2xl text-[#84BD00]"></i>
            <div className='flex flex-col justify-start'>
                <h4 className='font-bold'>Delivery Charges</h4>
                <p className='text-gray-600 wrap-break-word text-sm'>Delivery Charges are applied according to conditions</p>
            </div>
        </div>
        <div className='bg-white p-4 gap-4 flex justify-center items-center'>
            <i className="fa-solid fa-credit-card fa-2xl text-[#84BD00]"></i>
            <div className='flex flex-col justify-start'>
                <h4 className='font-bold'>Money Returns</h4>
                <p className='text-gray-600 wrap-break-word text-sm'>Money Returns under 7days</p>
            </div>
        </div>
        <div className='bg-white p-4 gap-4 flex justify-center items-center'>
            <i className="fa-solid fa-clock-rotate-left fa-2xl text-[#84BD00]"></i>
            <div className='flex flex-col justify-start'>
                <h4 className='font-bold'>24/7 Service</h4>
                <p className='text-gray-600 wrap-break-word text-sm'>Service is avialable 24/7 for customer</p>
            </div>
        </div>
        <div className='bg-white p-4 gap-4 flex justify-center items-center'>
           <i className="fa-solid fa-shield-heart fa-2xl text-[#84BD00]"></i>
            <div className='flex flex-col justify-start'>
                <h4 className='font-bold'>Reliable</h4>
                <p className='text-gray-600 wrap-break-word text-sm'>Trusted by 1000+ brands</p>
            </div>
        </div>
    </section>
  )
}

export default Services