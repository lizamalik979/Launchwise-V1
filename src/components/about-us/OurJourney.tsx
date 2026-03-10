import React from 'react'
import Image from 'next/image'
import ourTeam from '../../../public/assets/images/about-us/iamge1.svg'
import image2 from '../../../public/assets/images/about-us/image2.svg'
import image3 from '../../../public/assets/images/about-us/phoneImage.svg'

const OurJourney = () => {
  return (
    <div className="py-10 md:py-24 px-4 md:px-8 lg:px-20 mt-[300px] md:mt-0">
      <div className="max-w-7xl mx-auto">
        <div >
          {/* Main Image Container */}
          <div className="relative">
            {/* Mobile Image */}
            <Image
              src={image3}
              alt="Our Team - Five people collaborating around a table"
              className="w-full h-[200px] md:h-[520px] max-h-[400px] object-cover rounded-2xl md:hidden"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            />
            {/* Desktop Image */}
            <Image
              src={ourTeam}
              alt="Our Team - Five people collaborating around a table"
              className="w-full h-[200px] md:h-[520px] max-h-[400px] object-cover rounded-2xl hidden md:block"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            />
            
            {/* Second Image - Only for desktop */}
            <div className="absolute bottom-0 left-[5%] translate-y-[70%] max-w-[300px] w-[170px] md:w-[300px] z-10 hidden md:block">
              <div className="sticky top-34">
                <Image
                  src={image2}
                  alt="Our Vision & Mission card"
                  className="w-full h-auto object-cover rounded-t-3xl"
                  sizes="(max-width: 768px) 150px, (max-width: 1200px) 300px, 300px"
                />
              </div>
            </div>
          </div>

          {/* Content Section - All text on right side */}
          <div className="flex justify-end pt-8">
            <div className="w-[100%] md:w-[50%] lg:w-[60%] space-y-6">
              <div>
                <p className="text-gray-600 text-[14px] font-poppins leading-relaxed">
                  Welcome to Launchwise — where your business presence begins.

                </p>
              </div>
              
              <div>
                <p className="text-gray-600 text-[14px] font-poppins leading-relaxed">
                 At Launchwise, we started with a simple idea — businesses shouldn’t need expensive office spaces to build a credible presence. We saw how startups, freelancers, and growing companies needed professional addresses and reliable support without the burden of long-term leases.

                </p>
              </div>

              <div>
                <p className="text-gray-600 text-[14px] font-poppins leading-relaxed">
                  That’s why we set out to create virtual office solutions that make it easier for businesses to register, operate, and grow from anywhere. By combining premium business locations with seamless support services, we help companies build trust and stay compliant while focusing on what matters most: their growth.

                </p>
              </div>
              <div>
                <p className="text-gray-600 text-[14px] font-poppins leading-relaxed">
                  At Launchwise, we’re proud to support a new generation of businesses that believe flexibility and professionalism can go hand in hand.

                </p>
              </div>

              <div className="text-gray-500 text-lg">
                <p>Welcome to Launchwise,</p>
                <p>where work meets inspiration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OurJourney