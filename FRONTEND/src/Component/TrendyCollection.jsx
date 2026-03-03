import React, { useState } from 'react'
import {Link} from "react-router-dom"

const TrendyCollection = () => {

    const products = [
        {
            id: 1,
            name: "30W White Flood Light",
            img: "/Trendy Collection/product1.png",
            slug : "30w-flood-light",
            discount: "10% OFF"
        },
        {
            id: 2,
            name: "28W Street Light",
            category: "newin",
            slug:"28w-without-sensor-street-light",
            img: "/Trendy Collection/product2.png",
        },
        {
            id: 3,
            name: "30W Red Flood Light",
            img: "/Trendy Collection/product3.png",
            slug:"30w-flood-light-5",
            discount: "10% OFF"
        },
        {
            id: 4,
            name: "28W Sensor Street Light",
            img: "/Trendy Collection/product4.png",
            slug:"28w-sensor-street-light",
            category: "newin",
            discount: "10% OFF"
        },
        {
            id: 5,
            name: "30W Amber Flood Light",
            slug:"30w-flood-light-3",
            img: "/Trendy Collection/product5.png",
        },
        {
            id: 6,
            name: "28W Sensor Street Light",
            category: "toprated",
            slug:"28w-sensor-street-light",
            img: "/Trendy Collection/product4.png",
            discount: "10% OFF"
        }
    ]

    const [filtered, setFiltered] = useState(products)
    const [activeTab, setActivetab] = useState("all")

    const filterProducts = (value) => {
        if (value === "new") {
            setFiltered(() => (products.filter((item) => item.category === "newin")))
        } else if (value === "toprated") {
            setFiltered(() => products.filter((item) => item.category === "toprated"))
        }
    }

    return (
        <section className='w-full flex flex-col  justify-between md:py-20 px4 md:px-35'>
            <div className='w-screen flex justify-center items-center md:w-fit mb-2 '>
                <p className='w-fit px-3 text-center font-semibold text-white bg-[#84BD00]'>THIS MONTH</p>
            </div>
            <div className='w-screen md:w-full flex flex-col md:flex-row items-start justify-center md:justify-between md:items-center'>
                <h3 className='w-full md:w-fit mb-3 text-4xl text-center md:text-5xl font-bold'>Trendy Collection</h3>
                <div className='w-full px-4 md:p-0 md:w-1/3 text-lg  flex justify-between items-center'>
                    <div className='relative'>
                        {(activeTab == "all") && (<span className='absolute px-1 -top-6 -right-2 bg-[#84BD00] text-white'>{filtered.length}
                            <span className='absolute bg-[#84BD00] w-2 h-2 rotate-45 -bottom-1 right-1'></span>
                        </span>)}
                        <button
                            onClick={() => {
                                setFiltered(products)
                                setActivetab("all")
                            }}
                            className={`${activeTab === "all" ? "border-b-3 border-[#84BD00]" : "hover:border-b-2 hover:border-gray-400"} cursor-pointer`}>
                            All Collection
                        </button>
                    </div>
                    <div className='relative p-4'>
                        {activeTab == "new" && (<span className='absolute px-1 -top-3 right-2 bg-[#84BD00] text-white'>{filtered.length}
                            <span className='absolute bg-[#84BD00] w-2 h-2 rotate-45 -bottom-1 right-1'></span>
                        </span>)}
                        <button
                            onClick={() => {
                                setActivetab("new")
                                filterProducts("new")
                            }}
                            className={`${activeTab === "new" ? "border-b-3 border-[#84BD00]" : "hover:border-b-2 hover:border-gray-400"} cursor-pointer`}>
                            New In
                        </button>
                    </div>
                    <div className='relative p-4'>
                        {activeTab == "toprated" && (<span className='absolute px-1 -top-3 right-2 bg-[#84BD00] text-white'>{filtered.length}
                            <span className='absolute bg-[#84BD00] w-2 h-2 rotate-45 -bottom-1 right-1'></span>
                        </span>)}
                        <button
                            onClick={() => {
                                setActivetab("toprated")
                                filterProducts("toprated")
                            }}
                            className={`${activeTab === "toprated" ? "border-b-3 border-[#84BD00]" : "hover:border-b-2 hover:border-gray-400"} cursor-pointer`}>
                            Top Rated
                        </button>
                    </div>
                </div>
            </div>

            <div className='h-1/2 w-screen md:w-full flex md:flex-wrap md:gap-13  md:items-center mt-20 overflow-x-auto'>
                {
                    filtered.map((item) => (
                        <div key={item?.id}
                            className={`h-1/2 w-full md:w-fit mb-15 flex flex-col justify-between items-center`}
                        >
                            
                                <div className='relative h-full w-100 md:w-80 px-2 flex flex-col gap-2 items-center group cursor-pointer'>
                                    <div className='bg-[#f3f2ec6b] px-4'>                           {
                                            item?.discount && (<span className={`absolute top-3 left-5 text-white bg-[#84BD00] 
                                        py-2 px-4 text-sm font-semibold rounded-full`}>{item.discount}</span>)
                                        }
                                        <img src={item?.img} alt={`${item.id} Product`}
                                            className='h-70 w-70 mt-14 object-contain group-hover:scale-105 transition-all duration-300'
                                        />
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

                                    <div className=' w-full flex flex-col  items-center md:items-start md:justify-center gap-1'>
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

export default TrendyCollection