"use client"
import React, { useState, useRef, TouchEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import user1 from "../../../public/assets/images/testimonials/user1.jpg"
import user2 from "../../../public/assets/images/testimonials/user2.jpg"
import user4 from "../../../public/assets/images/testimonials/user4.jpg"
import user6 from "../../../public/assets/images/testimonials/user6.jpg"
import user10 from "../../../public/assets/images/testimonials/user10.jpg"
import Image from 'next/image'

const Testimonials3 = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      company: "Skyline Ventures",
      date: "18 January 2025",
      quote: "Launchwise made setting up our office effortless. The team not only helped us find the perfect workspace at IFC M3M but also managed every detail—right from design to day-to-day facilities. The location is prime, and our clients are always impressed.",
      author: "Ishaan Kapoor",
      title: "Managing Partner",
      initial: "P",
      image: user2
    },
    {
      company: "CodeCraft Labs",
      date: "12 February 2025",
      quote: "Perfect blend of luxury and functionality. Working at IFC M3M through Launchwise has elevated our brand image. The amenities are world-class, and the vibrant neighborhood ensures our team loves coming to work every day.",
      author: "Rajesh Kumar",
      title: "CEO",
      initial: "A",
      image: user4
    },
    {
      company: "UrbanNest Interiors",
      date: "15 August 2025",
      quote: "Best decision for our growing startup. We needed a scalable workspace solution, and Launchwise provided exactly that. The flexible plans, modern infrastructure, and seamless management have made a huge difference for our operations.",
      author: "Raghav Bansal",
      title: "Operations Lead",
      initial: "N",
      image: user1
    },
    {
      company: "QuantumEdge Analytics",
      date: "9 January 2025",
      quote: "Location that speaks for itself. Being at IFC M3M gives us a prestigious address, easy connectivity for our clients, and an environment that truly matches our business vision. Thanks to Launchwise, the transition was smooth and professional.",
      author: "Simran Kaur",
      title: "Co-Founder",
      initial: "V",
      image: user10
    },
    {
      company: "BlueOrbit Systems",
      date: "14 July 2025",
      quote: "The team took time to understand our vision and delivered a slick, professional site that not only looks amazing but also drives conversion rates.",
      author: "Arun Menon",
      title: "CTO",
      initial: "A",
      image: user6
    }
  ];

  // Touch event handlers for swipe functionality
  const onTouchStart = (e: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextTestimonial();
    }
    if (isRightSwipe) {
      prevTestimonial();
    }
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  const current = testimonials[currentTestimonial];

  // Calculate positions for infinite linear carousel
  const getAvatarPosition = (index: number) => {
    const totalAvatars = testimonials.length;
    const centerIndex = currentTestimonial;
    
    // Calculate relative position from center
    let relativeIndex = index - centerIndex;
    
    // Handle infinite loop - when image goes too far, it appears from the other side
    if (relativeIndex > 2) {
      relativeIndex -= totalAvatars;
    } else if (relativeIndex < -2) {
      relativeIndex += totalAvatars;
    }
    
    // Linear positioning with infinite loop
    const baseOffset = relativeIndex * 60; // 60px spacing between avatars
    const scale = relativeIndex === 0 ? 1.1 : 0.9;
    const opacity = relativeIndex === 0 ? 1 : 0.8;
    const zIndex = relativeIndex === 0 ? 10 : 5;
    
    return {
      transform: `translateX(${baseOffset}px) scale(${scale})`,
      opacity,
      zIndex,
      filter: relativeIndex === 0 ? 'none' : 'blur(0.3px)'
    };
  };

  return (
    <div className="bg-neutral-50 py-16 px-4 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-semibold font-bold text-[#2F2F2F] mb-4">
            What are they saying about us?
          </h2>
        </div>

        {/* Testimonial Card */}
        <div 
          ref={cardRef}
          className="bg-white rounded-2xl shadow-[0px_0px_15px_0px_rgba(13,55,118,0.20)] py-6 md:pt-6 px-8 md:px-12 mb-8 cursor-grab active:cursor-grabbing"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Company and Date */}
          <div className="flex justify-between items-start mb-6">
            <span className="text-[#ADADAD] font-bold text-lg">{current.company}</span>
            <span className="text-[#99A5AF] font-medium text-sm">{current.date}</span>
          </div>

          {/* Quote */}
          <div className="text-center mb-6">
            <blockquote className="text-lg md:text-xl max-w-[740px] mx-auto text-[#424242] font-medium leading-relaxed">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
          </div>

          {/* Author */}
          <div className="text-center">
            <div className="text-xl font-semibold text-[#242424] mb-1">{current.author}</div>
            <div className="text-[#5B6976] font-medium text-lg">{current.title}</div>
          </div>
        </div>

        {/* Navigation Elements */}
        <div className="flex flex-col items-center mt-12 ">
          {/* Avatars Container with Infinite Linear Carousel */}
          <div className="relative w-full max-w-xs h-16 overflow-visible">
            <div className="flex justify-center">
              <div className="relative w-full h-full">
                {testimonials.map((testimonial, index) => {
                  const position = getAvatarPosition(index);
                  const isSelected = index === currentTestimonial;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => goToTestimonial(index)}
                      className={`w-12 h-12 rounded-full overflow-hidden transition-all duration-200 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
                        isSelected ? 'ring-2 ring-gray-300' : 'hover:scale-105'
                      }`}
                      style={{
                        transform: position.transform,
                        opacity: position.opacity,
                        zIndex: position.zIndex,
                        filter: position.filter
                      }}
                    >
                      <Image 
                        src={testimonial.image}
                        alt={testimonial.author}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Carousel Arrows */}
          <div className="flex space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-300 flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-300 flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Testimonials3