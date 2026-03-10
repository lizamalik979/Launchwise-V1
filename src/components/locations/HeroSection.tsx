"use client"

import React, { useState } from 'react'
import { ChevronRight, Check, Mail, Phone, Clock, MapPin } from 'lucide-react'
import Link from 'next/link'
import Image, { StaticImageData } from 'next/image'
import PopupForm from '../home/PopupForm'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import type { SwiperRef } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// Custom styles for Swiper
const swiperStyles = `
  .main-images-swiper .swiper-pagination {
    bottom: -40px;
    position: relative;
    margin-top: 20px;
  }
  
  .main-images-swiper .swiper-pagination-bullet {
    background: #d1d5db;
    opacity: 0.5;
    width: 10px;
    height: 10px;
    margin: 0 4px;
    transition: all 0.3s ease;
  }
  
  .main-images-swiper .swiper-pagination-bullet-active {
    background: #1FA971;
    opacity: 1;
    transform: scale(1.2);
  }
  
  .main-images-swiper .swiper-slide {
    height: auto;
  }
`

interface LocationData {
    name: string;
    address: string;
    description: string;
    amenities: string[];
    images: StaticImageData[]; // Array of Next.js image imports
    contact: {
        phone: string;
        email: string;
    };
    hours: {
        weekdays: string;
        weekends: string;
        reception: string;
    };
    commute: {
        metro: string;
        parking: string;
    };
}

interface HeroSectionProps {
    location: LocationData;
}

