'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import HeroSection from '@/components/locations/HeroSection'
import Banner from '@/components/locations/Banner'
import Testimonials2 from '@/components/home/Testimonials2'
import Amenty from '@/components/home/Amenty'

// Image imports - organized by location
import one from "../../../../public/assets/images/locations/one.webp"
import two from "../../../../public/assets/images/locations/two.webp"
import three from "../../../../public/assets/images/locations/three.webp"
import four from "../../../../public/assets/images/locations/four.webp"
import five from "../../../../public/assets/images/locations/five.webp"
import six from "../../../../public/assets/images/locations/six.webp"
import seven from "../../../../public/assets/images/locations/seven.webp"
import eight from "../../../../public/assets/images/locations/eight.webp"
import nine from "../../../../public/assets/images/locations/nine.webp"
import ten from "../../../../public/assets/images/locations/ten.webp"
import eleven from "../../../../public/assets/images/locations/eleven.webp"
import twelve from "../../../../public/assets/images/locations/twelve.webp"
import thirteen from "../../../../public/assets/images/locations/thirteen.webp"
import fourteen from "../../../../public/assets/images/locations/fourteen.webp"
import fifteen from "../../../../public/assets/images/locations/fifteen.webp"
import sixteen from "../../../../public/assets/images/locations/sixteen.webp"
import seventeen from "../../../../public/assets/images/locations/seventeen.webp"
import eighteen from "../../../../public/assets/images/locations/eighteen.webp"
import nineteen from "../../../../public/assets/images/locations/nineteen.webp"
import twenty from "../../../../public/assets/images/locations/twenty.webp"
import CommunitySection from '@/components/home/CommunitySection'

// Common data that doesn't change
const commonData = {
  contact: {
    phone: '+91 8040184617',
    email: 'Sales@Launchwise.in'
  },
  hours: {
    weekdays: '24/7 monitoring',
    weekends: 'CCTV surveillance & Dedicated phone support',
    reception: '9:00 AM - 6:00 PM (Mon-Fri)'
  },
  amenities: ['High-speed Wi-Fi', 'Meeting Rooms', 'Reception Services', 'Parking', '24/7 Access']
}

const LocationPage = () => {
  const params = useParams()
  const locationId = params.id as string

  // Optimized location data mapping
  const locationData = {
    'udyog-vihar-business-center': {
      name: 'Udyog Vihar Business Center',
      address: 'Udyog Vihar, Phase 1, Gurugram, Haryana 122001',
      description: 'Strategically located in Udyog Vihar, this workspace combines convenience with a professional environment. Ideal for businesses seeking a thriving corporate neighbourhood.',
      images: [one, two, three, four],
      commute: {
        metro: '5 min walk to Udyog Vihar Metro',
        parking: 'Free parking available'
      },
      ...commonData
    },
    'sector-32-workspace': {
      name: 'Sector 32 Workspace',
      address: 'Sector 32, Gurugram, Haryana 122001',
      description: 'Contemporary workspace in Sector 32, Gurugram, built for productivity and teamwork, with modern amenities and easy access to transport and commercial hubs.',
      images: [five, six, seven, eight],
      commute: {
        metro: '10 min walk to Sector 32 Metro',
        parking: 'Free parking available'
      },
      ...commonData
    },
    'sector-44-corporate-hub': {
      name: 'Sector 44 Corporate Hub',
      address: 'Sector 44, Gurugram, Haryana 122001',
      description: 'Nestled in Sector 44, Gurugram, the workspace blends modern amenities with seamless connectivity, steps away from offices, transport, and the Metro Station.',
      images: [nine, ten, eleven, twelve],
      commute: {
        metro: '8 min walk to Sector 44 Metro',
        parking: 'Free parking available'
      },
      ...commonData
    },
    'golf-course-extension': {
      name: 'Golf Course Extension',
      address: 'Golf Course Extension Road, Gurugram, Haryana 122001',
      description: 'Located on Golf Course Extension Road, our workspace offers a prime business address. Enjoy excellent connectivity to offices, transport, and commercial hubs in the city.',
      images: [thirteen, fourteen, fifteen, sixteen],
      commute: {
        metro: '12 min walk to Golf Course Metro',
        parking: 'Free parking available'
      },
      ...commonData
    },
    'mg-road-corporate-center': {
      name: 'MG Road Corporate Center',
      address: 'MG Road, Gurugram, Haryana 122001',
      description: 'Our workspace is near the MG Road Metro Station, featuring a modern, productive setting and seamless connectivity to offices, shopping hubs, and Gurugram\'s commercial districts.',
      images: [seventeen, eighteen, nineteen, twenty],
      commute: {
        metro: '7 min walk to MG Road Metro',
        parking: 'Free parking available'
      },
      ...commonData
    }
  }

  const location = locationData[locationId as keyof typeof locationData]

  if (!location) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Location Not Found</h1>
          <p className="text-gray-600">The requested location could not be found.</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <HeroSection location={location} />
      <Amenty />
      <Banner />
      {/* <VirtualOfficeLocations /> */}
      {/* <PerfectLocation location={location} /> */}
      <Testimonials2 />
      <CommunitySection />
    </div>
  )
}

export default LocationPage 