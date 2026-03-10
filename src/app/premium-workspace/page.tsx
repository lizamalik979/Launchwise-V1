import dynamic from "next/dynamic";
import { Suspense } from 'react';
import { Metadata } from 'next';
import HeroSection from "@/components/home/HeroSection";
import DelayedLoad from "@/components/common/DelayedLoad";

const BuildingGallery = dynamic(() => import("@/components/home/BuildingGallery"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});
const M3M = dynamic(() => import("@/components/home/M3M"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const Amenty = dynamic(() => import("@/components/home/Amenty"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const PrimeLocation = dynamic(() => import("@/components/home/PrimeLocation"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const WhyChoose = dynamic(() => import("@/components/home/WhyChoose"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});


const Testimonials3 = dynamic(() => import("@/components/home/Testimonials3"), {
    loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
  });

  export const metadata: Metadata = {
    title: "Managed Office Spaces for Rent in India",
    description: "Discover premium coworking & fully managed office spaces with Launchwise. Flexible, affordable & ideal for startups, teams & individuals across India. Book your space now!",
    keywords: "coworking spaces, managed office spaces, office rental, India, startups, flexible workspace, Launchwise",
  };
  
  // Delayed loading component
  const DelayedComponents = () => {
    return (
      <DelayedLoad delay={300}>
        <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
          <M3M />
          <Amenty />
          <Testimonials3 />
          <BuildingGallery />
          <WhyChoose />
          <PrimeLocation />
          {/* <Testimonials /> */}
        </Suspense>
      </DelayedLoad>
    );
  };
  
  export default function Home() {
    return (
      <>
        <HeroSection />
        <DelayedComponents />
      </>
    );
  }
  