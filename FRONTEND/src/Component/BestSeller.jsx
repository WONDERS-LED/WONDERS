import React from 'react'

const BestSeller = () => {

    const bestSeller = [
       {
            id: 1,
            name: "30W White Flood Light",
            img: "/Trendy Collection/product1.png",
            discount: "10% OFF"
        },
        {
            id: 2,
            name: "28W Street Light",
            category: "newin",
            img: "/Trendy Collection/product2.png",
        },
        {
            id: 3,
            name: "30W Red Flood Light",
            img: "/Trendy Collection/product3.png",
            discount: "10% OFF"
        },
        {
            id: 4,
            name: "28W Sensor Street Light",
            img: "/Trendy Collection/product4.png",
            category: "newin",
            discount: "10% OFF"
        },
        {
            id: 5,
            name: "30W Amber Flood Light",
            img: "/Trendy Collection/product5.png",
        },
        {
            id: 6,
            name: "30W Blue Flood Light",
            category: "toprated",
            img: "/Trendy Collection/product6.png",
            discount: "10% OFF"
        }
    ]

    return (
        <section className='my-10 md:my-20 md:h-full md:w-screen md:px-10  flex flex-col md:flex-row justify-center items-center'>
            <div className='h-3/4 w-full flex flex-col gap-4'>
                <div className='px-2 py-1  text-white text-center font-semibold  w-screen md:w-fit'>
                    <span className='bg-[#84BD00]/85 p-2'>THIS WEEK</span>
                </div>
                <div className='w-screen md:w-fit'>
                    <h2 className='text-5xl text-center font-bold'>BEST SELLERS</h2>
                </div>

                <div className='h-full w-screen  md:w-full flex md:flex-wrap md:gap-10  
                                md:items-start md:justify-center overflow-x-auto'>
                    {
                        bestSeller.map((item) => (
                            <div key={item?.id}
                                className={`h-fit w-full md:w-fit flex flex-col justify-center items-center`}
                            >

                                <div className='relative h-full w-100 md:w-80 px-2 flex flex-col gap-2 items-center'>
                                    <div className='bg-[#f3f2ec6b] px-4'>
                                        <img src={item?.img} alt={`${item.id} Product`}
                                            className='h-70 w-70 mt-14 object-contain transition-all duration-300'
                                        />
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
            </div>
        </section>
    )
}

export default BestSeller