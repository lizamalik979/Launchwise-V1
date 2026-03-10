"use client"
import React from 'react'
import MapPinIcon from '../../../public/assets/images/homepage/MapPin.svg';
import UserThreeIcon from '../../../public/assets/images/homepage/UsersThree.svg';
import CheckMarkIcon from '../../../public/assets/images/homepage/SealCheck_icon.svg';
import shieldIcon from '../../../public/assets/images/homepage/ShieldCheck.svg';
import TrendUpIcon from '../../../public/assets/images/homepage/TrendUp.svg';
import MoneyIcon from '../../../public/assets/images/homepage/Money.svg';
import Image from 'next/image';
import PopupForm from './PopupForm';
import { useState } from 'react';

const WhyChoose = () => {
  const [showPopup, setShowPopup] = useState(false);
  
  const features = [
    {
      icon: MapPinIcon,
      title: "Premium Locations That Matter"
    },
    {
      icon: shieldIcon,
      title: "Trusted and Secure"
    },
    {
      icon: UserThreeIcon,
      title: "Community That Works for You"
    },
    {
      icon: CheckMarkIcon,
      title: "Plug-and-Play Setup"
    },
    {
      icon: TrendUpIcon,
      title: "Room to Grow"
    },
    {
      icon: MoneyIcon,
      title: "Straightforward Pricing, No Surprises"
    }
  ];

  const stats = [
    { number: "15+", label: "Prime Locations" },
    { number: "200+", label: "Productive Workstations" },
    { number: "50+", label: "Satisfied Business" },
    { number: "24/7", label: "Workspace Access" }
  ];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-blue-50 py-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Be Part Of The Launchwise Community
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Fill in your details and book the perfect workspace where connections spark, ideas grow and success follows.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 lg:gap-4">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="group relative">
                <div className="relative text-center p-3 md:p-6 lg:p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg shadow-[#EDF5FF] transition-all duration-300 h-full flex flex-col justify-center">
                  <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-[#F2F7FF] rounded-2xl flex items-center justify-center mb-4 md:mb-6 lg:mb-4 mx-auto transform transition-transform duration-300 group-hover:rotate-6">
                    <Image src={IconComponent} alt={feature.title} className="size-[40px] text-white" />
                  </div>
                  <h3 className="text-xs md:text-sm lg:text-[14px] font-medium text-[#242424] mb-2 group-hover:text-[#2F2F2F] transition-colors duration-300 leading-tight">
                    {feature.title}
                  </h3>
                </div>
              </div>
            )
          })}
        </div>
        {/* Statistics Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 mb-12 mt-12 gap-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#00275E] mb-2">
                {stat.number}
              </div>
              <div className="text-[#4C525C] font-medium text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <div className="relative z-10">
              <button onClick={() => setShowPopup(true)} className="bg-gradient-to-r from-[#1FA971] to-[#00327D] mx-auto mt-6 hover:opacity-90 hover:scale-98 transition-all duration-300 text-white px-6 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                Join Our Community
              </button>
            </div>
      </div>
      {showPopup && <PopupForm isOpen={showPopup} onClose={() => setShowPopup(false)} />}
    </div>
  )
}

export default WhyChoose