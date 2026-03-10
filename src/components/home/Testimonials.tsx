"use client"

import React, { useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'

const NavigationButtons = ({ className = "" }) => (
    <div className={`flex gap-2 justify-center ${className}`}>
        <button className="swiper-button-prev-custom w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
        
        <button className="swiper-button-next-custom w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </button>
    </div>
);

const Testimonials = () => {
    const testimonials = [
        {
            text: "Launchwise made setting up our office effortless. The team not only helped us find the perfect workspace at IFC M3M but also managed every detail—right from design to day-to-day facilities. The location is prime, and our clients are always impressed.",
            name: "Rohit Malhotra",
            role: "Founder",
            company: "FinEdge Solutions",
            date: "21 Jul 2024",
            initials: "RM"
        },
        {
            text: "Perfect blend of luxury and functionality. Working at IFC M3M through Launchwise has elevated our brand image. The amenities are world-class, and the vibrant neighborhood ensures our team loves coming to work every day.",
            name: "Ananya Mehta",
            role: "Director",
            company: "Nexora Technologies",
            date: "15 Aug 2024",
            initials: "AM"
        },
        {
            text: "Best decision for our growing startup. We needed a scalable workspace solution, and Launchwise provided exactly that. The flexible plans, modern infrastructure, and seamless management have made a huge difference for our operations.",
            name: "Kabir Singh",
            role: "Co-Founder",
            company: "GrowthSpark Digital",
            date: "10 Sep 2024",
            initials: "KS"
        },
        {
            text: "Location that speaks for itself. Being at IFC M3M gives us a prestigious address, easy connectivity for our clients, and an environment that truly matches our business vision. Thanks to Launchwise, the transition was smooth and professional.",
            name: "Priya Sharma",
            role: "CEO",
            company: "Vantage Advisory",
            date: "05 Oct 2024",
            initials: "PS"
        },
        {
            text: "The team took time to understand our vision and delivered a slick, professional site that not only looks amazing but also drives conversion rates.",
            name: "Rahul",
            role: "Co-founder",
            company: "Adobe",
            date: "21 Jul 2024",
            initials: "R"
        }
    ];

    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: 'ease-out',
            once: true
        });
    }, []);

    return (
        <div className="bg-[#FBFBFB] py-12 px-4 md:px-20">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex justify-between items-center mb-0 md:mb-8">
                    <h2 className="text-[#2F2F2F]  text-2xl md:text-4xl font-semibold" data-aos="fade-up">
                        What are they saying about us?
                    </h2>
                    
                    {/* Desktop Navigation Buttons */}
                    <NavigationButtons className="hidden md:flex" />
                </div>

                {/* Testimonials Swiper */}
                <div className="relative" data-aos="fade-up">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={24}
                        slidesPerView={1}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                        }}
                        navigation={{
                            nextEl: '.swiper-button-next-custom',
                            prevEl: '.swiper-button-prev-custom',
                        }}
                        loop={true}
                        className="testimonials-swiper !py-8 !px-4"
                    >
                        {testimonials.map((testimonial, index) => (
                            <SwiperSlide key={index}>
                                <div 
                                    className="testimonial-card rounded-2xl p-5 flex flex-col justify-between h-[260px] md:h-[260px] transition-all duration-300 cursor-pointer "
                                >
                                    {/* User Info */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center mr-2">
                                                <span className="text-white font-semibold text-sm">{testimonial.initials}</span>
                                            </div>
                                            <h4 className="font-medium text-base text-gray-900">{testimonial.name}</h4>
                                        </div>
                                        <p className="text-md text-[#5C6A76]">{testimonial.role}</p>
                                    </div>

                                    {/* Divider */}
                                    <div className="w-full h-[0.5px] bg-gray-200 mb-4"></div>

                                    {/* Review Text */}
                                    <p className="text-[#424242] text-sm mb-4 leading-relaxed line-clamp-4">
                                        {testimonial.text}
                                    </p>

                                    {/* Divider */}
                                    <div className="w-full h-[0.5px] bg-gray-200 mb-4"></div>

                                    {/* Company and Date */}
                                    <div className="flex items-center justify-between text-xs text-gray-500">
                                        <span className="font-bold text-base text-[#ADADAD]">{testimonial.company}</span>
                                        <span>{testimonial.date}</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Mobile Navigation Buttons */}
                    <NavigationButtons className="md:hidden mt-8" />

                    {/* Custom CSS for active card styling */}
                    <style jsx global>{`
                        .testimonials-swiper .swiper-wrapper {
                            align-items: stretch;
                        }
                        .testimonials-swiper .swiper-slide {
                            height: auto;
                            display: flex;
                        }
                        .testimonials-swiper .swiper-slide .testimonial-card {
                            background-color: white;
                            box-shadow: 0px 0px 15px 0px #0D377633;
                        }
                        @media (min-width: 768px) {
                            .testimonials-swiper .swiper-slide-active {
                                transform: scale(1.05);
                                z-index: 10;
                            }
                            .testimonials-swiper .swiper-slide-active .testimonial-card {
                                background-color: white !important;
                                box-shadow: 0px 0px 15px 0px #0D377633 !important;
                                opacity: 1 !important;
                            }
                        }
                    `}</style>
                </div>
            </div>
        </div>
    )
}

export default Testimonials 