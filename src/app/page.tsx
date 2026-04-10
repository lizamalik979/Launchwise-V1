import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { Metadata } from 'next';
import HeroSection from "@/components/home/HeroHomeSection";
import DelayedLoad from "@/components/common/DelayedLoad";

const CitiesSection = dynamic(() => import("@/components/home/VirtualOfficeLocations"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const Amenities = dynamic(() => import("@/components/home/Amenty"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const FeaturesSection = dynamic(() => import("@/components/home/CommunitySection"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const PricingSection = dynamic(() => import("@/components/home/HomeToPremium"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

const FaqSection = dynamic(() => import("@/components/home/PerfectLocation"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />
});

// Metadata for SEO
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
        <CitiesSection />
        <Amenities />
        <FeaturesSection />
        <PricingSection />
        <FaqSection />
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
