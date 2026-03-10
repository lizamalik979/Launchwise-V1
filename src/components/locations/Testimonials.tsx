"use client"

import React from 'react'
import Image from "next/image";
import { Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import quote from "../../../public/assets/images/homepage/quote.svg"

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

const Testimonials = () => {
    const testimonials = [
        {
            text: "Launchwise's coworking office space made our transition from remote work seamless. The energy here keeps our team motivated, and the amenities make it feel effortless to get things done.",
            name: "Aman Mehra",
            initials: "AM",
            title: "Marketing Lead",
            company: "BrightPixel Media"
        },
        {
            text: "From the first day, Launchwise felt like home. The managed office space gave us the professionalism we needed, and the community gave us the friendships we didn't expect.",
            name: "Shreya Kapoor",
            initials: "SK",
            title: "Operations Manager",
            company: "UrbanLeaf Organics"
        },
        {
            text: "We were looking for a startup coworking space that matched our growth pace, and Launchwise delivered. The location is perfect, the facilities are top-notch, and the vibe is unmatched.",
            name: "Varun Khanna",
            initials: "VK",
            title: "Co-Founder",
            company: "FitLab Technologies"
        },
        {
            text: "What impressed us most was how easy it was to book coworking space at Launchwise. Everything was ready from day one, and the staff went out of their way to make our team comfortable.",
            name: "Priya Singh",
            initials: "PS",
            title: "Creative Director",
            company: "Indigo Hive Studios"
        },
        {
            text: "Launchwise's network of professionals helped us land two major clients within the first month. It's more than just a coworking space in India—it's a launchpad for success.",
            name: "Arjun Kumar",
            initials: "AK",
            title: "CEO",
            company: "DataSphere Analytics"
        },
        {
            text: "Launchwise transformed the way we work. The fully managed office space let us focus on our goals while the vibrant community kept us inspired every single day.",
            name: "Neelam Shah",
            initials: "NS",
            title: "Founder",
            company: "GreenBloom Ventures"
        }
    ];

    return (
        <div className="bg-gray-50 py-16 px-4 md:px-8 lg:px-20">
            <div className="max-w-6xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        <span className="text-gray-800">Hear From Our</span>{" "}
                        <span className="text-blue-600">Members</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Join Satisfied Members & Get The Best Space
                    </p>
                </div>

                {/* Testimonials - Swiper on Mobile, Grid on Desktop */}
                <div className="mb-12">
                    {/* Mobile Swiper */}
                    <div className="md:hidden">
                        <Swiper
                            modules={[Pagination]}
                            spaceBetween={24}
                            slidesPerView={1}
                            pagination={{
                                clickable: true,
                                type: 'bullets',
                            }}
                            loop={true}
                            className="testimonials-swiper"
                        >
                            {testimonials.map((testimonial, index) => (
                                <SwiperSlide key={index} className="p-2">
                                    <div className="bg-white rounded-xl p-6 relative">
                                        {/* Quote Icon */}
                                        <div className="absolute -top-3 -right-3">
                                            <Image
                                                src={quote}
                                                alt="Quote"
                                                width={40}
                                                height={40}
                                                className="w-10 h-10"
                                            />
                                        </div>

                                        {/* Star Rating */}
                                        <div className="flex gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                            ))}
                                        </div>

                                        {/* Testimonial Text */}
                                        <p className="text-gray-800 text-sm mb-4 leading-relaxed">
                                            &ldquo;{testimonial.text}&rdquo;
                                        </p>

                                        {/* Divider */}
                                        <div className="border-t border-gray-200 mb-4"></div>

                                        {/* Reviewer Info */}
                                        <div className="flex items-center gap-3">
                                            <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center">
                                                <span className="text-white font-semibold text-sm">{testimonial.initials}</span>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-800 text-sm">{testimonial.name}</h4>
                                                <p className="text-gray-600 text-xs">
                                                    {testimonial.title} • {testimonial.company}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    {/* Desktop Grid */}
                    <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-lg p-6 relative">
                                {/* Quote Icon */}
                                <div className="absolute -top-3 -right-3">
                                    <Image
                                        src={quote}
                                        alt="Quote"
                                        width={40}
                                        height={40}
                                        className="w-10 h-10"
                                    />
                                </div>

                                {/* Star Rating */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                {/* Testimonial Text */}
                                <p className="text-gray-800 text-sm mb-4 leading-relaxed">
                                    &ldquo;{testimonial.text}&rdquo;
                                </p>

                                {/* Divider */}
                                <div className="border-t border-gray-200 mb-4"></div>

                                {/* Reviewer Info */}
                                <div className="flex items-center gap-3">
                                    <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center">
                                        <span className="text-white font-semibold text-sm">{testimonial.initials}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 text-sm">{testimonial.name}</h4>
                                        <p className="text-gray-600 text-xs">
                                            {testimonial.title} • {testimonial.company}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Summary Statistics */}
                <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
                    <div>
                        <h3 className="text-2xl md:text-4xl font-bold text-gray-800 mb-1 md:mb-2">500+</h3>
                        <p className="text-gray-600 text-sm md:text-lg">Happy Members</p>
                    </div>
                    <div>
                        <h3 className="text-2xl md:text-4xl font-bold text-gray-800 mb-1 md:mb-2">4.9/5</h3>
                        <p className="text-gray-600 text-sm md:text-lg">Average Rating</p>
                    </div>
                    <div>
                        <h3 className="text-2xl md:text-4xl font-bold text-gray-800 mb-1 md:mb-2">100%</h3>
                        <p className="text-gray-600 text-sm md:text-lg">Satisfaction Rate</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Testimonials 