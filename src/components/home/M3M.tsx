"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import m3m from "../../../public/assets/images/homepage/BuildingImage.webp"
import AOS from 'aos'
import 'aos/dist/aos.css'
import { Download } from 'lucide-react'
import PopupForm from '../home/PopupForm'

const M3M = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out',
      once: true
    });
  }, []);

  return (
    <div className="bg-white py-12 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="text-left">
            <h2 className="text-xl md:text-3xl font-semibold text-gray-900 mb-2" data-aos="fade-up">
              Work from the Heart of Gurgaon
            </h2>
            <p className="text-[#5D5D5D] text-base md:text-2xl mb-4" data-aos="fade-up">
              - IFC M3M
            </p>
            <p className="text-[#5D5D5D] text-sm md:text-lg leading-relaxed" data-aos="fade-up">
              Perfectly positioned on Golf Course Extension Road, IFC M3M, Sector 66, Gurgaon, is one of the city&apos;s most premium business destinations. This workspace offers a prime location with seamless connectivity to NH8, Sohna Road, and Delhi. This prestigious address places you amidst corporate giants, luxury residences, and world-class retail hubs—making it an address that truly reflects success.
            </p>
            <p className="text-[#5D5D5D] text-sm md:text-lg leading-relaxed" data-aos="fade-up">
            Designed as a modern architectural marvel, IFC M3M boasts cutting-edge infrastructure, ample parking, and sustainable facilities—an iconic destination where business and lifestyle converge.
            </p>
            <button
                onClick={() => setShowPopup(true)}
                className="bg-[#1FA971] mt-10 hover:opacity-90 hover:scale-95 text-white px-8 py-3 rounded-xl text-sm md:text-lg font-semibold transition duration-300 flex items-center gap-2"
              >
                Download Brochure <Download strokeWidth={2.5} size={18} className="w-4 h-4" />
              </button>
          </div>

          {/* Image */}
          <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden" data-aos="fade-up">
            <Image
              src={m3m}
              alt="M3M Urbana Business Park"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
      {showPopup && <PopupForm isOpen={showPopup} onClose={() => setShowPopup(false)} />}
    </div>
  )
}

export default M3M