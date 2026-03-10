"use client"

import React, { useState } from 'react'
import Image from "next/image"
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import PopupForm from './PopupForm'
import space1 from "../../../public/assets/images/homepage/space1.webp"
import space2 from "../../../public/assets/images/homepage/space2.webp"
import space3 from "../../../public/assets/images/homepage/space3.webp"
import space4 from "../../../public/assets/images/homepage/space4.webp"

const ExploreSpaces = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const spaces = [
    {
      id: 1,
      image: space1,
      title: "Open Work Area",
      description: "Energize your day in a vibrant workspace designed for collaboration and creativity.",
      alt: "Open Coworking Area"
    },
    {
      id: 2,
      image: space2,
      title: "Private Offices",
      description: "Enjoy focus and privacy with dedicated cabins tailored for you and your team.",
      alt: "Private Offices"
    },
    {
      id: 3,
      image: space3,
      title: "Meeting Rooms",
      description: "Host impactful meetings in thoughtfully equipped, professional conference spaces.",
      alt: "Meeting Rooms"
    },
    {
      id: 4,
      image: space4,
      title: "Lounge Areas",
      description: "Brainstorm in inviting lounge zones designed for relaxation, informal meetings, and creative sparks.",
      alt: "Lounge Areas"
    }
  ];

  return (
    <div className=" py-16 px-2 md:px-4 lg:px-8 mt-[450px] md:mt-[250px] lg:mt-[200px]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gray-800">Virtual Office Solutions That</span>{" "}
            <span className="text-[#1FA971]">Suit Your Business</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
          Whether you're a startup founder, a remote company, or an expanding business, get a credible address and essential admin support that fit your needs.

          </p>
        </div>

        {/* Image Carousel */}
        <div className="relative ">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            pagination={{
              clickable: true,
              type: 'bullets',
            }}
            loop={true}
            className="rounded-xl overflow-hidden"
          >
            {spaces.map((space) => (
              <SwiperSlide key={space.id}>
                <div className="relative h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                    priority={space.id === 1}
                  />
                  {/* Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 md:p-8">
                    <div className="text-white">
                      <h3 className="text-xl md:text-2xl font-bold mb-2">{space.title}</h3>
                      <p className="text-white/90 text-sm md:text-base">{space.description}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}



          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev absolute left-3 md:left-6 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 border border-gray-200">
            <ChevronLeft className="w-3 h-3 md:w-4 md:h-4 text-gray-700" />
          </button>
          <button className="swiper-button-next absolute right-3 md:right-6 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 border border-gray-200">
            <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-gray-700" />
          </button>
        </div>

        {/* Call-to-Action */}
        <div className="text-center">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#1FA971] text-white cursor-pointer font-semibold py-2 px-8 rounded-lg text-lg hover:bg-[#0046B3] transition-colors"
          >
            Schedule a Visit
          </button>
        </div>
      </div>

      {/* Swiper custom CSS */}
      <style jsx global>{`
        .swiper-pagination {
          position: static !important;
          bottom: auto !important;
          left: auto !important;
          transform: none !important;
          margin-top: 24px !important;
          margin-bottom: 32px !important;
          display: flex !important;
          justify-content: center !important;
          gap: 8px !important;
        }
        .swiper-pagination-bullet {
          width: 12px !important;
          height: 12px !important;
          background: #D1D5DB !important;
          opacity: 1 !important;
          margin: 0 !important;
          position: static !important;
        }
        .swiper-pagination-bullet-active {
          background: #1FA971 !important;
        }
        .swiper-button-prev,
        .swiper-button-next {
          display: flex !important;
          border-radius: 50% !important;
        }
        @media (max-width: 768px) {
          .swiper-button-prev,
          .swiper-button-next {
            width: 32px !important;
            height: 32px !important;
          }
          .swiper-button-prev svg,
          .swiper-button-next svg {
            width: 12px !important;
            height: 12px !important;
          }
        }
        @media (min-width: 769px) {
          .swiper-button-prev,
          .swiper-button-next {
            width: 40px !important;
            height: 40px !important;
          }
          .swiper-button-prev svg,
          .swiper-button-next svg {
            width: 16px !important;
            height: 16px !important;
          }
        }
        .swiper-button-prev:after,
        .swiper-button-next:after {
          display: none;
        }
      `}</style>

      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </div>
  )
}

export default ExploreSpaces
