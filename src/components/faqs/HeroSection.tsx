'use client'
import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, Search, Users, Building, MessageSquare } from 'lucide-react'

interface HeroSectionProps {
  onCategoryChange: (category: string) => void;
  activeCategory: string;
}

const HeroSection = ({ onCategoryChange, activeCategory }: HeroSectionProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 'all', label: 'All Categories', icon: null },
    { id: 'getting-started', label: 'Getting Started', icon: Users },
    { id: 'membership-pricing', label: 'Membership & Pricing', icon: Building },
    { id: 'facilities-services', label: 'Facilities & Services', icon: MessageSquare },
    { id: 'policies-guidelines', label: 'Policies & Guidelines', icon: Search }
  ];

  const handleCategoryClick = (categoryId: string) => {
    onCategoryChange(categoryId);
  };

  // Auto-scroll to show scrollability after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({
          left: 100,
          behavior: 'smooth'
        });
        
        // Scroll back after 1 second
        setTimeout(() => {
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
              left: 0,
              behavior: 'smooth'
            });
          }
        }, 1000);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-gray-50 py-10 px-4 md:px-8 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-200 text-gray-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <MessageCircle className="w-4 h-4" />
          <span>Frequently Asked Questions</span>
        </div>

        {/* Main Heading with Fading Effect */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent">
            How Can We Help You?
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Find quick answers to common questions about workspaces, memberships, and our community.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent shadow-sm text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Category Buttons */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto justify-start sm:justify-center gap-3 pb-2"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {categories.map((category) => {
            const IconComponent = category.icon;
            const isActive = activeCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-full font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                  isActive && category.id === 'all'
                    ? 'bg-gray-900 text-white shadow-md'
                    : isActive
                    ? 'bg-black text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                {IconComponent && <IconComponent className="w-4 h-4" />}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  )
}

export default HeroSection