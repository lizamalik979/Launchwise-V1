"use client";
import React, { useState } from "react";
import { Check } from "lucide-react";
import PopupForm from "./PopupForm";

type Plan = {
  name: string;
  price: string;
  originalPrice: string;
  subtitle: string;
  featuresLabel: string;
  features: string[];
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Basic",
    price: "₹1,999",
    originalPrice: "₹4,299",
    subtitle: "+ Govt. fees",
    featuresLabel: "Includes:",
    features: [
      "Company name approval in 2–4 days",
      "DSC + DIN for directors",
      "SPICe+ & PAN/TAN filing",
      "Incorporation Certificate",
      "PF, ESIC, INC-20A",
    ],
  },
  {
    name: "Plus",
    price: "₹6,999",
    originalPrice: "₹8,499",
    subtitle: "+ Govt. fees",
    featuresLabel: "Everything in Basic, plus:",
    features: [
      "Digital welcome kit",
      "MSME registration",
      "Startup India recognition",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "₹8,999",
    originalPrice: "₹13,999",
    subtitle: "+ Govt. fees",
    featuresLabel: "Everything in Plus, and:",
    features: [
      "DPIIT recognition",
      "Pitch deck creation",
      "Trademark registration",
    ],
  },
];

const PricingSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section className="bg-white py-16 md:py-20 px-4 md:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl pb-2 font-bold mb-4 bg-[linear-gradient(90deg,_#409070_30.2%,_#045C38_52.68%)] bg-clip-text text-transparent">
            Plans that 
            grow with you
          </h2>
          <p className="text-base md:text-lg text-[#555555] max-w-2xl mx-auto">
            No hidden fees. No long-term lock-ins. Cancel anytime. A Virtual
            Office Cost Package that Suits You.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const isPopular = plan.popular;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Top Section */}
                <div
                  className={`px-7 py-7 ${
                    isPopular ? "bg-[#0D4A2B] text-white" : "bg-white"
                  }`}
                >
                  {/* Plan Name + Badge */}
                  <div className="flex items-center gap-2 mb-5">
                    <h3
                      className={`text-2xl font-bold ${
                        isPopular ? "text-white" : "text-[#1A1A1A]"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {isPopular && (
                      <span className="bg-white text-[#0D4A2B] text-[10px] font-semibold px-2.5 py-1 rounded-full">
                        Most Popular
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-1">
                    <span
                      className={`text-3xl md:text-4xl font-bold ${
                        isPopular ? "text-white" : "text-[#1A1A1A]"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-base line-through ${
                        isPopular ? "text-white/60" : "text-gray-400"
                      }`}
                    >
                      {plan.originalPrice}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-6 ${
                      isPopular ? "text-white/80" : "text-[#555555]"
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  {/* CTA */}
                  <button
                    onClick={() => setIsPopupOpen(true)}
                    className={`w-full font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer ${
                      isPopular
                        ? "bg-[#3FA573] hover:bg-[#34925f] text-white"
                        : "bg-white border border-gray-200 text-[#2D7A4F] hover:bg-[#F4FAF6]"
                    }`}
                  >
                    Choose Plan
                  </button>
                </div>

                {/* Bottom Section — Features */}
                <div className="px-7 py-6 border-t border-gray-100 bg-white flex-1">
                  <p className="text-sm font-semibold text-[#1A1A1A] mb-4">
                    {plan.featuresLabel}
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#3FA573] flex-shrink-0 mt-0.5"
                          strokeWidth={3}
                        />
                        <span className="text-sm text-[#1A1A1A]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </section>
  );
};

export default PricingSection;
