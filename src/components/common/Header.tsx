"use client"

import React, { useState } from 'react'
import Image from "next/image"
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import logo from "../../../public/assets/images/homepage/launchwiseHorizontal.svg"
import PopupForm from '../home/PopupForm'
import Link from 'next/link'

const   Header = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isLocationsOpen, setIsLocationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileLocationsOpen, setIsMobileLocationsOpen] = useState(false);

  const locations = [
    { name: "Udyog Vihar Business Center", path: "udyog-vihar-business-center" },
    { name: "Sector 32 Workspace", path: "sector-32-workspace" },
    { name: "Sector 44 Corporate Hub", path: "sector-44-corporate-hub" },
    { name: "Golf Course Extension", path: "golf-course-extension" },
    { name: "MG Road Corporate Center", path: "mg-road-corporate-center" }
  ];

  return (
    <header className="bg-white px-4 md:px-8 lg:px-20 pt-4 pb-3 md:py-4 sticky top-0 z-50 shadow-sm w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" aria-label="Go to homepage">
            <Image
              src={logo}
              alt="Launchwise Logo"
              width={140}
              height={40}
              className="w-32 md:w-36 h-auto cursor-pointer"
            />
          </Link>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center gap-10">
          {/* Home Link */}
          <Link
            href="/"
            className="text-[#1A1A1A] hover:text-[#2D7A4F] transition-colors font-medium"
          >
            Home
          </Link>

          {/* Locations Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLocationsOpen(!isLocationsOpen)}
              className="flex items-center gap-1.5 text-[#1A1A1A] hover:text-[#2D7A4F] transition-colors font-medium"
            >
              Locations
              <ChevronDown className={`w-4 h-4 transition-transform ${isLocationsOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isLocationsOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                {locations.map((location, index) => (
                  <Link
                    key={index}
                    href={`/locations/${location.path}`}
                    className="block px-4 py-2 text-gray-700 hover:bg-[#F4FAF6] hover:text-[#2D7A4F] transition-colors"
                    onClick={() => setIsLocationsOpen(false)}
                  >
                    {location.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about-us"
            className="text-[#1A1A1A] hover:text-[#2D7A4F] transition-colors font-medium"
          >
            About Us
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-gray-700 hover:text-[#2D7A4F] transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Call-to-Action Button - Desktop Only */}
        <button
          onClick={() => setIsPopupOpen(true)}
          className="hidden md:flex cursor-pointer bg-[#1FA971] text-white font-semibold py-2.5 px-6 rounded-full hover:bg-[#1E5C3A] transition-colors items-center gap-2 shadow-sm"
        >
          <span>Book Your Spot</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop for click outside */}
          <div 
            className="md:hidden fixed inset-0 bg-black bg-black/50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Mobile Menu */}
          <div className="md:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out flex flex-col">
            {/* Close Button */}
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">Menu</h3>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="px-4 py-6 space-y-4 flex-1">
              {/* Home Link */}
              <Link 
                href="/" 
                className="block text-gray-700 hover:text-[#2D7A4F] transition-colors font-medium text-lg py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>

              {/* Premium Workspace Link */}
              <Link 
                href="/premium-workspace" 
                className="block text-gray-700 hover:text-[#2D7A4F] transition-colors font-medium text-lg py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Premium WorkSpaces
              </Link>

              {/* Locations Section */}
              <div>
                <button
                  onClick={() => setIsMobileLocationsOpen(!isMobileLocationsOpen)}
                  className="flex items-center justify-between w-full text-gray-700 font-medium text-lg py-2 hover:text-[#2D7A4F] transition-colors"
                >
                  <span>Locations</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMobileLocationsOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMobileLocationsOpen && (
                  <div className="pl-4 space-y-2 mt-2">
                    {locations.map((location, index) => (
                      <Link
                        key={index}
                        href={`/locations/${location.path}`}
                        className="block text-gray-600 hover:text-[#2D7A4F] transition-colors py-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {location.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Book Your Spot Button - Fixed at bottom */}
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsPopupOpen(true);
                }}
                className="w-full bg-[#2D7A4F] text-white font-semibold py-3 px-6 rounded-full hover:bg-[#1E5C3A] transition-colors flex items-center justify-center gap-2"
              >
                <span>Book Your Spot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Popup Form */}
      <PopupForm
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </header>
  )
}

export default Header