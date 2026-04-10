"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Shield } from "lucide-react";
import heroBg from "../../../public/assets/images/homepage/hero.webp";

const HeroSection = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  return (
    <section className="relative min-h-[640px] md:min-h-[720px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBg}
          alt="Premium workspace background"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-8 lg:px-12 xl:px-20 py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-16 items-center">
          {/* Left Column */}
          <div className="text-white lg:col-span-7 min-w-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs md:text-sm font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-[#4CAF7D]" />
              Premium Virtual Office Network
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-6xl font-bold leading-tight mb-5">
              Your Business Address,
              <br />
              <span>Everywhere</span> in India
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-white/85 max-w-xl leading-relaxed mb-6">
             Premium virtual office addresses, GST registration, company incorporation, and compliance — set up in top cities without a lease.
            </p>

            {/* Trust signal */}
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Shield className="w-4 h-4 text-[#4CAF7D]" />
              <span>Trusted by 10,000+ businesses across India</span>
            </div>
          </div>

          {/* Right Column - Form Card */}
          <div className="w-full max-w-md lg:max-w-none lg:col-span-5 lg:ml-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-6 xl:p-8">
              <div className="mb-5">
                <h2 className="text-xl md:text-2xl font-bold text-[#1A1A1A] mb-1">
                  Find Your Space
                </h2>
                <p className="text-sm text-[#555555]">
                  Get started in less than 60 seconds
                </p>
              </div>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                method="POST"
                action="https://forms.zohopublic.in/safeledgerprivatelimited/form/CoworkingSpaceAds2025/formperma/HTuo3_lPytGzlwDTG9N_3JGk_PLmoHAeQ8sQCYmfpS4/htmlRecords/submit"
                acceptCharset="UTF-8"
                className="space-y-4"
              >
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="heroFullName"
                    className="block text-sm font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="SingleLine"
                    id="heroFullName"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D7A4F] focus:border-transparent transition text-sm"
                    required
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="heroMobile"
                    className="block text-sm font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 text-sm text-gray-700 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="PhoneNumber_countrycode"
                      id="heroMobile"
                      placeholder="9876543210"
                      className="flex-1 w-full px-4 py-3 border border-gray-200 rounded-r-xl focus:outline-none focus:ring-2 focus:ring-[#2D7A4F] focus:border-transparent transition text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="heroEmail"
                    className="block text-sm font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="Email"
                    id="heroEmail"
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D7A4F] focus:border-transparent transition text-sm"
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#1FA971] hover:bg-[#1E5C3A] text-white font-semibold py-3.5 px-6 rounded-full transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Search Space</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Consent Text */}
                <p className="text-xs text-gray-500 text-center leading-relaxed">
                  By clicking above, you consent to our team contacting you
                  about relevant workspace solutions. You can opt out anytime.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
