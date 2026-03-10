import React from 'react'
import Image from 'next/image'
import referImage from "../../../public/assets/images/refer-and-earn/refer.svg"

const ReferAndEarn = () => {
  const benefits = [
    "Wide Network of Locations",
    "Transparent\nProcess", 
    "Higher Success\nRate",
    "Attractive\nRewards"
  ]

  const benefitsMobile = [
    "Wide Network of Locations",
    "Transparent Process", 
    "Higher Success Rate",
    "Attractive Rewards"
  ]

  return (
    <div className="bg-white py-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#290A0A] mb-4">
            Why Refer Launchwise
          </h2>
        </div>

        {/* Main Content */}
        <div className="relative">
          {/* Background Image */}
          <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden">
            <Image
              src={referImage}
              alt="Professional team at Launchwise"
              fill
              className="object-cover"
            />
            
            {/* Dark Blue Gradient Overlay */}
            <div className="absolute inset-0 "></div>
            
            {/* Benefits Cards Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="relative">
                    {/* Vertical Divider - Hidden on mobile and small screens, visible on desktop */}
                    {index > 0 && (
                      <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[2px] bg-white/30"></div>
                    )}
                    
                    {/* Benefit Text */}
                    <div className="text-left px-2 md:pl-[30%]">
                      {/* Mobile - Single line, smaller text */}
                      <p className="md:hidden text-white text-sm font-medium leading-tight text-center">
                        {benefitsMobile[index]}
                      </p>
                      {/* Desktop - Two lines, larger text */}
                      <p className="hidden md:block text-white text-xl font-medium leading-tight whitespace-pre-line">
                        {benefit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReferAndEarn