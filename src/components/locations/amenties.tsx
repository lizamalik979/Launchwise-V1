"use client"

import React, { useState } from 'react'
import { ArrowRight, Wifi, Clock, Users, Coffee, Printer, Monitor } from 'lucide-react'
import PopupForm from '../home/PopupForm'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const Amenities = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const amenities = [
    {
      icon: Wifi,
      title: "High-Speed Wi-Fi",
      description: "Blazing fast internet for seamless work"
    },
    {
      icon: Clock,
      title: "Ergonomic Seating",
      description: " Comfortable chairs designed for long hours of productivity"
    },
    {
      icon: Users,
      title: "Meeting Rooms",
      description: "Professional spaces for collaboration"
    },
    {
      icon: Coffee,
      title: "Free Coffee & Snacks",
      description: "Fuel your productivity all day"
    },
    {
      icon: Printer,
      title: "Printing Services",
      description: "High-quality printing and scanning"
    },
    {
      icon: Monitor,
      title: "Dedicated Desks",
      description: "Your personal workspace awaits"
    }
  ];

  return (
    <div className="bg-white pt-0 md:pt-4 lg:pt-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div className="mb-6 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Amenities Included in
            </h2>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1FA971]">
              All Our Spaces
            </h2>
          </div>
          
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#1FA971] text-white cursor-pointer font-semibold py-3 px-6 rounded-lg hover:bg-[#0046B3] transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
          >
            <span>Book Your Tour Today</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Swiper */}
        <div className="md:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            centeredSlides={false}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            className="amenities-swiper"
          >
            {amenities.map((amenity, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow h-48">
                  <div className="flex flex-col h-full">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <amenity.icon className="w-6 h-6 text-[#1FA971]" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {amenity.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <amenity.icon className="w-6 h-6 text-[#1FA971]" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {amenity.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup Form */}
      <PopupForm 
        isOpen={isPopupOpen} 
        onClose={() => setIsPopupOpen(false)} 
      />

      <style jsx>{`
        .amenities-swiper .swiper-pagination-bullet {
          background: #D1D5DB;
          opacity: 1;
        }
        .amenities-swiper .swiper-pagination-bullet-active {
          background: #1FA971;
        }
      `}</style>
    </div>
  )
}

export default Amenities
