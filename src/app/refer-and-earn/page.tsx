import React from 'react'
import dynamic from 'next/dynamic'

// Dynamic imports with proper Next.js configuration
const ReferWhat = dynamic(() => import('@/components/refer-and-earn/ReferWhat'), {
  loading: () => <SectionLoader />,
  ssr: true
})

const HowItWorks = dynamic(() => import('@/components/refer-and-earn/HowItWorks'), {
  loading: () => <SectionLoader />,
  ssr: true
})

const ReferEarn = dynamic(() => import('@/components/refer-and-earn/ReferEarn'), {
  loading: () => <SectionLoader />,
  ssr: true
})

const ReferalJourney = dynamic(() => import('@/components/refer-and-earn/ReferalJourney'), {
  loading: () => <SectionLoader />,
  ssr: true
})

const PartnerWithLaunchwise = dynamic(() => import('@/components/refer-and-earn/PartnerWithLaunchWise'), {
  loading: () => <SectionLoader />,
  ssr: true
})

// Loading component for dynamic imports
const SectionLoader = () => (
  <div className="min-h-[400px] flex items-center justify-center">
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-96 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-80"></div>
    </div>
  </div>
)

const ReferAndEarn = () => {
  return (
    <main>
      <ReferWhat />
      <HowItWorks />
      <ReferEarn />
      <PartnerWithLaunchwise />
      <ReferalJourney />
    </main>
  )
}

export default ReferAndEarn