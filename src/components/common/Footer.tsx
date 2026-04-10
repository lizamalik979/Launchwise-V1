"use client"

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import LaunchwiseLogo from '../../../public/assets/images/homepage/launchwiseHorizontal.svg'
import envelope from '../../../public/assets/images/icons/Envelope.svg'
import phone from '../../../public/assets/images/icons/phone.svg'
import facebook from '../../../public/assets/images/icons/facebook.svg'
import instagram from '../../../public/assets/images/icons/instagram.svg'
import linkedin from '../../../public/assets/images/icons/linkedin.svg'
import twitter from '../../../public/assets/images/icons/twitter.svg'
import Image from 'next/image'
import PopupForm from '../home/PopupForm';
import Link from 'next/link'

const Footer = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isLocationsOpen, setIsLocationsOpen] = useState(false);

  const locations = [
    { name: "Udyog Vihar Business Center", path: "udyog-vihar-business-center" },
    { name: "Sector 32 Workspace", path: "sector-32-workspace" },
    { name: "Sector 44 Corporate Hub", path: "sector-44-corporate-hub" },
    { name: "Golf Course Extension", path: "golf-course-extension" },
    { name: "MG Road Corporate Center", path: "mg-road-corporate-center" }
  ];

  return (
    <>
      <footer className="bg-[#007646] text-white">
        {/* Main Footer Content */}
        <div className="px-4 md:px-8 lg:px-20 py-12">
          <div className="max-w-7xl mx-auto">
            {/* Mobile Layout */}
            <div className="md:hidden space-y-8">
              {/* Brand Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Image src={LaunchwiseLogo} alt="Launchwise Logo" />
                </div>
                <p className="text-white/80 text-sm leading-relaxed">
                  Where ambition finds its space. Join Gurgaon&apos;s most inspiring workspace management company and take your career to the next level.
                </p>
                <div className="flex gap-4">
                  <a href="https://www.facebook.com/profile.php?id=61579254335436" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={facebook} alt="Facebook" className="w-4 h-4" />
                  </a>
                  <a href="https://x.com/LaunchwiseSpaces" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={twitter} alt="Twitter" className="w-4 h-4" />
                  </a>
                  <a href="https://www.instagram.com/Launchwise_workspaces/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={instagram} alt="Instagram" className="w-4 h-4" />
                  </a>
                  <a href="https://www.linkedin.com/company/Launchwiseworkspaces/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={linkedin} alt="LinkedIn" className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold mb-4 border-b border-white/20 pb-2">Quick Links</h4>
                <div className="space-y-2">
                  <div className="relative">
                    <button
                      onClick={() => setIsLocationsOpen(!isLocationsOpen)}
                      className="flex items-center gap-2 text-white hover:text-white/80 transition-colors"
                    >
                      Locations
                      <ChevronDown className={`w-4 h-4 transition-transform ${isLocationsOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isLocationsOpen && (
                      <div className="mt-2 pl-4 space-y-2">
                        {locations.map((location, index) => (
                          <Link
                            key={index}
                            href={`/locations/${location.path}`}
                            className="block text-white/80 hover:text-white transition-colors text-sm"
                          >
                            {location.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* <Link href="/premium-workspace" className="block text-white hover:text-white/80 transition-colors">
                    Premium Workspace
                  </Link> */}
                  <Link href="/refer-and-earn" className="block text-white hover:text-white/80 transition-colors">
                    Refer & Earn
                  </Link>
                  <Link href="/about-us" className="block text-white hover:text-white/80 transition-colors">
                    About Us
                  </Link>
                </div>
              </div>

              {/* Get In Touch */}
              <div>
                <h4 className="text-lg font-semibold mb-4 border-b border-white/20 pb-2">Get In Touch</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Image src={phone} alt="Phone" className="w-4 h-4 text-white" />
                    <div>
                      <p className="text-white text-sm">+91 80401 84617</p>
                      <p className="text-white/70 text-xs">Mon-Fri 9AM-6PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image src={envelope} alt="Email" className="w-4 h-4 text-white" />
                    <div>
                      <p className="text-white text-sm">Sales@Launchwise.in</p>
                      <p className="text-white/70 text-xs">We&apos;ll respond within 24hrs</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-[white] border-1 border-[#9BD3B0] rounded-[20px] backdrop-blur-l rounded-xl py-6 px-2 text-start max-h-[150px]">
                <h4 className="text-lg font-semibold mb-4">Ready To Start Your Journey?</h4>
                <button
                  onClick={() => setIsPopupOpen(true)}
                  className="bg-[#2D7A4F] hover:bg-[#164A2D] text-white font-semibold py-2 px-6 rounded-full cursor-pointer transition-colors"
                >
                  Get Quote
                </button>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:grid md:grid-cols-4 gap-8">
              {/* Left Section - Brand */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <Image src={LaunchwiseLogo} alt="Launchwise Logo" />
                  </div>
                </div>
                <p className="text-white text-sm leading-relaxed">
                  Where ambition finds its space. Join Gurgaon&apos;s most inspiring workspace management company and take your career to the next level.
                </p>
                <div className="flex gap-3">
                  <a href="https://www.facebook.com/profile.php?id=61579254335436" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={facebook} alt="Facebook" className="w-4 h-4" />
                  </a>
                  <a href="https://x.com/LaunchwiseSpaces" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={twitter} alt="Twitter" className="w-4 h-4" />
                  </a>
                  <a href="https://www.instagram.com/Launchwise_workspaces/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={instagram} alt="Instagram" className="w-4 h-4" />
                  </a>
                  <a href="https://www.linkedin.com/company/Launchwiseworkspaces/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition-colors">
                    <Image src={linkedin} alt="LinkedIn" className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Middle-Left Section - Quick Links */}
              <div>
                <h4 className="text-lg font-semibold mb-4 border-b border-white/20 pb-2">Quick Links</h4>
                <div className="space-y-2">
                  <div className="relative">
                    <button
                      onClick={() => setIsLocationsOpen(!isLocationsOpen)}
                      className="flex items-center gap-2 text-white hover:text-white/80 transition-colors"
                    >
                      Locations
                      <ChevronDown className={`w-4 h-4 transition-transform ${isLocationsOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isLocationsOpen && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                        {locations.map((location, index) => (
                          <Link
                            key={index}
                            href={`/locations/${location.path}`}
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#1FA971] transition-colors"
                            onClick={() => setIsLocationsOpen(false)}
                          >
                            {location.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* <Link href="/premium-workspace" className="block text-white hover:text-white/80 transition-colors">
                    Premium Workspace
                  </Link> */}
                  <Link href="/refer-and-earn" className="block text-white hover:text-white/80 transition-colors">
                    Refer & Earn
                  </Link>
                  <Link href="/about-us" className="block text-white hover:text-white/80 transition-colors">
                    About Us
                  </Link>
                </div>
              </div>

              {/* Middle-Right Section - Get In Touch */}
              <div>
                <h4 className="text-lg font-semibold mb-4 border-b border-white/20 pb-2">Get In Touch</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Image src={phone} alt="Phone" className="w-4 h-4 text-white" />
                    <div>
                      <p className="text-white text-sm">+91 80401 84617</p>
                      <p className="text-white/70 text-xs">Mon-Fri 9AM-6PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image src={envelope} alt="Email" className="w-4 h-4 text-white" />
                    <div>
                      <p className="text-white text-sm">Sales@Launchwise.in</p>
                      <p className="text-white/70 text-xs">We&apos;ll respond within 24hrs</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Section - CTA */}
              <div className="text-[white] border-1 border-[#9BD3B0] rounded-[24px] backdrop-blur-l rounded-xl py-6 px-4 text-start max-h-[140px]">
                <h4 className="text-md font-medium mb-4 font-poppins">Ready To Start Your Journey?</h4>
                <button
                  onClick={() => setIsPopupOpen(true)}
                  className="bg-[#2D7A4F] hover:bg-[#164A2D] text-white font-semibold py-2 px-6 rounded-full cursor-pointer transition-colors"
                >
                  Get Quote
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20">
          <div className="px-4 md:px-8 lg:px-20 py-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Copyright */}
                <p className="text-white text-sm">
                  © 2024 Launchwise Managed Office Spaces. All rights reserved.
                </p>

                {/* Policy Links */}
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm">
                  <span className="text-white">By continuing to use this site, you agree to our</span>
                  <a href="/terms-and-conditions" className="text-gray-300 hover:text-white transition-colors underline underline-offset-2 hover:no-underline">
                    Terms of Service and Privacy Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Popup Form */}
      <PopupForm
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  )
}

export default Footer