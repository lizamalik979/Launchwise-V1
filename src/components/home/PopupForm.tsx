"use client"

import React, { useRef } from 'react'
import { ArrowRight, X } from 'lucide-react'

interface PopupFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const PopupForm = ({ isOpen, onClose }: PopupFormProps) => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Submit the form directly to Zoho
    if (formRef.current) {
      formRef.current.submit();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <form 
        ref={formRef}
        onSubmit={handleSubmit}
        method="POST"
        action="https://forms.zohopublic.in/safeledgerprivatelimited/form/CoworkingSpaceAds2025/formperma/HTuo3_lPytGzlwDTG9N_3JGk_PLmoHAeQ8sQCYmfpS4/htmlRecords/submit"
        acceptCharset="UTF-8"
        className="bg-white rounded-3xl p-6 shadow-2xl max-w-md w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Form Content */}
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-1">
              Book Your Spot
            </h2>
            <p className="text-gray-600 text-sm">
              Get started with your workspace journey today
            </p>
          </div>

          {/* Form Grid */}
          <div className="space-y-4 mb-6">
            {/* Full Name */}
            <div>
              <label htmlFor="popupFullName" className="block text-gray-700 font-medium mb-1 text-sm">
                Full Name
              </label>
              <input
                type="text"
                name="SingleLine"
                id="popupFullName"
                placeholder="Enter your name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors text-sm"
                required
              />
            </div>

            {/* Work Email */}
            <div>
              <label htmlFor="popupWorkEmail" className="block text-gray-700 font-medium mb-1 text-sm">
                Work Email
              </label>
              <input
                type="email"
                name="Email"
                id="popupWorkEmail"
                placeholder="Enter your email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors text-sm"
                required
              />
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="popupContactNumber" className="block text-gray-700 font-medium mb-1 text-sm">
                Contact Number
              </label>
              <input
                type="tel"
                name="PhoneNumber_countrycode"
                id="popupContactNumber"
                placeholder="+91 9876543210"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors text-sm"
                required
              />
            </div>

            {/* Team Size */}
            <div>
              <label htmlFor="popupTeamSize" className="block text-gray-700 font-medium mb-1 text-sm">
                Team Size
              </label>
              <select
                name="Dropdown"
                id="popupTeamSize"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA971] focus:border-transparent transition-colors bg-white text-sm"
              >
                <option value="-Select-">-Select-</option>
                <option value="1-5 People">1-5 People</option>
                <option value="6-10 People">6-10 People</option>
                <option value="11-20 People">11-20 People</option>
                <option value="21-50 People">21-50 People</option>
                <option value="50+ People">50+ People</option>
              </select>
            </div>

            {/* City */}
            <div>
              <label htmlFor="popupCity" className="block text-gray-700 font-medium mb-1 text-sm">
                City
              </label>
              <input
                type="text"
                name="Dropdown1"
                id="popupCity"
                value="Gurugram"
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 text-sm cursor-not-allowed"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-[#1FA971] to-[#1FA971] text-white font-semibold py-2 px-6 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
            >
              <span>Book Your Spot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default PopupForm