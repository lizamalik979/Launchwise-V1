"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { useRouter } from "next/navigation";
import one from "../../../public/assets/images/homepage/one.png";
import two from "../../../public/assets/images/homepage/two.png";
import three from "../../../public/assets/images/homepage/three.png";
import four from "../../../public/assets/images/homepage/four.png";
import five from "../../../public/assets/images/homepage/five.png";
import PopupForm from "./PopupForm";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const cities = [
  {
    id: 1,
    name: "Gurugram",
    locationId: "udyog-vihar-business-center",
    price: "₹5999/month",
    image: one,
  },
  {
    id: 2,
    name: "Delhi",
    locationId: "sector-32-workspace",
    price: "₹4999/month",
    image: two,
  },
  {
    id: 3,
    name: "Bangalore",
    locationId: "sector-44-corporate-hub",
    price: "₹6999/month",
    image: three,
  },
  {
    id: 4,
    name: "Mumbai",
    locationId: "golf-course-extension",
    price: "₹5999/month",
    image: four,
  },
  {
    id: 5,
    name: "Pune",
    locationId: "mg-road-corporate-center",
    price: "₹4999/month",
    image: five,
  },
  {
    id: 6,
    name: "Hyderabad",
    locationId: "udyog-vihar-business-center",
    price: "₹6999/month",
    image: one,
  },
  {
    id: 7,
    name: "Chennai",
    locationId: "sector-32-workspace",
    price: "₹5999/month",
    image: two,
  },
];

const CitiesSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const swiperRef = useRef<SwiperClass | null>(null);
  const router = useRouter();

  return (
    <section className="bg-white py-16 md:py-20 px-4 md:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto ">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-xs md:text-sm font-medium text-[#5C5C5C] uppercase tracking-wider mb-3">
            Our Network, Trusted by 10,000+ Virtual Office Users
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold  mb-4 bg-gradient-to-r from-[#409070] via-[#045C38] to-[#045C38] bg-clip-text text-transparent">
            Available in 7 Cities{" "}
            Across India
          </h2>
          <p className="text-base md:text-lg text-[#252525] max-w-2xl mx-auto">
            From metros to emerging business hubs, find a premium virtual office address wherever your business takes you.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous"
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-11 h-11 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md hover:bg-[#2D7A4F] hover:text-white hover:border-[#2D7A4F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next"
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-11 h-11 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md hover:bg-[#2D7A4F] hover:text-white hover:border-[#2D7A4F] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <Swiper
            modules={[Navigation, Pagination]}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            pagination={{ clickable: true, type: "bullets" }}
            className="cities-swiper"
          >
            {cities.map((city) => (
              <SwiperSlide key={city.id}>
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  {/* Image */}
                  <div className="relative h-48 w-full">
                    <Image
                      src={city.image}
                      alt={city.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                      {city.name}
                    </h3>
                    <p className="text-sm text-[#555555] mb-4">
                      Starting at{" "}
                      <span className="font-semibold text-[#2D7A4F]">
                        {city.price}
                      </span>
                    </p>
                    <button
                      onClick={() => router.push(`/locations/${city.locationId}`)}
                      className="w-full bg-[#1FA971] hover:bg-[#1E5C3A] text-white font-semibold py-2.5 px-4 rounded-full transition-colors cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </section>
  );
};

export default CitiesSection;
