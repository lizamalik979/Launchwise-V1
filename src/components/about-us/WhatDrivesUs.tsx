import React from 'react'
import Image from 'next/image'
import image1 from '../../../public/assets/images/about-us/drive1.svg'
import image2 from '../../../public/assets/images/about-us/drive2.svg'
import image3 from '../../../public/assets/images/about-us/drive3.svg'
import image4 from '../../../public/assets/images/about-us/drive4.svg'

const WhatDrivesUs = () => {
  const values = [
    {
      id: 1,
      title: "Community First",
      description: "Meaningful connections driving collaboration & growth",
      image: image1,
      gradient: "bg-[#EFF4FF]"
    },
    {
      id: 2,
      title: "Flexible Workstyles",
      description: "Work your way, with spaces that adapt to you.",
      image: image2,
      gradient: "bg-[#F3ECF7]"
    },
    {
      id: 3,
      title: "Premium Comfort",
      description: "Thoughtfully designed workspaces inspiring productivity.",
      image: image3,
      gradient: "bg-[#DCF8F7]"
    },
    {
      id: 4,
      title: "Innovation Hub",
      description: "Surrounded by ideas, creativity, and forward thinkers.",
      image: image4,
      gradient: "bg-[#F0F1FF]"
    }
  ];

  return (
    <div className="bg-gray-50 py-10 px-4 md:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 text-[#7D7D7D] px-4 py-2 rounded-full text-lg font-medium">
            <span>Our Values</span>
          </div>

          {/* Main Heading */}
          <div className="text-center mb-2">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-zinc-800 tracking-wide">
              What <span className="from-[#015AE3] to-[#01327D] bg-gradient-to-r text-transparent bg-clip-text">Drives Us</span> Forward
            </h2>
          </div>

          {/* Subtitle */}
          {/* Description */}
          <div className="text-center">
            <p className="text-zinc-500 text-base md:text-normal leading-relaxed max-w-4xl mx-auto">
              Blending community, content and creativity to bring you more than a desk.
            </p>
          </div>
        </div>

        {/* Values Cards - 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-y-12 justify-center items-center">
          {values.map((value) => (
            <div
              key={value.id}
              className={`bg-gradient-to-br min-w-[300px] md:min-w-[280px] lg:min-w-[500px] ${value.gradient} rounded-2xl md:rounded-xl lg:rounded-2xl p-6 md:p-4 lg:p-6 mx-auto`}
            >
              {/* Card Image */}
              <div className="mb-6 md:mb-4 lg:mb-6">
                <Image
                  src={value.image}
                  alt={value.title}
                  width={400}
                  height={250}
                  className="w-full h-[200px] md:h-[140px] lg:h-[200px] object-cover rounded-xl md:rounded-lg lg:rounded-xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                />
              </div>

              {/* Card Content */}
              <div className="text-center">
                <h3 className="text-xl md:text-lg lg:text-2xl font-bold text-[#052F70] mb-3 md:mb-2 lg:mb-3">
                  {value.title}
                </h3>
                <p className="text-[#5D5D5D] max-w-[300px] md:max-w-[220px] lg:max-w-[300px] mx-auto text-base md:text-sm lg:text-lg font-semibold">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default WhatDrivesUs