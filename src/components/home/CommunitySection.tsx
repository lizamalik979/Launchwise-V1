"use client"

import React, { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import MapPinIcon from '../../../public/assets/images/homepage/MapPin.svg';
import UserThreeIcon from '../../../public/assets/images/homepage/UsersThree.svg';
import CheckMarkIcon from '../../../public/assets/images/homepage/SealCheck_icon.svg';
import shieldIcon from '../../../public/assets/images/homepage/ShieldCheck.svg';
import TrendUpIcon from '../../../public/assets/images/homepage/TrendUp.svg';
import MoneyIcon from '../../../public/assets/images/homepage/Money.svg';
import Image from 'next/image';

const CommunitySection = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Submit the form directly to Zoho
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  const features = [
    {
      icon: MapPinIcon,
      title: "Prestigious Business Address",
      description: "Choose a workspace in India's most accessible and prestigious hubs."
    },
    {
      icon: CheckMarkIcon,
      title: "GST Registration Support",
      description: "Walk into your space fully equipped: high-speed internet, ergonomic furniture, secure access, and seamless support."
    },
    {
      icon: TrendUpIcon,
      title: "Room to Grow",
      description: "From solo professionals to growing teams, our flexible managed offices scale with your needs."
    },
    {
      icon: shieldIcon,
      title: "Company Incorporation Address",
      description: "Enjoy a workspace you can rely on, with CCTV surveillance, access control, and 24/7 security."
    },
    {
      icon: UserThreeIcon,
      title: "Mail Handling & Notifications",
      description: "Network with fellow creators, entrepreneurs, and professionals who push you forward."
    },
    {
      icon: MoneyIcon,
      title: "Transparent Pricing, Trusted & Secure",
      description: "Transparent plan options, without brokerage or hidden costs."
    }
  ];

  const stats = [
    { number: "15+", label: "Prime Business Locations", highlight: true },
    { number: "200+", label: "Companies Registered", highlight: true },
    { number: "50+", label: "Happy Businesses", highlight: true },
    { number: "24/7", label: "Mail Handling Support", highlight: true }
  ];

  return (
    <div className="bg-gradient-to-br from-amber-20 to-blue-50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-20">
        {/* Content Columns */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 mb-12">
          {/* Left Column - Header, Features Grid, and Statistics */}
          <div className="flex-1 lg:max-w-none max-w-2xl">
            {/* Header Section - Left Side */}
            <div className="text-left mb-6">
              <h2 className="text-2xl md:text-4xl font-semibold max-w-[400px] leading-tight text-gray-900 mb-3">
                Be Part of the Launchwise Business Network
              </h2>
              <p className="text-lg text-[#716868]">
                Fill out your interest in the form below, and our team will help you set up your virtual office quickly.

              </p>
            </div>

            {/* Feature Cards in 3x2 Grid */}
            <div className="grid md:mt-8 mt-4 md:grid-cols-3 grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl px-4 py-8 shadow-[0px_0px_4px_3px_rgba(237,245,255,1.00)] border border-gray-100 transition-shadow duration-300">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-2 p-2 rounded-lg bg-blue-50">
                      <Image 
                        src={feature.icon} 
                        alt={feature.title} 
                        width={24} 
                        height={24}
                        className="w-6 h-6"
                      />
                    </div>
                    <h3 className="text-xs font-semibold text-gray-900 leading-tight">
                      {feature.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

           
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white rounded-xl shadow-lg p-5 w-full max-w-lg lg:max-w-md">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-gray-800 mb-1">Join Our Community</h3>
              <p className="text-gray-600 text-sm">Get started with your workspace journey today</p>
            </div>

            <form 
              ref={formRef}
              onSubmit={handleSubmit}
              method="POST"
              action="https://forms.zohopublic.in/safeledgerprivatelimited/form/CoworkingSpaceAds2025/formperma/HTuo3_lPytGzlwDTG9N_3JGk_PLmoHAeQ8sQCYmfpS4/htmlRecords/submit"
              acceptCharset="UTF-8"
              className="space-y-2.5"
            >
              {/* Full Name */}
              <div>
                <label htmlFor="communityFullName" className="block text-gray-700 font-medium mb-1 text-xs">
                  Full Name
                </label>
                <input
                  type="text"
                  name="SingleLine"
                  id="communityFullName"
                  placeholder="Enter your name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors text-sm"
                  required
                />
              </div>

              {/* Work Email */}
              <div>
                <label htmlFor="communityWorkEmail" className="block text-gray-700 font-medium mb-1 text-xs">
                  Work Email
                </label>
                <input
                  type="email"
                  name="Email"
                  id="communityWorkEmail"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors text-sm"
                  required
                />
              </div>

              {/* Contact Number */}
              <div>
                <label htmlFor="communityContactNumber" className="block text-gray-700 font-medium mb-1 text-xs">
                  Contact Number
                </label>
                <input
                  type="tel"
                  name="PhoneNumber_countrycode"
                  id="communityContactNumber"
                  placeholder="+91 9876543210"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors text-sm"
                />
              </div>

              {/* Team Size */}
              <div>
                <label htmlFor="communityTeamSize" className="block text-gray-700 font-medium mb-1 text-xs">
                  Team Size
                </label>
                <select
                  name="Dropdown"
                  id="communityTeamSize"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors bg-white text-sm"
                >
                  <option value="-Select-">-Select-</option>
                  <option value="1-5 People">1-5 People</option>
                  <option value="6-10 People">6-10 People</option>
                  <option value="11-20 People">11-20 People</option>
                  <option value="21-50 People">21-50 People</option>
                  <option value="50+ People">50+ People</option>
                </select>
              </div>

              {/* City */}
              <div>
                <label htmlFor="communityCity" className="block text-gray-700 font-medium mb-1 text-xs">
                  City
                </label>
                <input
                  type="text"
                  name="Dropdown1"
                  id="communityCity"
                  value="Gurugram"
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 text-sm cursor-not-allowed"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r cursor-pointer from-[#1FA971] to-[#0046B3] text-white font-semibold py-2.5 px-4 rounded-lg hover:from-[#0046B3] hover:to-[#003A99] transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                >
                  <span>Join Our Community</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
        
         {/* Statistics Section */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-xl md:text-2xl font-bold mb-1 ${stat.highlight ? 'text-[#00275E]' : 'text-gray-800'}`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600 text-xs md:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
      </div>
    </div>
  )
}

export default CommunitySection 