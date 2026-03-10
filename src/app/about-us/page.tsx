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

import ThoughtfulWorkspaces from '@/components/about-us/ThoughtfulWorkspaces'
// import OurFounders from '@/components/about-us/OurFounders'

const Faq = dynamic(() => import("@/components/about-us/Faq"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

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