"use client"

import React, { useState } from 'react'
import { Building2, Users, Calendar, Coffee, ArrowRight } from 'lucide-react'
import PopupForm from './popupform'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import type { SwiperRef } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// Custom Swiper styles
const swiperStyles = `
  .services-swiper .swiper-pagination {
    bottom: -40px;
    position: relative;
    margin-top: 20px;
  }
  
  .services-swiper .swiper-pagination-bullet {
    background: rgba(255, 255, 255, 0.3);
    opacity: 0.5;
    width: 10px;
    height: 10px;
    margin: 0 4px;
    transition: all 0.3s ease;
  }
  
  .services-swiper .swiper-pagination-bullet-active {
    background: #1FA971;
    opacity: 1;
    transform: scale(1.2);
  }
  
  .services-swiper .swiper-slide {
    height: auto;
  }
`

const ReferWhat = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [hoveredCard, setHoveredCard] = React.useState(0); // First card is active by default
  const swiperRef = React.useRef<SwiperRef>(null);

  const handleDotClick = (index: number) => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  const services = [
    {
      icon: Building2,
      title: "Managed Space",
      price: "₹2,500",
      description: "Flexible desks in vibrant communities",
      color: "bg-blue-500"
    },
    {
      icon: Users,
      title: "Private Offices",
      price: "₹5,000",
      description: "Dedicated spaces for growing teams",
      color: "bg-blue-500"
    },
    {
      icon: Calendar,
      title: "Meeting Rooms",
      price: "₹1,500",
      description: "Professional spaces for important meetings",
      color: "bg-blue-500"
    },
    {
      icon: Coffee,
      title: "Day Passes",
      price: "₹500",
      description: "Perfect for occasional workspace needs",
      color: "bg-blue-500"
    }
  ]

  return (
    <div className="bg-white p-8 md:p-16 px-4 md:px-20">
      {/* Custom Swiper Styles */}
      <style jsx global>{swiperStyles}</style>
      <div className="max-w-7xl mx-auto">
        {/* Service Cards with Banner Background */}
        <div
          className="rounded-3xl p-8 md:p-12 h-[500px] md:h-[600px] relative overflow-hidden"
          style={{
            backgroundImage: 'url(/assets/images/refer-and-earn/modern.svg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full">
            {/* Header - At Top */}
            <div className="text-center mt-8">
              <h2 className="text-2xl md:text-2xl lg:text-4xl font-semibold text-white mb-3">
                Refer & Earn with Launchwise.
              </h2>
            </div>

            {/* Service Cards */}
            <div className="flex-1 flex items-end">
              <div className="w-full">
                <h2 className="text-white text-lg text-center mb-4 md:mb-6 md:text-2xl font-semibold">
                  Premium Workspace Solutions
                </h2>

                {/* Desktop Grid - Hidden on mobile */}
                <div className="hidden md:grid md:grid-cols-4 gap-4">
                  {services.map((service, index) => (
                    <div 
                      key={index} 
                      className={`backdrop-blur-md border border-white/20 rounded-xl p-6 transition-all duration-300 h-full ${
                        hoveredCard === index 
                          ? 'bg-white/20' 
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                      onMouseEnter={() => setHoveredCard(index)}
                    >
                      <div className="flex flex-col h-full text-center">
                        {/* Title */}
                        <h3 className="text-xl font-bold text-white mb-3">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-white/80 text-lg mb-6 flex-grow leading-relaxed">
                          {service.description}
                        </p>

                        {/* Call to Action */}
                        <button
                          onClick={() => setIsPopupOpen(true)}
                          className={`cursor-pointer w-fit px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-sm mx-auto ${
                            hoveredCard === index
                              ? 'bg-blue-600 text-white'
                              : 'bg-white text-gray-800 hover:bg-blue-600 hover:text-white'
                          }`}
                        >
                          <span>Refer Now</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mobile Swiper - Hidden on desktop */}
                <div className="md:hidden">
                  <Swiper
                    ref={swiperRef}
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={16}
                    slidesPerView={1}
                    autoplay={{
                      delay: 3000,
                      disableOnInteraction: false,
                    }}
                    loop={true}
                    className="services-swiper"
                    onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
                  >
                    {services.map((service, index) => (
                      <SwiperSlide key={index}>
                        <div 
                          className={`backdrop-blur-md border border-white/20 rounded-xl p-6 transition-all duration-300 h-full ${
                            currentSlide === index 
                              ? 'bg-white/20' 
                              : 'bg-white/10'
                          }`}
                        >
                          <div className="flex flex-col h-full text-center">
                            {/* Title */}
                            <h3 className="text-lg font-bold text-white mb-3">
                              {service.title}
                            </h3>

                            {/* Description */}
                            <p className="text-white/80 text-sm mb-6 flex-grow leading-relaxed">
                              {service.description}
                            </p>

                            {/* Call to Action */}
                            <button
                              onClick={() => setIsPopupOpen(true)}
                              className={`cursor-pointer w-fit px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-sm mx-auto ${
                                currentSlide === index
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-white text-gray-800'
                              }`}
                            >
                              <span>Refer Now</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  {/* Manual Pagination Dots - Only on mobile */}
                  <div className="flex justify-center mt-6 gap-2">
                    {services.map((_, index) => (
                      <div
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`cursor-pointer transition-all duration-300 ${index === currentSlide
                          ? 'w-6 h-2 rounded-full bg-[#1FA971]'
                          : 'w-2 h-2 rounded-full bg-white/30 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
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

export default ReferWhat