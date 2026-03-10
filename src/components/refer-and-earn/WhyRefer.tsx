"use client"

import React from 'react'
import { MapPin, Clock, TrendingUp, Star } from 'lucide-react'
import Image from 'next/image'
import Team from "../../../public/assets/images/refer-and-earn/Team.svg"

const WhyRefer = () => {
  const benefits = [
    {
      icon: MapPin,
      title: "Wide Network of Locations",
      description: "Premium spaces across multiple cities and business districts"
    },
    {
      icon: Clock,
      title: "Transparent Process",
      description: "Clear communication and updates throughout the referral journey"
    },
    {
      icon: TrendingUp,
      title: "Higher Success Rate",
      description: "Proven track record of converting referrals into happy members"
    },
    {
      icon: Star,
      title: "Attractive Rewards",
      description: "Competitive compensation for every successful referral"
    }
  ]

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Section - Image */}
          <div className="relative">
            <Image
              src={Team}
              alt="Team celebrating success"
              width={600}
              height={400}
              className="w-full h-auto object-cover rounded-xl"
            />
            
            {/* Success Rate Overlay */}
            <div className="absolute bottom-4 right-4 bg-white rounded-lg p-4 shadow-lg">
              <div className="text-3xl font-bold text-[#1FA971]">95%</div>
              <div className="text-sm text-gray-800 font-medium">Success Rate</div>
            </div>
          </div>

          {/* Right Section - Content */}
          <div className="h-full flex flex-col justify-center">
            <div className="mb-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Why Refer Launchwise?
              </h2>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-10 h-10 bg-[#1FA971] rounded-lg flex items-center justify-center">
                    <benefit.icon className="w-5 h-5 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h3 className="text-base font-bold text-gray-800 mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhyRefer