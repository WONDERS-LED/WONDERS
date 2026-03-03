import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const FeaturedProduct = () => {

    const products = [
        {
            id: 1,
            name: "30W Flood White Light",
            img: "/Featured Product/product1.png",
            slug : "30w-flood-light",
            discount: "10% OFF"
        },
        {
            id: 2,
            name: "28W Street Light(without sensor)",
            img: "/Featured Product/product2.png",
            slug:"28w-without-sensor-street-light"            
        },
        {
            id: 3,
            name: "30W Red Flood Light",
            img: "/Featured Product/product3.png",
            slug:"30w-flood-light-5",
            discount: "10% OFF"
        },
        {
            id: 4,
            name: "28W Street Sensor Light",
            img: "/Featured Product/product4.png",
            slug:"28w-sensor-street-light",
            discount: "10% OFF"
        }
    ]


    const sliderRef = useRef(null)
    const [canScrollLeft, setScrollLeft] = useState(false)
    const [canScrollRight, setScrollRight] = useState(true)

    const updateSlider = () => {
        const element = sliderRef.current
        if (!element) return
        setScrollLeft(element.scrollLeft > 0)
        setScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth)
    };

    const scrollLeft = () => {
        sliderRef.current.scrollBy({
            left: -sliderRef.current.clientWidth,
            behavior: "smooth"
        })
    }
    const scrollRight = () => {
        sliderRef.current.scrollBy({
            left: sliderRef.current.clientWidth,
            behavior: "smooth"
        })
    }

    useEffect(()=>{
        updateSlider()
    },[])


    return (
        <section className='relative flex flex-col justify-center items-center gap-4 p-5 overflow-hidden'>
            <h2 className='text-white bg-[#84BD00] p-4 md:p-2 font-semibold'>TOP SALE</h2>
            <h2 className='text-4xl md:text-5xl font-semibold mb-3'>Featured Product</h2>
            <div className='absolute top-38 md:top-32 right-10  flex justify-center items-center h-fit w-fit gap-6'>
                <button
                    onClick={() => scrollLeft()}
                    disabled = {!canScrollLeft}
                    className={`p-3 md:p-4 
                    ${canScrollLeft ? "text-white bg-[#84BD00] border border-[#84BD00]  hover:text-[#84BD00] hover:bg-white cursor-pointer"
                    : "text-gray-400 bg-gray-300 cursor-not-allowed" }`}>
                    <i className="fa-solid fa-angle-left fa-xl"></i>
                </button>
                <button
                    onClick={() => scrollRight()}
                    disabled = {!canScrollRight}
                     className={`p-3 md:p-4  
                    ${canScrollRight ? "text-white bg-[#84BD00] border border-[#84BD00]  hover:text-[#84BD00] hover:bg-white cursor-pointer"
                    : "text-gray-400 bg-gray-300 cursor-not-allowed" }`}>
                    <i className="fa-solid fa-angle-right fa-xl"></i>
                </button>
                
            </div>
            <div 
            ref={sliderRef}
            onScroll={updateSlider}
            className='featured pt-20 flex items-center w-screen md:w-full overflow-x-auto scroll-smooth'>
                {
                    products.map((item, idx) => (
                        <div key={idx}
                            className={`h-1/2 w-89 md:w-1/3 mb-10 flex shrink-0 flex-col justify-start items-center`}
                        >
                                <div className={`relative h-full w-full mx-4 px-2 flex flex-col gap-3 items-center group cursor-pointer`}>
                                    <div className='bg-[#f3f2ec6b] md:px-4'>
                                        {
                                            item?.discount && (<span className={`absolute top-3 left-5 text-white bg-[#84BD00] 
                                        py-2 px-4 text-sm font-semibold rounded-full`}>{item.discount}</span>)
                                        }
                                        <div className='w-full flex justify-center items-center'>
                                        <img src={item?.img} alt={`${item.id} Product`}
                                            className='h-80 w-80 mt-14 object-contain bg-cover group-hover:scale-105 transition-all duration-300'
                                        />
                                        </div>

                                        {/* Icons */}
                                        <div className='my-4 opacity-0 translate-y-3 flex 
                                           justify-center items-center gap-4 
                                           group-hover:opacity-100 
                                           group-hover:translate-y-0 
                                           transition-all duration-300'>
                                            {/* 1st Icon */}
                                            <Link to={`/product/${item.slug}`} className='relative group/tooltip'>
                                                <i className="w-full fa-solid fa-eye fa-xl 
                                        bg-[#84BD00] rounded-full 
                                          py-6 px-3 text-white">
                                                </i>
                                                <p className='absolute whitespace-nowrap flex -top-10 -left-5  
                                                 py-2 px-2 text-sm text-white font-normal 
                                                 rounded-lg bg-black opacity-0
                                                 transtion-all translate-y-3 duration-500 group-hover/tooltip:translate-y-0  
                                                 group-hover/tooltip:opacity-100'>
                                                    Quick View
                                                </p>
                                            </Link>
                                            {/* 2nd Icon */}

                                            <div className='relative group/tooltip'>
                                                <i className="fa-solid fa-bag-shopping fa-xl bg-[#84BD00] rounded-full py-6 px-3 text-white"></i>
                                                <p className='absolute whitespace-nowrap flex -top-10 -left-5  
                                        py-2 px-2 text-sm text-white font-normal 
                                        rounded-lg bg-black opacity-0
                                        transtion-all translate-y-3 duration-500 group-hover/tooltip:translate-y-0  
                                        group-hover/tooltip:opacity-100'>
                                                    Add to Cart
                                                </p>
                                            </div>

                                            {/* 3rd Icon */}
                                            <div className='relative group/tooltip'>
                                                <i className="fa-regular fa-heart fa-xl bg-[#84BD00] rounded-full py-6 px-3 text-white"></i>
                                                <p className='absolute whitespace-nowrap flex -top-10 -left-5  
                                        py-2 px-2 text-sm text-white font-normal 
                                        rounded-lg bg-black opacity-0
                                        transtion-all translate-y-3 duration-500 group-hover/tooltip:translate-y-0  
                                        group-hover/tooltip:opacity-100'>
                                                    Add to Wishlist
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Product Details */}

                                    <div className=' w-full flex flex-col justify-center items-center gap-1'>
                                        <h2 className='text-xl font-bold'>{item?.name}</h2>
                                        <div className='flex items-center text-yellow-300'>
                                            <i className="fa-solid fa-star text-yellow-300"></i>
                                            <i className="fa-solid fa-star text-yellow-300"></i>
                                            <i className="fa-solid fa-star text-yellow-300"></i>
                                            <i className="fa-solid fa-star text-yellow-300"></i>
                                            <i className="fa-solid fa-star text-yellow-300"></i>
                                        </div>
                                    </div>
                                </div>
                            
                        </div>
                    ))
                }
            </div>
        </section>
    )
}

export default FeaturedProduct