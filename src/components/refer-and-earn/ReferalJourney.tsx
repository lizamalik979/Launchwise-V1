"use client"

import React, { useRef } from 'react'
import { Gift, User, Building, TrendingUp, Award } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

const ReferalJourney = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const successStories = [
    {
      name: "Priya Sharma",
      role: "Marketing Director",
      referrals: "8 successful referrals",
      earnings: "₹25,000",
      quote: "I've earned over ₹25,000 just by referring my network to Launchwise. The process is incredibly smooth and the rewards are always on time!",
      icon: User
    },
    {
      name: "Rajesh Kumar",
      role: "HR Director",
      referrals: "12 successful referrals",
      earnings: "₹45,000",
      quote: "Launchwise's referral program has been a game-changer for my business. The support team is amazing and the rewards are fantastic!",
      icon: Building
    },
    {
      name: "Arjun Singh",
      role: "Startup Founder",
      referrals: "6 successful referrals",
      earnings: "₹18,000",
      quote: "As a startup founder, every extra income helps. Launchwise's referral program is simple and highly rewarding!",
      icon: TrendingUp
    },
    {
      name: "Meera Patel",
      role: "Sales Manager",
      referrals: "15 successful referrals",
      earnings: "₹60,000",
      quote: "The best referral program I've ever been part of. Clear communication and timely payments every time!",
      icon: Award
    },
    {
      name: "Anita Desai",
      role: "HR Director",
      referrals: "10 successful referrals",
      earnings: "₹35,000",
      quote: "Launchwise makes the referral process so easy. I've built great relationships while earning rewards!",
      icon: User
    },
    {
      name: "Vikram Malhotra",
      role: "Tech Lead",
      referrals: "9 successful referrals",
      earnings: "₹32,000",
      quote: "Perfect for tech professionals like me. The referral program is straightforward and highly profitable!",
      icon: Building
    }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Submit the form directly to Zoho
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left Section - Success Stories */}
          <div className="lg:sticky lg:top-8 self-start">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
              Meet Our Success Stories
            </h2>

            {/* Swiper for Success Stories */}
            <div className="relative">
              <Swiper
                modules={[Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                pagination={{
                  clickable: true,
                }}
                className="success-stories-swiper pb-16"
              >
                {successStories.map((story, index) => (
                  <SwiperSlide key={index}>
                    <div className="bg-white border border-gray-200 rounded-xl p-6 h-50">
                      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-[#1FA971] rounded-full flex items-center justify-center">
                            <story.icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-800">{story.name}</h3>
                            <p className="text-sm text-gray-600">{story.role} • {story.referrals}</p>
                          </div>
                        </div>
                        <div className="text-[#1FA971] font-bold lg:mt-auto">
                          Earned: {story.earnings}
                        </div>
                      </div>

                      {/* <div className="flex items-center gap-1 mb-3">
                         {[...Array(5)].map((_, i) => (
                           <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                         ))}
                       </div> */}

                      <p className="text-gray-600 text-sm mb-3 italic flex-grow">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Right Section - Referral Form */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-[#1FA971] mb-2">
                Start Your Referral Journey
              </h3>
              <p className="text-gray-600">
                Tell us about your referral and we&apos;ll take it from there
              </p>
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              method="POST"
              action="https://forms.zohopublic.in/safeledgerprivatelimited/form/AvalenAds2025/formperma/n9hmlJGhOskIcy6Q3vT0rFQkgE_5lNfNBFIphaQUIQA/htmlRecords/submit"
              acceptCharset="UTF-8"
              className="space-y-3"
            >
              {/* Row 1: Lead Name */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Lead Name *
                </label>
                <input
                  type="text"
                  name="SingleLine"
                  placeholder="*Lead Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                  required
                />
              </div>

              {/* Row 2: Email */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="Email"
                  placeholder="Email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                />
              </div>

              {/* Row 3: Phone Number */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="text"
                  name="PhoneNumber_countrycode"
                  placeholder="*Phone Number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                  required
                />
              </div>

              {/* Row 2: Requirement, City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Requirement *
                  </label>
                  <select
                    name="Dropdown"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                    required
                  >
                    <option value="">-Select-</option>
                    <option value="Team Plan">Team Plan</option>
                    <option value="Coworking Space">Coworking Space</option>
                    <option value="Managed Office">Managed Office</option>
                    <option value="Commercial Leasing">Commercial Leasing</option>
                    <option value="Virtual Office">Virtual Office</option>
                    <option value="Meeting Room">Meeting Room</option>
                    <option value="Event Space">Event Space</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <select
                    name="Dropdown1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                    required
                  >
                    <option value="">-Select-</option>
                    <option value="Gurugram">Gurugram</option>
                    {/* <option value="Noida">Noida</option> */}
                  </select>
                </div>
              </div>

              {/* Row 3: Company Name, Designation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="SingleLine1"
                    placeholder="*Company Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Designation *
                  </label>
                  <input
                    type="text"
                    name="SingleLine3"
                    placeholder="*Designation"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#1FA971] text-white py-3 rounded-lg font-semibold hover:bg-[#0046B3] transition-colors text-sm"
              >
                <Gift className="w-4 h-4" />
                <span>Proceed to submit your details</span>
              </button>

              <p className="text-xs text-gray-500 text-center">
                By submitting, you agree to our terms and privacy policy. We&apos;ll contact you within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .success-stories-swiper .swiper-pagination-bullet {
          background: #D1D5DB;
          opacity: 1;
        }
        .success-stories-swiper .swiper-pagination-bullet-active {
          background: #1FA971;
        }
      `}</style>
    </div>
  )
}

export default ReferalJourney