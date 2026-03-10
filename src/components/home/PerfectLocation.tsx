"use client"
import React, { useState } from 'react'
import Image from "next/image";
import BackgroundImage from "../../../public/assets/images/homepage/perfectLocation.svg"
import { MapPin, Phone, Mail, Clock, Train, Car } from 'lucide-react';
import PopupForm from './PopupForm';

const PerfectLocation = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  return (
    <div className="relative py-16 px-4 md:px-8 lg:px-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={BackgroundImage} 
          alt="Background" 
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 "></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">Your  Next</span>{" "}
            <span className="text-[#1FA971]">Location </span>{" "}
            <span className="text-white">is Just Around the Corner</span>
          </h2>
          <p className="text-white text-lg max-w-2xl mx-auto">
          Discover a workspace that’s as close to your home as it is to your heart.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Information Cards */}
          <div className="space-y-4">
            {/* Our Address Card */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-start gap-3">
                <div className="bg-[#1FA971] p-2 rounded-lg">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-800 mb-1">Our Address</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Launchwise Managed Office Spaces<br />
                   Inst. Area, Sector 32, Gurugram,<br />
                    Haryana 122001
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Call Us Card */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#1FA971] p-2 rounded-lg">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-800 mb-1">Call Us</h3>
                    <p className="text-gray-600 text-xs">+91 8040184617</p>
                  </div>
                </div>
              </div>

              {/* Email Us Card */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#1FA971] p-2 rounded-lg">
                    <Mail className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-800 mb-1">Email Us</h3>
                    <p className="text-gray-600 text-xs">Sales@Launchwise.in</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-start gap-3">
                <div className="bg-[#1FA971] p-2 rounded-lg">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-800 mb-1">Security & Facilities</h3>
                  <div className="text-gray-600 text-xs space-y-1">
                    <p>24/7 Monitoring</p>
                    <p>CCTV surveillance & Dedicated phone support</p>
                    {/* <p className="text-orange-600">Reception: 9:00 AM - 6:00 PM (Mon-Fri)</p> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Easy Commute Section */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Easy Commute</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Metro Access Card */}
                <div className="bg-white rounded-xl shadow-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-[#1FA971] p-2 rounded-lg">
                      <Train className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-gray-800 mb-1">Metro Access</h4>
                      <p className="text-gray-600 text-xs">5 min walk to Udyog Vihar Metro</p>
                    </div>
                  </div>
                </div>

                {/* Parking Card */}
                <div className="bg-white rounded-xl shadow-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-[#1FA971] p-2 rounded-lg">
                      <Car className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-gray-800 mb-1">Parking</h4>
                      <p className="text-gray-600 text-xs">Free parking available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Map and Call to Action */}
          <div className="space-y-6">
            {/* Interactive Map */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full">
              <div className="relative w-full h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.2233913121413!2d77.0706213!3d28.4906877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d28a207fb1%3A0xe90aac3649a191c9!2sRegisterKaro%20-%20Best%20Company%20Registration%2C%20Compliance%20%26%20CA%20Services%20in%20Sector%2018%2C%20Gurgaon!5e0!3m2!1sen!2sin!4v1709798400000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Launchwise Coworking Space Location"
                ></iframe>
              </div>
            </div>

            {/* Ready to Visit Section */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-1">Ready to Visit?</h3>
              <p className="text-gray-600 text-xs mb-4">
                Schedule a tour and experience the Launchwise difference firsthand.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => setIsPopupOpen(true)} className="flex-1 bg-[#1FA971] text-white cursor-pointer font-semibold py-2 px-4 rounded-lg hover:bg-[#1FA971] hover:scale-105 transition-all duration-300 text-sm">
                  Book a Tour
                </button>
                <button 
                  onClick={() => window.open('https://maps.google.com/?q=RegisterKaro+-+Best+Company+Registration,+Compliance+%26+CA+Services+in+Sector+18,+Gurgaon', '_blank')}
                  className="flex-1 bg-white border border-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors text-sm"
                >
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </div>
  )
}

export default PerfectLocation