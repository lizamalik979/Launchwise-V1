"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import heroBg from "../../../public/assets/images/homepage/hero2.webp";
import PopupForm from "./PopupForm";

const features = [
  {
    number: "01",
    title: "Virtual Business Address",
    description:
      "Get a prestigious business address in any of India's top commercial districts — no lease, no lock-in.",
  },
  {
    number: "02",
    title: "GST Registration",
    description:
      "Hassle-free GST registration with fully compliant documents: NOC, rent agreement, and address proof included.",
  },
  {
    number: "03",
    title: "Company Incorporation",
    description:
      "Register your Pvt Ltd, LLP, or OPC with MCA-compliant documentation and a verified registered office.",
  },
  {
    number: "04",
    title: "Mail & Courier Handling",
    description:
      "Never miss a letter. We receive, sort, scan, and forward your business mail to anywhere you need it.",
  },
  {
    number: "05",
    title: "Meeting Rooms On-Demand",
    description:
      "Book professional meeting rooms by the hour across 30+ cities for client pitches and team huddles.",
  },
  {
    number: "06",
    title: "Professional Call Handling",
    description:
      "A dedicated receptionist answers calls in your company name and routes them to you seamlessly.",
  },
];

const FeaturesSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section className="bg-white py-16 md:py-20 px-4 md:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold  mb-4 bg-[linear-gradient(90deg,_#409070_30.2%,_#045C38_52.68%)] bg-clip-text text-transparent">
            Everything Your Business Needs to{" "}
            Launch &amp; Scale
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#F4FAF6] text-[#2D7A4F] font-bold flex items-center justify-center text-base">
                  {feature.number}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="relative rounded-3xl overflow-hidden min-h-[260px] md:min-h-[280px]">
          <Image
            src={heroBg}
            alt="Modern workspace"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          <div className="relative z-10 flex flex-col justify-center h-full p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 max-w-2xl">
              Ready to Launch Your Business the{" "}
              <span className="text-[#4CAF7D]">Wise Way?</span>
            </h3>
            <p className="text-white/85 text-sm md:text-base mb-6 max-w-xl">
              Join 10,000+ businesses that trust Launchwise for their virtual
              office needs across India.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setIsPopupOpen(true)}
                className="inline-flex items-center gap-2 bg-[#1FA971] hover:bg-[#1E5C3A] text-white font-semibold py-3 px-6 rounded-full transition-colors cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsPopupOpen(true)}
                className="inline-flex items-center gap-2 bg-transparent border border-white hover:bg-white hover:text-[#2D7A4F] text-white font-semibold py-3 px-6 rounded-full transition-colors cursor-pointer"
              >
                Talk to an Expert
              </button>
            </div>
          </div>
        </div>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </section>
  );
};

export default FeaturesSection;
