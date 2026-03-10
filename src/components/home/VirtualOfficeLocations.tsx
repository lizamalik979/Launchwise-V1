"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Mail, Phone, Wifi, Clock, MapPin, Building2 } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useRouter } from "next/navigation";
import one from "../../../public/assets/images/homepage/one.png";
import two from "../../../public/assets/images/homepage/two.png";
import three from "../../../public/assets/images/homepage/three.png";
import four from "../../../public/assets/images/homepage/four.png";
import five from "../../../public/assets/images/homepage/five.png";
import PopupForm from "./PopupForm";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Location data array
const locationData = [
  {
    id: 1,
    title: "Udyog Vihar Business Center",
    locationId: "udyog-vihar-business-center",
    price: "₹14,000",
    address: "Udyog Vihar, Phase 1, Gurgaon",
    image: one,
    imageAlt: "Udyog Vihar Business Center",
    services: [
      { icon: Mail, text: "Mail Service" },
      { icon: Phone, text: "Phone Support" },
      { icon: Wifi, text: "High-Speed WiFi" },
      { icon: Clock, text: "24/7 Access" },
    ],
    features: [
      "Mail Handling",
      "Phone Support",
      "Meeting Room Access",
      "Business Address",
    ],
  },
  {
    id: 2,
    title: "Sector 32 Workspace",
    locationId: "sector-32-workspace",
    price: "₹13,500",
    address: "Sector 32, Gurgaon",
    image: two,
    imageAlt: "Sector 32 Workspace",
    services: [
      { icon: Mail, text: "Mail Service" },
      { icon: Phone, text: "Phone Support" },
      { icon: Building2, text: "Prime Location" },
      { icon: Clock, text: "Business Hours" },
    ],
    features: [
      "Mail Handling",
      "Phone Support",
      "Meeting Room Access",
      "Business Address",
    ],
  },
  {
    id: 3,
    title: "Sector 44 Corporate Hub",
    locationId: "sector-44-corporate-hub",
    price: "₹16,500",
    address: "Sector 44, Gurgaon",
    image: three,
    imageAlt: "Sector 44 Corporate Hub",
    services: [
      { icon: Mail, text: "Mail Service" },
      { icon: Phone, text: "Dedicated Line" },
      { icon: Wifi, text: "High-Speed WiFi" },
      { icon: Clock, text: "24/7 Access" },
    ],
    features: [
      "Premium Address",
      "Dedicated Phone Line",
      "Secretary Services",
      "Conference Room",
    ],
  },
  {
    id: 4,
    title: "Golf Course Extension",
    locationId: "golf-course-extension",
    price: "₹17,500",
    address: "Golf Course Extension Road, Gurgaon",
    image: four,
    imageAlt: "Golf Course Extension",
    services: [
      { icon: Mail, text: "Mail Service" },
      { icon: Phone, text: "Phone Support" },
      { icon: Building2, text: "Prime Location" },
      { icon: Clock, text: "24/7 Access" },
    ],
    features: [
      "Mail Handling",
      "Phone Support",
      "Meeting Room Access",
      "Business Address",
    ],
  },
  {
    id: 5,
    title: "MG Road Corporate Center",
    locationId: "mg-road-corporate-center",
    price: "₹18,000",
    address: "MG Road, Sector 28, Gurgaon",
    image: five,
    imageAlt: "MG Road Corporate Center",
    services: [
      { icon: Mail, text: "Mail Service" },
      { icon: Phone, text: "Dedicated Line" },
      { icon: Wifi, text: "High-Speed WiFi" },
      { icon: Clock, text: "24/7 Access" },
    ],
    features: [
      "Premium Address",
      "Dedicated Phone Line",
      "Secretary Services",
      "Conference Room",
    ],
  },
];

const VirtualOfficeLocations = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const router = useRouter();

  const handleCardClick = (locationId: string) => {
    router.push(`/locations/${locationId}`);
  };

  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click when button is clicked
    setIsPopupOpen(true);
  };

  return (
    <div className="bg-gray-50 py-1 px-4 md:px-8 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mt-4 mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
            <span className="text-black"> Virtual Office Locations </span>
            <span className="text-[#1FA971]">Across India</span>{" "}
          </h2>
          <p className="text-[#6C7F93] text-lg max-w-2xl mx-auto">
            Establish an office with a premium commercial address in India’s
            prime business locations and build trust with clients, partners, and
            authorities.
          </p>
        </div>

        {/* Cards Swiper */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay]}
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
              },
            }}
            pagination={{
              clickable: true,
              type: "bullets",
            }}
            loop={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            className="virtual-office-swiper"
          >
            {locationData.map((location) => (
              <SwiperSlide key={location.id}>
                <div
                  className="bg-white rounded-xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
                  onClick={() => handleCardClick(location.locationId)}
                >
                  {/* Image */}
                  <div className="h-40 relative">
                    <Image
                      src={location.image}
                      alt={location.imageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Title and Price */}
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold mb-2 text-gray-800">
                        {location.title}
                      </h3>
                      {/* <div className="text-right">
                                                <span className="text-[#1FA971] font-bold text-lg">{location.price}</span>
                                                <div className="text-gray-500 text-sm">/month</div>
                                            </div> */}
                    </div>

                    {/* Address */}
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{location.address}</span>
                    </div>

                    {/* Services Icons */}
                    <div className="flex flex-wrap gap-3 mb-3">
                      {location.services.map((service, index) => {
                        const IconComponent = service.icon;
                        return (
                          <div
                            key={index}
                            className="flex items-center text-gray-600 text-sm"
                          >
                            <IconComponent className="w-4 h-4 mr-2" />
                            <span>{service.text}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Features Included */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Features Included:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {location.features.map((feature, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={(e) => handleGetStartedClick(e)}
                        className="flex-1 bg-white border border-gray-300 text-gray-700 cursor-pointer py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                      >
                        Get Started
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </div>
  );
};

export default VirtualOfficeLocations;
