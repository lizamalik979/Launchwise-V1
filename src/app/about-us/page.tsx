'use client'
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import DelayedLoad from "@/components/common/DelayedLoad";

// Lazy load all components except the first one
const OurJourney = dynamic(() => import("@/components/about-us/OurJourney"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const WhatDrivesUs = dynamic(() => import("@/components/about-us/WhatDrivesUs"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});


// Import ThoughtfulWorkspaces normally since it's the hero section
import ThoughtfulWorkspaces from '@/components/about-us/ThoughtfulWorkspaces'

// Import OurFounders with ref support
// import OurFounders from '@/components/about-us/OurFounders'

const Faq = dynamic(() => import("@/components/about-us/Faq"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

// Delayed loading component
const DelayedComponents = () => {
  return (
    <DelayedLoad delay={300}>
      <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
        <OurJourney />
        <WhatDrivesUs />
        
      </Suspense>
    </DelayedLoad>
  );
};

const AboutUs = () => {

  return (
    <>
      <ThoughtfulWorkspaces/>
      <DelayedComponents />
      {/* <OurFounders ref={ourFoundersRef} /> */}
      <Faq />
    </>
  )
}

export default AboutUs