const HeroSection = ({ location }: HeroSectionProps) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const swiperRef = React.useRef<SwiperRef>(null);

    const handleDotClick = (index: number) => {
        if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.slideTo(index);
        }
    };

    return (
        <div className="bg-white">
            {/* Custom Swiper Styles */}
            <style jsx global>{swiperStyles}</style>

            {/* Preload hints for critical images */}
            <link rel="preload" as="image" href={location.images[0]?.src} />

            <div className="px-4 md:px-20 py-8">
                <div className="max-w-7xl mx-auto">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
                    <Link href="/" className="hover:text-[#1FA971] transition-colors">
                        Home
                    </Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-gray-800 font-medium">{location.name}</span>
                </div>

                {/* Main Content Area */}
                <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-12">
                    {/* Left Column - Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image Gallery */}
                        <div className="space-y-4">
                            {/* Swiper Slider for All Images */}
                            <div className="relative">
                                <Swiper
                                    ref={swiperRef}
                                    modules={[Navigation, Pagination, Autoplay]}
                                    spaceBetween={16}
                                    slidesPerView={1}
                                    navigation={{
                                        nextEl: '.swiper-button-next',
                                        prevEl: '.swiper-button-prev',
                                    }}
                                    pagination={{
                                        clickable: true,
                                        dynamicBullets: true,
                                    }}
                                    autoplay={{
                                        delay: 3000,
                                        disableOnInteraction: false,
                                    }}
                                    loop={true}
                                    className="main-images-swiper"
                                    onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
                                >
                                    {location.images.map((image, index) => (
                                        <SwiperSlide key={index}>
                                            <div className="aspect-[16/9] bg-gray-200 rounded-xl overflow-hidden">
                                                <Image
                                                    src={image}
                                                    alt={`${location.name} - Image ${index + 1}`}
                                                    fill
                                                    className="object-cover rounded-xl"
                                                    priority={index === 0}
                                                    loading={index === 0 ? "eager" : "lazy"}
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                                                />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>

                                {/* Manual Pagination Dots */}
                                <div className="flex justify-center mt-0 gap-2">
                                    {location.images.map((_, index) => (
                                        <div
                                            key={index}
                                            onClick={() => handleDotClick(index)}
                                            className={`cursor-pointer transition-all duration-300 ${index === currentSlide
                                                ? 'w-6 h-2 rounded-full bg-[#1FA971]'
                                                : 'w-2 h-2 rounded-full bg-gray-300 hover:bg-[#1FA971]'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Location Details */}
                        <div className="space-y-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-800 mb-2">{location.name}</h1>
                                {/* <p className="text-gray-600">{location.address}</p> */}
                            </div>

                            {/* Service Icons */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <Mail className="w-5 h-5 text-[#1FA971]" />
                                    <span className="text-sm font-medium">Mail Service</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <Phone className="w-5 h-5 text-[#1FA971]" />
                                    <span className="text-sm font-medium">Phone Support</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <Clock className="w-5 h-5 text-[#1FA971]" />
                                    <span className="text-sm font-medium">Business Hours</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                    <MapPin className="w-5 h-5 text-[#1FA971]" />
                                    <span className="text-sm font-medium">Prime Location</span>
                                </div>
                            </div>

                            {/* Features Included */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-3">Features Included</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['Mail Handling', 'Phone Support', 'Meeting Room Access', 'Business Address'].map((feature, index) => (
                                        <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Mobile Form - Shows below features on mobile */}
                        <div className="lg:hidden">
                            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                                {/* Form Header */}
                                <div className="mb-4">
                                    <h2 className="text-[16px] lg:text-[14px] font-bold text-[#1F446C] mb-1">
                                        Looking for a Smart Workspace Solution?
                                    </h2>
                                    <p className="text-[#616161] text-[14px] lg:text-[12px] leading-relaxed">
                                        Submit your details and find the best workspace options — Quick, Easy, and Affordable.
                                    </p>
                                </div>

                                {/* Benefits Section */}
                                <div className="mb-4">
                                    <h3 className="text-lg lg:text-sm font-semibold text-gray-800 mb-2">
                                        Our Workspace Services Include:
                                    </h3>
                                    <div className="text-[14px] lg:text-sm space-y-1.5">
                                        {[
                                            "Premium addresses in prime locations",
                                            "Mail handling & courier management",
                                            "Dedicated call answering & receptionist",
                                            "GST-compliant addresses for legal registration",
                                            "Easy setup with lease guidance & documentation"
                                        ].map((benefit, index) => (
                                            <div key={index} className="flex items-start gap-1.5">
                                                <div className="flex-shrink-0 w-3 h-3 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                                                    <Check className="w-1.5 h-1.5 text-white" />
                                                </div>
                                                <p className="text-gray-700 leading-tight">{benefit}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Pricing Section */}
                                <div className="mb-4 p-2 bg-gray-50 rounded-lg">
                                    <p className="text-gray-700 text-[14px] lg:text-sm  text-base mb-1">
                                        Office space at {location.name}
                                    </p>
                                    <p className="text-[14px] lg:text-sm font-bold text-[#1FA971]">
                                        Pricing as per requirements
                                    </p>
                                </div>

                                {/* CTA Button */}
                                <button
                                    onClick={() => setIsPopupOpen(true)}
                                    className="cursor-pointer w-full bg-[#1FA971] text-white font-semibold py-3 px-4 rounded-lg hover:bg-[#0046B3] transition-colors flex items-center justify-center gap-2 text-base"
                                >
                                    <span>Book Your Workspace Today!</span>
                                </button>

                                {/* Disclaimer */}
                                <p className="text-base text-[12px] lg:text-sm text-gray-500 mt-2 text-center">
                                    Your data is safe with us. We respect your privacy.
                                </p>
                            </div>
                        </div>

                        {/* About Section */}
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-gray-800">About {location.name}</h2>
                            <p className="text-gray-600 leading-relaxed">
                                {location.description}
                            </p>
                        </div>

                        {/* Workspace Timings */}
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-gray-800">Security & Facilities</h2>
                            <div className="flex flex-wrap gap-3">
                                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                    {location.hours.weekdays}
                                </span>
                                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                    {location.hours.weekends}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Form - Sticky on desktop */}
                    <div className="hidden lg:block lg:sticky lg:top-24 lg:h-fit">
                        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                            {/* Form Header */}
                            <div className="mb-4">
                                <h2 className="text-[14px] font-bold text-[#1F446C] mb-1">
                                    Looking for a Smart Workspace Solution?
                                </h2>
                                <p className="text-[#616161] text-[12px] leading-relaxed">
                                    Submit your details and find the best workspace options — Quick, Easy, and Affordable.
                                </p>
                            </div>

                            {/* Benefits Section */}
                            <div className="mb-4">
                                <h3 className="text-sm lg:text-xs font-semibold text-gray-800 mb-2">
                                    Our Workspace Services Include:
                                </h3>
                                <div className="text-sm lg:text-xs space-y-1.5">
                                    {[
                                        "Premium addresses in prime locations",
                                        "Mail handling & courier management",
                                        "Dedicated call answering & receptionist",
                                        "GST-compliant addresses for legal registration",
                                        "Easy setup with lease guidance & documentation"
                                    ].map((benefit, index) => (
                                        <div key={index} className="flex items-center gap-1.5">
                                            <div className="flex-shrink-0 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                                                <Check className="w-3 h-3 text-white" />
                                            </div>
                                            <p className="text-gray-700 text-xs leading-tight">{benefit}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Pricing Section */}
                            <div className="mb-4 p-2 bg-gray-50 rounded-lg">
                                <p className="text-gray-700 text-xs mb-1">
                                    Office space at {location.name}
                                </p>
                                <p className="text-base font-bold text-[#1FA971]">
                                    Pricing as per requirements
                                </p>
                            </div>

                            {/* CTA Button */}
                            <button
                                onClick={() => setIsPopupOpen(true)}
                                className="cursor-pointer w-full bg-[#1FA971] text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-[#0046B3] transition-colors flex items-center justify-center gap-2 text-sm"
                            >
                                <span>Book Your Workspace Today!</span>
                            </button>

                            {/* Disclaimer */}
                            <p className="text-xs text-gray-500 mt-2 text-center">
                                Your data is safe with us. We respect your privacy.
                            </p>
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

export default HeroSection
