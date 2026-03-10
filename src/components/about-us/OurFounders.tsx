import React from 'react'
import { Users } from 'lucide-react'
import Image from 'next/image'
import founder1 from '../../../public/assets/images/about-us/joel_sir.svg.svg'
import founder2 from '../../../public/assets/images/about-us/sidtharth_sir.png'
import founder3 from '../../../public/assets/images/about-us/srihari_sir.png'

interface OurFoundersProps {
  ref?: React.RefObject<HTMLDivElement>;
}

const OurFounders = React.forwardRef<HTMLDivElement, OurFoundersProps>((props, ref) => {
  const founders = [
    {
      name: "Joel Dsouza",
      role: "Founder & CEO",
      description: "Turning Ideas into Executable Strategies and Converting Innovation into Reality.",
      image: founder1
    },
    {
      name: "Srihari Dhondalay",
      role: "Co-Founder",
      description: "Bringing Sharp Market Insight with a People-First Approach to the Table.",
      image: founder3
    },
    {
      name: "Sidharth Ravichandran",
      role: "Community Manager",
      description: "Crafting Forward-Thinking Solutions to Keep Ahead of the Curve.",
      image: founder2
    }
  ];

  return (
    <div ref={ref} className="bg-gray-50 py-16 px-4 md:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-[#1FA971] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Users className="w-4 h-4" />
            <span>Meet Our Team</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Meet the Minds Driving Launchwise&apos;s Vision
          </h2>

          {/* Subtitle */}
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            The Masterminds behind bringing efficiently designed premium office spaces to you.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {founders.map((founder, index) => (
            <div key={index} className="text-center">
              {/* Profile Image */}
              <div className="flex justify-center mb-6">
                <div className="relative w-60 h-60 rounded-xl overflow-hidden">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>

              {/* Member Info */}
              <div>
                {/* Name */}
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {founder.name}
                </h3>

                {/* Role */}
                <p className="text-[#1FA971] font-semibold mb-3">
                  {founder.role}
                </p>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed max-w-48 mx-auto">
                  {founder.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
});

OurFounders.displayName = 'OurFounders';

export default OurFounders