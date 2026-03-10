"use client"
import React, { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import Image from "next/image"
import one from "../../../public/assets/images/Amenty/cafe.svg"
import two from "../../../public/assets/images/Amenty/cctv.svg"
import three from "../../../public/assets/images/Amenty/elevator.svg"
import four from "../../../public/assets/images/Amenty/power.svg"
import five from "../../../public/assets/images/Amenty/lobby.svg"
import six from "../../../public/assets/images/Amenty/security.svg"
import { ArrowRight } from "lucide-react"
import PopupForm from "./PopupForm"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"

const Amenities = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  const amenitiesData = [
    {
      id: 1,
      image: one,
      title: "In-house Café",
      description: "Enjoy coffee, snacks, and refreshments right where you work.",
    },
    {
      id: 2,
      image: two,
      title: "24x7 CCTV Security",
      description: "Advanced surveillance to ensure a safe and secure workplace.",
    },
    {
      id: 3,
      image: three,
      title: "High-Speed Elevators",
      description: "Seamless accessibility with fast, reliable elevators.",
    },
    {
      id: 4,
      image: four,
      title: "Power Backup",
      description: "Uninterrupted workflow with 24/7 power backup facilities.",
    },
    {
      id: 5,
      image: five,
      title: "Spacious Lobby",
      description: "A welcoming lobby designed for comfort and professionalism.",
    },
    {
      id: 6,
      image: six,
      title: "On-Site Security",
      description: "Trained staff to provide complete workplace safety.",
    },
  ]

  return (
    <div className="bg-gray-50 py-16 px-4 md:px-8 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Premium Tag */}
        <div className="text-center mb-4">
          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
            + Premium Amenities
          </span>
        </div>

        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gray-800">Amenities Included in</span>{" "}
            <span className="text-blue-600">All Our Spaces</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything you need to get work done, in one place.
          </p>
        </div>

        {/* Amenities - Swiper on Mobile, Grid on Desktop */}
        <div className="mb-12">
          {/* Mobile Swiper */}
          <div className="md:hidden">
            <Swiper
              modules={[Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{
                clickable: true,
                type: "bullets",
              }}
              loop={true}
              className="amenities-swiper"
            >
              {amenitiesData.map((amenity) => (
                <SwiperSlide key={amenity.id}>
                  <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <Image
                        src={amenity.image}
                        alt={amenity.title}
                        width={64}
                        height={64}
                        className="w-16 h-16 rounded-xl border-[4px] border-gray-200"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {amenity.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{amenity.description}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenitiesData.map((amenity) => (
              <div
                key={amenity.id}
                className="bg-white rounded-xl shadow-lg p-6 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Image
                    src={amenity.image}
                    alt={amenity.title}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-xl border-[4px] border-gray-200"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {amenity.title}
                </h3>
                <p className="text-gray-600 text-sm">{amenity.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-6">
            Your Perfect Workspace Awaits
          </p>
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-gradient-to-r from-[#1FA971] to-[#90BCFF] text-white cursor-pointer font-semibold py-2 px-8 rounded-lg text-lg hover:opacity-90 transition flex items-center gap-2 mx-auto"
          >
            <span>Join Us Now!</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </div>
  )
}

export default Amenities
