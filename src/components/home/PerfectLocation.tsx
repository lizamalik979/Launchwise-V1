"use client";
import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What exactly is a virtual office?",
    answer:
      "A virtual office gives your business a professional registered address, mail handling, and compliance documents — without renting physical space. It's fully legal and widely used for GST registration, company incorporation, and establishing a presence in new cities.",
  },
  {
    question: "Is a virtual office legally valid for GST & company registration?",
    answer:
      "Yes, 100%. Our virtual offices come with NOC, rent agreement, and address proof documents that are accepted by GST authorities and the Ministry of Corporate Affairs (MCA) for all types of registrations.",
  },
  {
    question: "How fast can I get my virtual office set up?",
    answer:
      "Most virtual offices are activated within 24–72 hours. Our fully digital KYC process means no physical visits are needed. You'll receive all documents via your LaunchWise dashboard.",
  },
  {
    question: "Can I use one virtual office address for multiple GST registrations?",
    answer:
      "Each GST registration requires a unique address. However, we offer multi-address packages at discounted rates so you can expand into multiple states cost-effectively.",
  },
  {
    question: "What happens to my mail and couriers?",
    answer:
      "All mail and couriers received at your virtual office address are logged, scanned, and forwarded to you. You can manage preferences and track deliveries from your LaunchWise dashboard.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-white py-16 md:py-20 px-4 md:px-8 lg:px-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-[linear-gradient(90deg,_#409070_30.2%,_#045C38_52.68%)] bg-clip-text text-transparent mb-4">
              Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg text-[#555555]">
            Everything you need to know about our virtual office solutions
          </p>
        </div>

        {/* FAQ List */}
        <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base md:text-lg font-semibold text-[#1A1A1A] pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-[#2D7A4F] text-white"
                        : "bg-[#F4FAF6] text-[#2D7A4F]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="mt-4 pr-12">
                    <p className="text-sm md:text-base text-[#555555] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
