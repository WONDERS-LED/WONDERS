import React from 'react'

const ClientFeedback = () => {

    const feedBacks = [

        {
            id: 1,
            feedBack : "We installed their LED street lights in our residential colony, and the brightness is excellent. The power consumption is noticeably lower compared to our old lights. Installation was smooth, and the build quality feels very durable. Highly recommended for long-term outdoor use."
        },
        {
            id :2,
            feedBack : "We purchased LED flood lights for our warehouse, and the illumination coverage is outstanding. Even in large open spaces, the lighting is uniform and powerful. The team provided quick support and timely delivery. Great product quality at a reasonable price."
        },
        {
            id : 3,
            feedBack : "Their LED lights are energy-efficient and weather-resistant, perfect for outdoor applications. After months of use, there is no flickering or drop in brightness. The product design looks modern and professional. We are very satisfied with the overall performance."
        },

    ]

    return (
        <section className="w-screen md:h-187.5 md:w-337.75 bg-[url('/Clientbg.png')] bg-cover bg-center bg-no-repeat overflow-auto">
            <div className='md:px-30 py-20 flex flex-col md:justify-center md:items-center
             gap-17 h-full w-full md:h-187.5 md:w-337.75 bg-black/75 overflow-x-auto'>
                <h3 className='text-white w-full text-5xl text-center md:text-6xl font-bold'>Client Feedback</h3>
                <div className="p-4 flex gap-6 sm:scrollbar-hide overflow-x-auto snap-x snap-mandatory md:overflow-visible md:justify-between md:gap-13 w-full">

                    {feedBacks.map((item) => (
                        <div
                            key={item.id}
                            className="min-w-full snap-center bg-white py-3 md:py-7 px-6 md:px-9 flex flex-col gap-6 md:min-w-[30%]"
                        >
                            {/* Rating */}
                            <div className="flex gap-1">
                                <i className="fa-solid fa-star text-yellow-300"></i>
                                <i className="fa-solid fa-star text-yellow-300"></i>
                                <i className="fa-solid fa-star text-yellow-300"></i>
                                <i className="fa-solid fa-star text-yellow-300"></i>
                                <i className="fa-regular fa-star text-yellow-300"></i>
                            </div>

                            {/* Review */}
                            <p className="text-gray-700">
                                {item?.feedBack}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    )
}

export default ClientFeedback