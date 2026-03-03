import React, { useEffect, useState } from 'react'

const Hero = () => {

  const [imgIdx, setImgIdx] = useState(0)
  const [fade, setFade] = useState(true)

  const banner = [
    "/Hero1.png",
    "/Hero2.png"
  ]

  useEffect(() => {
    const interval = setInterval(() => {

      setFade(false)
      setTimeout(() => {
        setImgIdx(prev => ((prev + 1) % banner.length))
        setFade(true)
      }, 500);
    }, 3000)
    return () => clearInterval(interval)
  }, [banner.length])

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[#f4f2ea] h-full w-screen md:w-full py-10 md:pt-20 px-9
             flex flex-col md:flex-row justify-center md:justify-between md:items-center"
    >
      {/* Text Content */}
      <div className="w-full md:w-1/2 flex flex-col gap-5">

        {/* Badge */}
        <div
          role="status"
          aria-label="New arrival product"
          className="w-fit bg-[#84BD00] p-1 md:p-3 md:text-xl font-semibold text-white"
        >
          NEW ARRIVAL...
        </div>

        {/* Headings */}
        <div className="flex flex-col gap-2">
          <h1
            id="hero-heading"
            className="text-6xl md:text-7xl font-bold md:font-extrabold"
          >
            Elevate
          </h1>
          <h2 className="text-6xl md:text-7xl font-bold md:font-extrabold">
            Your Outdoor
          </h2>
          <h3 className="text-6xl md:text-7xl font-bold md:font-extrabold">
            Aesthetics
          </h3>

          <p className="w-full md:w-1/2 text-gray-500 wrap-break-word">
            Our LED lighting solutions are designed to provide high brightness,
            long life, and energy efficiency for both indoor and outdoor use.
          </p>
        </div>
      </div>

      {/* Image Section */}
      <div
        className="relative z-10 bg-cover"
        aria-hidden="true"
      >
        <div
          className="hidden md:block absolute -top-10 right-3 h-140 w-140
                 bg-[#84BD00] rounded-full"
        ></div>

        <img
          src={banner[imgIdx]}
          loading="eager"
          alt="Decorative LED lighting product showcasing home aesthetics"
          className={`hidden md:block relative object-contain
                  h-100 md:h-140 w-100 md:w-140 z-10
                  transition-opacity duration-500 ease-in-out
                  ${fade ? "opacity-100" : "opacity-10"}`}
        />
      </div>
    </section>

  )
}

export default Hero