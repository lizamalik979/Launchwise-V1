"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import PopupForm from './PopupForm'
import { MoveRight } from 'lucide-react'
import BgImage from '../../../public/assets/images/homepage/hero.webp'
import BgImage2 from '../../../public/assets/images/homepage/hero2.webp'
import AOS from 'aos'
import 'aos/dist/aos.css'

const HeroSection = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 300,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  return (
    <>
      <div className="relative bg-white flex flex-col max-w-[1440px] mx-auto justify-center items-center pb-4 md:pb-10">
        {/* Content Block with Background Image - Full Width */}
        <div
          className="relative z-10 rounded-b-4xl md:pl-10 w-full max-w-[100%] max-h-[500px] h-[500px] md:h-[500px] shadow-lg overflow-hidden"
          data-aos="fade-up"
          data-aos-duration="400"
          data-aos-delay="300"
        >
          {/* Background Image inside the card - No Filter */}
          <div className="absolute inset-0 z-0">
            <Image
              src={BgImage2}
              alt="Modern office building"
              fill
              className="object-cover md:hidden"
              priority
            />
            <Image
              src={BgImage}
              alt="Modern office building"
              fill
              className="object-cover hidden md:block"
              priority
            />
          </div>

          {/* Content over the image - Centered Vertically */}
          <div className="relative z-10 h-full flex flex-col justify-start md:justify-center p-8 md:p-12">
            <h2 className="text-2xl md:text-5xl max-w-[600px] md:leading-[58px] font-semibold text-white text-center text-left md:mb-4 mb-2">
              Managed Workspaces Designed for Growth
            </h2>
            <p className="text-white text-sm max-w-[400px] md:text-xl text-center text-left mb-10">  
              Whether you&apos;re a startup, SME, or enterprise, our modern office solutions adapt to your needs and scale sky-high with your business.
            </p>
            <div className="flex justify-start">
              <button
                onClick={() => setShowPopup(true)}
                className="bg-gradient-to-r from-[#1FA971] to-[#90BCFF] hover:opacity-90 hover:scale-95 text-white px-8 py-3 rounded-xl text-sm md:text-lg font-semibold transition duration-300 flex items-center gap-2"
              >
                Book Your Tour Today <MoveRight className="w-4 h-4" />
              </button>

            </div>
          </div>
        </div>
      </div>


      {/* Popup Form - Positioned outside the section */}
      {showPopup && <PopupForm isOpen={showPopup} onClose={() => setShowPopup(false)} />}
    </>
  )
}

export default HeroSection