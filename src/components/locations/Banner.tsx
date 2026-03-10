"use client"

import React, { useState } from 'react'
import PopupForm from '../home/PopupForm'
import banner from '../../../public/assets/images/locations/banner.svg'
import Image from 'next/image'

const Banner = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className="bg-white pb-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Image - The image IS the banner */}
          <div className="absolute inset-0 w-full h-full">
            <Image 
              src={banner} 
              alt="Workspace collaboration" 
              fill
              className="object-cover rounded-3xl"
            />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
            <div className="text-left max-w-2xl">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 leading-tight">
                Looking for the perfect workspace?
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Discover vibrant offices designed to boost productivity and collaboration.
              </p>
              
              {/* Button in column below text */}
              <button
                onClick={() => setIsPopupOpen(true)}
                className="bg-[#1FA971] text-white cursor-pointer font-semibold py-2 px-8 rounded-xl hover:bg-[#0046B3] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-base md:text-lg whitespace-nowrap"
              >
                Book a Free Visit
              </button>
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

export default Banner
