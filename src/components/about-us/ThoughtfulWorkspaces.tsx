'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import ourTeam from '../../../public/assets/images/about-us/ourTeam.svg'
import PopupForm from '../home/PopupForm'


const ThoughtfulWorkspaces = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const stats = [
    { number: "500+", label: " Happy Businesses" },
    { number: "20+", label: "Premium Business Locations" },
    { number: "24/7", label: "Support & Mail Handling" }
  ];

  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          {/* Image Container */}
          <div className="relative">
            <Image
              src={ourTeam}
              alt="Our Team - People working in modern coworking space"
              width={1200}
              height={600}
              className="w-full h-[250px] md:h-[520px] object-cover rounded-2xl"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            />

            {/* White Overlay Card - Desktop Only */}
            <div className="hidden bg-[#FDFDFD] md:block absolute w-[80%] mx-auto bottom-0 left-0 right-0 bg-white rounded-t-3xl pt-4 px-8 md:px-12 md:pt-8">
              {/* About us label */}
              <div className="text-center mb-2">
                <span className="text-[#7D7D7D]  text-lg font-medium">About us</span>
              </div>

              {/* Main Heading */}
              <div className="text-center mb-4">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-poppins font-bold text-zinc-800 tracking-wide">
                  <span className="from-[#015AE3] to-[#01327D] bg-gradient-to-r text-transparent bg-clip-text">Virtual Office </span> Solutions That Power Modern Businesses
                </h2>
              </div>

              {/* Description */}
              <div className="text-center mb-8">
                <p className="text-zinc-500 text-base md:text-normal leading-relaxed max-w-4xl mx-auto">
                   At Launchwise, we believe every business deserves a prestigious address without the burden of a physical office. That’s why we provide premium virtual office solutions that help companies stay compliant and grow with confidence.
                </p>
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-3 gap-4 md:gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-2xl lg:text-3xl font-bold text-[#5187D9] mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm md:text-base">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile White Card - Below Image */}
          <div className="md:hidden bg-[#FDFDFD] absolute bottom-0 left-0 right-0 translate-y-[250px] w-[90%] mx-auto bg-white rounded-2xl p-6">
            {/* About us label */}
            <div className="mb-[6px]">
              <span className="text-[#7D7D7D] text-[14px] font-poppins text-start font-medium">About us</span>
            </div>

            {/* Main Heading */}
            <div className="text-center mb-[4px]">
              <h2 className="text-lg font-semibold text-zinc-800 font-poppins tracking-wide text-start">
                Office  <span className="from-[#015AE3] to-[#01327D] bg-gradient-to-r text-transparent bg-clip-text">Spaces</span> That Inspire Growth
              </h2>
            </div>

            {/* Description */}
            <div className="text-left mb-9">
              <p className="text-[#7d7d7d] text-[14px] font-poppins leading-relaxed">
                At Launchwise, we blend premium workspaces with a thriving community, giving professionals and businesses the perfect environment to connect, create, and succeed. All In One inspiring place.
              </p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-6 items-start">
              {stats.map((stat, index) => (
                <div key={index} className="text-left">
                  <div className="text-xl font-bold text-[#5187D9] mb-1">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-md">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Popup Form */}
      <PopupForm
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  )
}

export default ThoughtfulWorkspaces