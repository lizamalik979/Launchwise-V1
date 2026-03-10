"use client";
import React, { useState } from "react";
import Image from "next/image";
import one from "../../../public/assets/images/locations/one.webp";
import two from "../../../public/assets/images/locations/nine.webp";
import three from "../../../public/assets/images/homepage/three.webp";
import four from "../../../public/assets/images/homepage/four.webp";
import five from "../../../public/assets/images/homepage/five.webp";
import HeroSectionForm from "./HeroSectionForm";
import PopupForm from "./PopupForm";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const HeroSection = () => {
  const images = [one, two, three, four, five];
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  return (
    <>
      <div className="px-4 pt-2 md:px-8 md:pt-4 lg:px-20 lg:pt-6">
        <div className=" mx-auto max-w-[1280px]">
          {/* Hero Content with Form at Bottom */}
          <div className="relative bg-[#FBFCFF] shadow-lg">
            {/* Hero Content - Two Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 py-8 lg:p-12">
              {/* Left Column - Content */}
              <div className="flex flex-col justify-center text-center lg:text-left">
                {/* Main Heading */}
                <h1 className="text-2xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-6 leading-tight text-center lg:text-left">
                  <span className="inline-block">
                    Premium Business
                    <span className="bg-[#1FA971] text-white px-2 py-1 ml-2 rounded-lg inline-block mb-1">
                      Address  
                    </span>
                  </span>
                  <br className="mb-2" />
                  <span className="inline-block">
                    Without Renting an
                    <span className="bg-[#1FA971] text-white px-2 py-1 ml-2 rounded-lg inline-block">
                      Office
                    </span>
                  </span>
                </h1>

                {/* Subtext */}
                <p className="text-base md:text-lg font-medium text-gray-600 mb-6 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                  Launch your business with a prestigious virtual office address in Gurugram. Get a compliant address for GST registration, company incorporation, and business correspondence.

                </p>

                {/* Apply Button */}
                <button
                  onClick={() => setIsPopupOpen(true)}
                  className="flex items-center justify-center gap-2 bg-[#1FA971] text-white cursor-pointer px-6 py-3 rounded-lg font-medium hover:bg-[#0046B3] transition-colors mb-8 lg:mb-16 w-fit mx-auto lg:mx-0"
                >
                  <span>Explore Virtual Office Address
</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              {/* Right Column - Image Slider */}
              <div className="relative px-2 lg:-mr-12">
                {/* Fixed gradient overlay - hidden on mobile */}
                <div
                  className="absolute left-0 top-0 w-1/4 h-full pointer-events-none z-10 hidden lg:block"
                  style={{
                    background:
                      "linear-gradient(270.27deg, rgba(251, 252, 255, 0) 0%, rgba(251, 252, 255, 0.8) 100%)",
                  }}
                />
                <Swiper
                  modules={[Autoplay, Pagination]}
                  spaceBetween={0}
                  slidesPerView={1}
                  autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                  }}
                  pagination={{
                    clickable: true,
                    type: "bullets",
                  }}
                  loop={true}
                  className="hero-swiper h-64 lg:h-80"
                  onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
                >
                  {images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <div className="relative w-full h-full rounded-xl overflow-hidden">
                        <Image
                          src={image}
                          alt={`Workspace ${index + 1}`}
                          fill
                          className="object-cover"
                          priority={index === 0}
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                {/* Manual Pagination Dots */}
                <div className="flex justify-center mt-4 gap-2">
                  {images.map((_, index) => (
                    <div
                      key={index}
                      className={`cursor-pointer transition-all duration-300 ${
                        index === currentSlide
                          ? "w-6 h-2 rounded-full bg-[#1FA971]"
                          : "w-2 h-2 rounded-full bg-gray-300 hover:bg-[#1FA971]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Form Section - Positioned at Bottom */}
            <div className="absolute bottom-[-410px] sm:bottom-[-410px] md:bottom-[-200px] lg:bottom-[-200px] left-0 right-0 z-30">
              <HeroSectionForm />
            </div>
          </div>
        </div>
      </div>

      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
};

export default HeroSection;
