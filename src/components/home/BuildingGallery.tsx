"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import one from "../../../public/assets/images/locations/new.svg"
import two from "../../../public/assets/images/locations/newtwo.svg"
import three from "../../../public/assets/images/locations/newthree.svg"
import four from "../../../public/assets/images/locations/newfour.svg"
import PopupForm from '../home/PopupForm'
import AOS from 'aos'
import 'aos/dist/aos.css'

const BuildingGallery = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  return (
    <div className="bg-white py-12 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-left md:text-center">
          <h2 
            className="text-xl md:text-4xl font-bold text-gray-900 mb-4"
            data-aos="zoom-in"
            data-aos-duration="600"
            data-aos-delay="100"
            data-aos-easing="ease-out-cubic"
          >
            A Glimpse of IFC M3M – Where Business Meets Lifestyle
          </h2>
          <p 
            className="text-gray-600 text-sm md:text-lg"
            data-aos="fade-up"
            data-aos-duration="400"
            data-aos-delay="200"
          >
            Experience the elegance of Gurgaon&apos;s most coveted business address through these snapshots that capture its vibrant surroundings, modern architecture, and world-class ambiance.
          </p>
        </div>

        {/* Desktop Layout - Hidden on Mobile */}
        <div 
          className="hidden md:grid grid-cols-1 gap-6"
          data-aos="fade-up"
          data-aos-duration="400"
          data-aos-delay="300"
        >
          {/* Top Row - 2 Cards (2/3 + 1/3) */}
          <div className="grid grid-cols-3 gap-6 h-[350px]">
            {/* Large Video Section - Left (2/3) */}
            <div className="col-span-2 bg-gray-200 rounded-2xl overflow-hidden">
              <video
                className="w-full h-full rounded-2xl object-cover transition-all duration-300"
                controls
                muted
                loop
                poster="/assets/images/locations/new.svg"
              >
                <source src="/assets/video/new.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Building Image - Right (1/3) */}
            <div className="col-span-1 relative rounded-2xl overflow-hidden">
              <Image
                src={one}
                alt="Building exterior view"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Bottom Row - 3 Cards */}
          <div className="grid grid-cols-3 gap-6 h-[250px]">
            {/* Interior Image 1 */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src={two}
                alt="Interior workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Interior Image 2 */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src={three}
                alt="Modern office space"
                fill
                className="object-cover"
              />
            </div>

            {/* Schedule Visit CTA Box */}
            <div className="relative bg-blue-50 rounded-2xl p-10 flex flex-col justify-center overflow-hidden">
              <Image
                src={four}
                alt=""
                fill
                className="object-cover opacity-20"
              />
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Schedule Visit
                </h3>
                <p className="text-gray-600 text-lg mb-4 flex-grow">
                  See Launchwise in person with a guided tour of available spaces.
                </p>
                <button onClick={() => setShowPopup(true)} className="bg-gradient-to-r from-[#1FA971] to-[#00327D] hover:opacity-90 hover:scale-98 transition-all duration-300 text-white px-10 py-2 w-fit rounded-lg text-sm font-semibold  flex items-center gap-2 mt-auto">
                  Book Tour →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Hidden on Desktop */}
        <div 
          className="md:hidden grid grid-cols-1 gap-3"
          data-aos="fade-up"
          data-aos-duration="400"
          data-aos-delay="300"
        >
          {/* Video First - Full Width */}
          <div className="bg-gray-200 rounded-2xl overflow-hidden h-[200px]">
            <video
              className="w-full h-full rounded-2xl object-cover transition-all duration-300"
              controls
              muted
              loop
              poster="/assets/images/locations/new.svg"
            >
              <source src="/assets/video/new.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* 3 Images in a Row */}
          <div className="grid grid-cols-3 gap-3 h-[120px]">
            {/* Building Image */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src={one}
                alt="Building exterior view"
                fill
                className="object-cover"
              />
            </div>

            {/* Interior Image 1 */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src={two}
                alt="Interior workspace"
                fill
                className="object-cover"
              />
            </div>

            {/* Interior Image 2 */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src={three}
                alt="Modern office space"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Schedule Visit CTA Box - Last */}
          <div className="relative rounded-2xl p-6 flex flex-row items-center justify-between h-[120px] overflow-hidden">
            <Image
              src={four}
              alt=""
              fill
              className="object-cover opacity-20"
            />
            <div className="relative z-10 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Schedule Visit
              </h3>
              <p className="text-gray-600 text-sm mb-0">
                See Launchwise in person with a guided tour of available spaces.
              </p>
            </div>
            <div className="relative z-10">
              <button onClick={() => setShowPopup(true)} className="bg-gradient-to-r from-[#1FA971] to-[#00327D] hover:opacity-90 hover:scale-98 transition-all duration-300 text-white px-6 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                Book Tour →
              </button>
            </div>
          </div>
        </div>
      </div>
      {showPopup && <PopupForm isOpen={showPopup} onClose={() => setShowPopup(false)} />}
    </div>
  )
}

export default BuildingGallery
