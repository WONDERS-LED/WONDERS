import React from 'react'
import { Link } from 'react-router-dom'
const About = () => {
    return (
        <section className='min-h-screen w-full'>
            <div className="h-100 w-full text-white 
        bg-[url('/About.jpg')]  bg-cover bg-center bg-no-repeat">
                <div className='flex justify-center items-center h-100 w-full bg-black/60'>
                    <div>
                        <h2 className='mb-6 text-center text-7xl font-bold'>About US</h2>
                        <ul className='flex justify-center items-center gap-2 text-xl font-semibold'>
                            <Link to={'/home'} className='hover:text-[#84BD00]'>Home</Link>
                            <li>•</li>
                            <li>About</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* B2B */}

            <div className='w-full py-16 px-10 flex flex-col gap-20'>
                <h2 className='text-center text-6xl font-bold text-[#84BD00]'>Services</h2>
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row 
    items-center gap-12">

                    {/* Image Section */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                            src="/B2B.png"
                            alt="Business To Business"
                            className="w-full object-contain"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="w-full md:w-1/2 flex flex-col gap-6">
                        <h2 className="text-4xl font-bold text-[#84BD00]">
                            Business To Business
                        </h2>

                        <p className="text-gray-700 leading-relaxed">
                            We partner with builders, contractors, and distributors to deliver
                            high-performance LED lighting solutions for large-scale projects.
                        </p>

                        {/* Bullet Points */}
                        <ul className="flex flex-col gap-2 text-gray-800">
                            <li>✔ Bulk & Project Supply</li>
                            <li>✔ Stable Stock Availability</li>
                            <li>✔ Quality-Controlled Products</li>
                            <li>✔ Dedicated B2B Support Team</li>
                            <li>✔ Nationwide Delivery Network</li>
                        </ul>
                    </div>
                </div>

                {/* B2C */}

                <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse 
  items-center gap-12">

                    {/* Image Section */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                            src="/B2C.png"
                            alt="Business To Customer"
                            className="w-full object-contain"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="w-full md:w-1/2 flex flex-col gap-6">
                        <h2 className="text-4xl font-bold text-[#84BD00]">
                            Business To Customer
                        </h2>

                        <p className="text-gray-700 leading-relaxed">
                            We bring premium LED lighting directly to your home — designed for
                            efficiency, durability, and modern aesthetics.
                        </p>

                        {/* Bullet Points */}
                        <ul className="flex flex-col gap-2 text-gray-800">
                            <li>✔ Energy-Efficient & Long-Lasting Lights</li>
                            <li>✔ Stylish Designs for Homes & Outdoors</li>
                            <li>✔ Affordable Pricing with Easy Ordering</li>
                            <li>✔ Trusted Quality with Warranty Support</li>
                            <li>✔ Fast & Reliable Doorstep Delivery</li>
                        </ul>
                    </div>
                </div>

            </div>

            {/* Priorities */}
            <div className='w-full flex flex-col items-center'>
                 <h2 className='text-center text-5xl md:text-6xl font-bold text-[#84BD00]'>Priorities</h2>
                    <div className='my-10 w-full flex justify-between items-center '>       
                                <img src="/Priority.png"  alt="Prioritize" className='md:px-20' />
                    </div>
            </div>

        </section>
    )
}

export default About