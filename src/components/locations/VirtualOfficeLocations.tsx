"use client"
import React, { useState } from 'react'
import Image from "next/image";
import { Mail, Phone, Wifi, Clock, MapPin, Building2 } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { useRouter } from 'next/navigation';
import one from "../../../public/assets/images/homepage/one.png";
import two from "../../../public/assets/images/homepage/two.png";
import three from "../../../public/assets/images/homepage/three.png";
import four from "../../../public/assets/images/homepage/four.png";
import five from "../../../public/assets/images/homepage/five.png";
import PopupForm from '../home/PopupForm';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Hardcoded location data array - 5 locations only
const locationData = [
    {
        id: 1,
        title: "Udyog Vihar Business Center",
        locationId: "udyog-vihar-business-center",
        price: "₹14,000",
        address: "Udyog Vihar, Phase 1, Gurugram, Haryana 122001",
        image: one,
        imageAlt: "Udyog Vihar Business Center",
        services: [
            { icon: Mail, text: "Mail Service" },
            { icon: Phone, text: "Phone Support" },
            { icon: Wifi, text: "High-Speed WiFi" },
            { icon: Clock, text: "24/7 Access" }
        ],
        features: ["Mail Handling", "Phone Support", "Meeting Room Access", "Business Address"]
    },
    {
        id: 2,
        title: "Sector 32 Workspace",
        locationId: "sector-32-workspace",
        price: "₹13,500",
        address: "Sector 32, Gurugram, Haryana 122001",
        image: two,
        imageAlt: "Sector 32 Workspace",
        services: [
            { icon: Mail, text: "Mail Service" },
            { icon: Phone, text: "Phone Support" },
            { icon: Building2, text: "Prime Location" },
            { icon: Clock, text: "Business Hours" }
        ],
        features: ["Mail Handling", "Phone Support", "Meeting Room Access", "Business Address"]
    },
    {
        id: 3,
        title: "Sector 44 Corporate Hub",
        locationId: "sector-44-corporate-hub",
        price: "₹16,500",
        address: "Sector 44, Gurugram, Haryana 122001",
        image: three,
        imageAlt: "Sector 44 Corporate Hub",
        services: [
            { icon: Mail, text: "Mail Service" },
            { icon: Phone, text: "Dedicated Line" },
            { icon: Wifi, text: "High-Speed WiFi" },
            { icon: Clock, text: "24/7 Access" }
        ],
        features: ["Premium Address", "Dedicated Phone Line", "Secretary Services", "Conference Room"]
    },
    {
        id: 4,
        title: "Golf Course Extension",
        locationId: "golf-course-extension",
        price: "₹17,500",
        address: "Golf Course Extension Road, Gurugram, Haryana 122001",
        image: four,
        imageAlt: "Golf Course Extension",
        services: [
            { icon: Mail, text: "Mail Service" },
            { icon: Phone, text: "Phone Support" },
            { icon: Building2, text: "Prime Location" },
            { icon: Clock, text: "24/7 Access" }
        ],
        features: ["Mail Handling", "Phone Support", "Meeting Room Access", "Business Address"]
    },
    {
        id: 5,
        title: "MG Road Corporate Center",
        locationId: "mg-road-corporate-center",
        price: "₹18,000",
        address: "MG Road, Gurugram, Haryana 122001",
        image: five,
        imageAlt: "MG Road Corporate Center",
        services: [
            { icon: Mail, text: "Mail Service" },
            { icon: Phone, text: "Dedicated Line" },
            { icon: Wifi, text: "High-Speed WiFi" },
            { icon: Clock, text: "24/7 Access" }
        ],
        features: ["Premium Address", "Dedicated Phone Line", "Secretary Services", "Conference Room"]
    },
];

const VirtualOfficeLocations = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const router = useRouter();

    const handleCardClick = (locationId: string) => {
        router.push(`/locations/${locationId}`);
    };

    const handleGetStartedClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card click when button is clicked
        setIsPopupOpen(true);
    };

    return (
        <div className="bg-white py-8 md:py-16">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20">
                {/* Header Section */}
                <div className="mb-0">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                <span className="text-[#1FA971]">Prime Office Spaces</span>
                                <span className="text-black inline md:block"> in Gurugram</span>
                            </h2>
                        </div>
                        <div className="lg:max-w-[600px] lg:pt-2">
                            <p className="text-gray-600 text-lg">
                            Establish your business presence in Gurgaon&apos;s key locations without high overhead costs. Choose from our premium office packages.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Cards Swiper */}
                <div className="relative px-4 py-8">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={32}
                        slidesPerView={1}
                        breakpoints={{
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 32,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 32,
                            }
                        }}
                        loop={true}
                        autoplay={{
                            delay: 2000,
                            disableOnInteraction: false,
                        }}
                        className="virtual-office-swiper"
                        onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
                    >
                        {locationData.map((location) => (
                            <SwiperSlide key={location.id}>
                                <div 
                                    className="bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-lg shadow-sm h-[400px] flex flex-col"
                                    onClick={() => handleCardClick(location.locationId)}
                                >
                                    {/* Image */}
                                    <div className="h-36 relative flex-shrink-0">
                                        <Image 
                                            src={location.image} 
                                            alt={location.imageAlt} 
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    
                                    {/* Content */}
                                    <div className="p-4 flex-1 flex flex-col">
                                        {/* Title and Price */}
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-lg font-semibold text-gray-800">{location.title}</h3>
                                            {/* <div className="text-right">
                                                <span className="text-[#1FA971] font-bold text-lg">{location.price}</span>
                                                <div className="text-gray-500 text-sm">/month</div>
                                            </div> */}
                                        </div>
                                        
                                        {/* Address */}
                                        <div className="flex items-center text-gray-600 mb-3">
                                            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                                            <span className="text-sm line-clamp-2">{location.address}</span>
                                        </div>
                                        
                                        {/* Services Icons */}
                                        <div className="grid grid-cols-2 gap-2 mb-4 flex-1">
                                            {location.services.map((service, index) => {
                                                const IconComponent = service.icon;
                                                return (
                                                    <div key={index} className="flex items-center text-gray-600 text-sm">
                                                        <IconComponent className="w-4 h-4 mr-2 text-[#1FA971] flex-shrink-0" />
                                                        <span className="truncate">{service.text}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        
                                        {/* Get Started Button */}
                                        <button 
                                            onClick={(e) => handleGetStartedClick(e)} 
                                            className="w-full bg-gray-100 border border-gray-300 text-gray-700 cursor-pointer py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors mt-auto"
                                        >
                                            Get Started
                                        </button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    
                    {/* Custom Centered Pagination */}
                    <div className="flex justify-center mt-8 gap-2">
                        {locationData.map((_, index) => (
                            <button
                                key={index}
                                className={`w-3 h-3 rounded-full transition-colors ${
                                    index === currentSlide 
                                        ? 'bg-[#1FA971]' 
                                        : 'bg-gray-300 hover:bg-gray-400'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
        </div>
    )
}

export default VirtualOfficeLocations;