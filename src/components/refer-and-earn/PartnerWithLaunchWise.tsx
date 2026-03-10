"use client"

import React, { useState } from 'react'
import { ArrowRight, HandshakeIcon } from 'lucide-react'
import PopupForm from './popupform'

const PartnerWithLaunchwise = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const features = [
    {
      title: "Recurring Income",
      description: "Earn ongoing commissions from every client you bring"
    },
    {
      title: "Flexible Partnership",
      description: "Work on your own terms with no fixed commitments"
    },
    {
      title: "Dedicated Launchwise Support",
      description: "Full support team to help you succeed"
    },
    {
      title: "Transparent Tracking System",
      description: "Clear visibility into your referrals and earnings"
    }
  ]

  return (
    <div className="bg-white py-16 relative overflow-hidden">
      {/* Wavy Background Lines */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20 relative z-10">
        {/* Main Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Partner with Launchwise
          </h2>
          <p className="text-xl font-semibold text-[#737373]">
            Earn Revenue for Every Client You Bring
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Benefits */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <div key={index}>
                <h3 className="text-xl font-bold text-[#072D69] mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}

            {/* Call-to-Action Button */}
            <div className="pt-4">
              <button 
                onClick={() => setIsPopupOpen(true)}
                className="flex items-center gap-3 bg-[#1FA971] text-white px-8 py-2 rounded-lg font-bold text-lg hover:bg-[#0046B3] transition-colors"
              >
                <span>Apply To Become An Agent</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Column - Partner Network Statistics Card */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            {/* Top Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-[#1FA971] rounded-lg flex items-center justify-center">
                <HandshakeIcon className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Heading */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Join Our Partner Network
              </h3>
              <p className="text-gray-600">
                Become part of India&apos;s fastest growing coworking community
              </p>
            </div>

            {/* Statistics */}
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Commission Rate</span>
                <span className="text-xl font-bold text-[#1FA971]">Up to 15%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Monthly Potential</span>
                <span className="text-xl font-bold text-[#1FA971]">₹50K+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Agents</span>
                <span className="text-xl font-bold text-[#1FA971]">200+</span>
              </div>
            </div>

            {/* Average Earnings */}
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <p className="text-sm text-gray-600 mb-1">Average first-year earnings</p>
              <p className="text-3xl font-bold text-[#1FA971]">₹3.5L+</p>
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

export default PartnerWithLaunchwise