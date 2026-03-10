"use client"
import React, { useEffect } from 'react'
import Image from 'next/image'
import one from "../../../public/assets/images/Amenty/cafe.svg"
import two from "../../../public/assets/images/Amenty/cctv.svg"
import three from "../../../public/assets/images/Amenty/elevator.svg"
import four from "../../../public/assets/images/Amenty/power.svg"
import five from "../../../public/assets/images/Amenty/lobby.svg"
import six from "../../../public/assets/images/Amenty/security.svg"
import seven from "../../../public/assets/images/Amenty/reception.svg"
import Background from "../../../public/assets/images/Amenty/amenty.png"
import AOS from 'aos'
import 'aos/dist/aos.css'

const topAmenities = [
  { icon: one, title: "Cafeteria & Dining Area" },
  { icon: two, title: "24/7 CCTV Surveillance" },
  { icon: three, title: "High-Speed Elevators" },
  { icon: four, title: "100% Power Backup" }
];

const bottomAmenities = [
  { icon: five, title: "Grand Entrance Lobby" },
  { icon: six, title: "3-Level Security" },
  { icon: seven, title: "Centralized Reception Desk" }
];

const Amenty = () => {
  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: 'ease-out',
      once: true
    });
  }, []);

  return (
    <div className="bg-white pb-10 md:py-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Card with Background Image */}
        <div className="relative bg-[#F8F9FF] rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={Background}
              alt="Background pattern"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="relative p-8 md:p-12">
            {/* Header */}
            <h2 className="text-xl md:text-4xl font-semibold text-gray-900 mb-2 text-left md:text-left heading-line" data-aos="fade-up">
              Professional Building Amenities
            </h2>
            <p className="text-gray-600 mb-12 text-sm md:text-xl leading-relaxed" data-aos="fade-up">
              Your virtual office is backed by a fully equipped commercial building, ensuring your business operates from a credible and professional location.
            </p>

            <div className="flex flex-col gap-8">
              {/* Grid Container for Both Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 md:gap-y-14 gap-x-4 lg:gap-x-4">
                {/* Top Row */}
                {topAmenities.map((amenity, index) => (
                  <div
                    key={`top-${index}`}
                    className="flex items-center gap-4 justify-start text-left"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div className="w-20 h-20 relative flex-shrink-0">
                      <Image
                        src={amenity.icon}
                        alt={amenity.title}
                        fill
                        className="object-contain rounded-xl border-4 border-gray-200"
                      />
                    </div>
                    <h3 className="text-md md:text-lg  text-[#242424]">{amenity.title}</h3>
                  </div>
                ))}

                {/* Bottom Row */}
                {bottomAmenities.map((amenity, index) => (
                  <div
                    key={`bottom-${index}`}
                    className="flex items-center gap-4 justify-start text-left"
                    data-aos="fade-up"
                    data-aos-delay={(index + 4) * 100}
                  >
                    <div className="w-20 h-20 relative flex-shrink-0">
                      <Image
                        src={amenity.icon}
                        alt={amenity.title}
                        fill
                        className="object-contain rounded-xl border-4 border-gray-200"
                      />
                    </div>
                    <h3 className="text-sm md:text-lg text-[#242424]">{amenity.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Amenty
