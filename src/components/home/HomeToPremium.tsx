"use client";
import React from "react";
import Image from "next/image";

import { ArrowRight } from "lucide-react";
import BgImage from "../../../public/assets/images/homepage/new_bg_img.svg";
import BgImage2 from "../../../public/assets/images/homepage/mobile_bg.svg";

import Link from "next/link";

const HeroSection = () => {
  return (
    <>
      <div className="relative flex flex-col max-w-[1200px] mx-auto justify-center items-center px-4 md:px-0 py-4 md:py-10">
        <div className="w-full text-center mb-6 md:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2F2F2F] bg-gradient-to-r from-[#2F2F2F] to-[#2F2F2F] bg-clip-text text-transparent leading-tight">
            Explore Our Premium Space
          </h2>
        </div>
        <div className="relative rounded-xl sm:rounded-2xl md:rounded-3xl z-10  md:pl-10 w-full max-w-[100%] shadow-lg overflow-hidden">
          {/* Background Image inside the card - No Filter */}
          <div className="absolute inset-0 z-0">
            <Image
              src={BgImage2}
              alt="Modern office building"
              fill
              className="object-cover md:hidden"
              priority
            />
            <Image
              src={BgImage}
              alt="Modern office building"
              fill
              className="object-cover hidden md:block"
              priority
            />
          </div>

          {/* Content over the image - Centered Vertically */}
          <div className="relative z-10 h-full flex flex-col justify-start md:justify-center px-4  sm:px-5 py-3 sm:py-8 md:px-10 space-y-6">
            <h3 className="text-[20px] sm:text-[20px] md:text-3xl md:max-w-[250px] md:max-w-[550px] font-semibold text-white text-center text-left">
              Position your company at Gurugram&apos;s most prestigious business
              address.
            </h3>
            <div className="flex justify-start">
              <Link href="/premium-workspace">
                <button className="bg-[#FEEED6] hover:opacity-90 hover:scale-95 text-[#2F2F2F]  px-4 py-1 sm:px-6  rounded-xl text-[10px] md:text-lg font-bold  transition duration-300 flex items-center gap-2 cursor-pointer">
                  Visit Now!{" "}
                  <ArrowRight className="size-3 sm:size-5" strokeWidth={3} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Form - Positioned outside the section */}
      {/* {showPopup && <PopupForm isOpen={showPopup} onClose={() => setShowPopup(false)} />} */}
    </>
  );
};

export default HeroSection;
