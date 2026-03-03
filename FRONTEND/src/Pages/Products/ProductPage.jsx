import React, { useContext, useEffect, useState } from 'react'
import { ProductContext } from '../../Context/CreatedContexts'
import { useParams } from 'react-router-dom'
import ProductCard from './ProductCard'
import { ScaleLoader } from "react-spinners"

const ProductPage = () => {

    const { slug } = useParams()
    const {
        product,
        relatedProducts,
        loading,
        getProduct
    } = useContext(ProductContext)

    const [currentIdx, setCurrentIdx] = useState(0)

    // console.log(product)

    useEffect(() => {
        const getProductData = async () => {
            setCurrentIdx(0)
            await getProduct(slug)
        }
        getProductData(slug)
    }, [slug])

    const nextSlide = () => {
        setCurrentIdx(prev => prev === product?.images.length - 1 ? 0 : prev + 1)
    }

    const prevSlide = () => {
        setCurrentIdx(prev => prev === 0 ? product?.images.length - 1 : prev - 1)
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIdx(prev => prev === product?.images.length - 1 ? 0 : prev + 1)
        }, 3000);

        return () => clearInterval(interval)
    }, [product])


    const marketplaceStyles = {
        flipkart: {
            bg: "bg-yellow-300",
            text: "text-blue-900",
            hover: "hover:bg-yellow-500",
            label: "Flipkart"
        },
        meesho: {
            bg: "bg-pink-500",
            text: "text-white",
            hover: "hover:bg-pink-600",
            label: "Meesho"
        },
        amazon: {
            bg: "bg-orange-500",
            text: "text-white",
            hover: "hover:bg-orange-600",
            label: "Amazon"
        }
    }


    return (
        <div className='w-screen'>
            {
                loading ? ( <div className='h-1/2 w-full flex justify-center items-center font-bold'>
                              <ScaleLoader
                                color='#84BD00'
                                loading={loading}
                              />
                            </div>) : (<div className='flex flex-col gap-20'>
                    <div className='w-screen md:pl-14 flex flex-col md:flex-row md:gap-10'>
                        {/* Images */}
                        <div className='relative w-screen md:w-1/2 h-120 sm:h-200 md:h-110 overflow-hidden'>
                            {
                                product?.images?.map((img, index) => (
                                    <div
                                        key={index}
                                        className={`px-5 absolute h-full w-full mx-20px md:mx-0 transition-opacity duration-700  ${currentIdx === index ? 'opacity-100' : 'opacity-0'}`}>
                                        <img
                                            className={`h-fit w-fit object-cover`}
                                            key={index}
                                            src={img?.url} alt="Product Image"
                                        />
                                    </div>
                                ))
                            }
                            <div className='relative h-full w-full flex justify-center items-end gap-10'>
                                <button
                                    onClick={() => prevSlide()}
                                    className='px-3 py-2 md:px-4 md:py-3  text-white bg-[#84BD00] border border-[#84BD00]  active:bg-[#84BD00]/50  rounded-full cursor-pointer'>
                                    <i className="fa-solid fa-angle-left fa-xl"></i>
                                </button>
                                <button
                                    onClick={() => nextSlide()}
                                    className='px-3 py-2 md:px-4 md:py-3  text-white bg-[#84BD00] border border-[#84BD00]  active:bg-[#84BD00]/50 rounded-full cursor-pointer'>
                                    <i className="fa-solid fa-angle-right fa-xl"></i>
                                </button>

                            </div>
                        </div>
                        {/* Details */}
                        <div className='flex flex-col gap-5 w-full py-4 px-5 md:px-10 overflow-y-auto'>
                            {/* name */}
                            <div className='w-full flex flex-col'>
                                <h2 className='text-2xl md:text-3xl font-semibold'>{product?.name}</h2>
                                <span className='text-[#84BD00] text-sm font-semibold'>{product?.brand}</span>
                            </div>
                            {/* Description */}
                            <div className='w-full wrap-break-word flex flex-col gap-4'>
                                <h3 className='text-[#84BD00] text-xl font-medium'>Description</h3>
                                <p className='text-gray-600 text-xs md:text-sm font-medium'>{product?.description}</p>
                            </div>
                            {/* Specs */}
                            <div className='flex flex-col gap-4'>
                                <h3 className='text-[#84BD00] text-xl font-medium'>Specs</h3>
                                {
                                    Object.entries(product?.specs || {}).map(([key, value]) => {

                                        return (
                                            <div
                                                key={key}
                                                className='w-full flex gap-10'
                                            >
                                                <div className='w-1/4 '>
                                                    <p className='font-semibold'>{key[0].toUpperCase() + key.substring(1)}</p>
                                                </div>

                                                <span>:</span>

                                                <div className='w-1/4'>
                                                    <span>{value[0].toUpperCase() + value.substring(1)}</span>
                                                </div>
                                            </div>

                                        )
                                    }
                                    )
                                }
                            </div>

                            {/* Product Links */}

                            <div className='my-10 flex flex-col gap-6'>
                                <h2 className='text-[#84BD00] text-3xl font-semibold'>Product Links</h2>
                                <div
                                    className='flex flex-wrap gap-4'>
                                    {
                                        Object.entries(product?.productLinks || {}).map(([key, value]) => {


                                            const style = marketplaceStyles[key.toLowerCase()] || {
                                                bg: "bg-gray-200",
                                                text: "text-black",
                                                hover: "hover:bg-gray-300",
                                                label: key
                                            }

                                            return (
                                                <div key={key}>
                                                    <a
                                                        href={value}
                                                        target='_blank'
                                                        className={`px-5 py-3 rounded-xl font-semibold text-xl md:text-2xl
                                                                    shadow-md transition-all duration-200
                                                                    ${style.bg} ${style.text} ${style.hover}
                                                                    hover:scale-105 hover:shadow-lg`}
                                                    >{key[0].toUpperCase() + key.substring(1)}</a>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>

                        </div>
                    </div>



                    {/* Related Products */}

                    {
                        relatedProducts ? (<div className='w-full lg:mb-20 px-5 lg:px-10'>
                            <div className='w-full mb-10 flex justify-center items-center'>
                                <h3 className='bg-[#84BD00] text-white text-2xl font-semibold p-3'>Related Products</h3>
                            </div>
                            <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                                {
                                    relatedProducts.map((product) => (
                                        <ProductCard key={product._id} product={product} />
                                    ))
                                }
                            </div>
                        </div>) : (<p>Products Not Found!</p>)
                    }

                </div>)
            }
        </div>
    )
}

export default ProductPage