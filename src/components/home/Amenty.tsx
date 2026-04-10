"use client";
import React, { useState } from "react";
import Image from "next/image";
import cafe from "../../../public/assets/images/Amenty/cafe.svg";
import cctv from "../../../public/assets/images/Amenty/cctv.svg";
import elevator from "../../../public/assets/images/Amenty/elevator.svg";
import power from "../../../public/assets/images/Amenty/power.svg";
import lobby from "../../../public/assets/images/Amenty/lobby.svg";
import security from "../../../public/assets/images/Amenty/security.svg";
import reception from "../../../public/assets/images/Amenty/reception.svg";
import buildingImage from "../../../public/assets/images/homepage/BuildingImage.webp";
import PopupForm from "./PopupForm";
import cityBanner from "../../../public/assets/images/Amenty/cityBanner.svg"
const amenities = [
  { icon: cafe, title: "Cafeteria & Dining Area" },
  { icon: cctv, title: "24/7 CCTV Surveillance" },
  { icon: elevator, title: "High-Speed Elevators" },
  { icon: power, title: "100% Power Backup" },
  { icon: lobby, title: "Grand Entrance Lobby" },
  { icon: security, title: "3-Level Security" },
  { icon: reception, title: "Centralized Reception Desk" },
];

const Amenities = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section className="bg-[#f3fffa] py-16 md:py-20 px-4 md:px-8 lg:px-20 flex">
      <div className="max-w-7xl mx-auto">
        {/* Header with decorative lines */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="hidden md:block h-px w-20 bg-[#2D7A4F]/30" />
          <h2 className="text-2xl md:text-4xl font-bold text-[#1A1A1A] text-center">
            Professional Building Amenities
          </h2>
          <span className="hidden md:block h-px w-20 bg-[#2D7A4F]/30" />
        </div>
        <p className="text-center text-[#4A5565] text-base md:text-lg max-w-3xl mx-auto mb-12">
         From metros to emerging business hubs, find a premium virtual office address wherever your business takes you.
        </p>

        {/* Amenities Grid */}
        <div className="max-w-5xl mx-auto mb-12">
          {/* Row 1 — 4 items */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-x-6 gap-y-6 mb-6 md:mb-8">
            {amenities.slice(0, 4).map((item, idx) => (
              <div
                key={`row1-${idx}`}
                className="flex items-center gap-3 md:gap-4"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm flex-shrink-0 flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm md:text-base font-medium text-[#1A1A1A] leading-snug">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Row 2 — 3 items offset */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-x-6 gap-y-6 md:pl-[12.5%]">
            {amenities.slice(4).map((item, idx) => (
              <div
                key={`row2-${idx}`}
                className="flex items-center gap-3 md:gap-4"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm flex-shrink-0 flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm md:text-base font-medium text-[#1A1A1A] leading-snug">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Don't see your city banner */}
        <div className="relative rounded-2xl  overflow-hidden bg-[linear-gradient(90deg,_#D6FFEE_80.27%,_rgba(31,169,113,0)_99.99%)] ">
          <div className="relative flex items-center justify-left min-h-[140px] md:min-h-[170px]">
            {/* Left content */}
            <div className="relative z-10 px-6 py-6 md:px-10 md:py-8 max-w-xl">
              <h3 className="text-xl md:text-2xl font-bold text-[#0F2E1B] mb-2">
                Don&apos;t see your city?
              </h3>
              <p className="text-[#1A3F27] text-sm md:text-[15px] mb-4 leading-relaxed">
                We&apos;re expanding rapidly. Request a virtual office in any
                Indian city and we&apos;ll set it up for you.
              </p>
              <button
                onClick={() => setIsPopupOpen(true)}
                className="inline-flex items-center gap-2 bg-[#1FA971] hover:bg-[#1E5C3A] text-white font-medium text-sm py-2 px-4 rounded-md transition-colors cursor-pointer"
              >
                Request a New City
              </button>
            </div>

            {/* Right image with fade into background */}
            <div className="absolute right-0 top-0 bottom-0 w-2/3 md:w-1/2 lg:w-[45%]">
              <div className="relative w-full h-full">
                <Image
                  src={cityBanner}
                  alt="Modern building facade"
                  fill
                  className="object-cover object-left"
                  sizes="(max-width: 768px) 66vw, 45vw"
                />
                {/* Gradient fade into mint background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#D6FFEE] via-[#D6FFEE]/100 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </section>
  );
};

export default Amenities;
