"use client"

import React, { useRef } from 'react'
import { Gift, X } from 'lucide-react'

interface PopupFormProps {
  isOpen: boolean
  onClose: () => void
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

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <form 
        ref={formRef}
        onSubmit={handleSubmit}
        method="POST"
        action="https://forms.zohopublic.in/safeledgerprivatelimited/form/AvalenAds2025/formperma/n9hmlJGhOskIcy6Q3vT0rFQkgE_5lNfNBFIphaQUIQA/htmlRecords/submit"
        acceptCharset="UTF-8"
        className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-bold text-[#1FA971]">
              Start Your Referral Journey
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Tell us about your referral
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <div className="p-4 space-y-3">
          {/* Lead Name */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Lead Name *
            </label>
            <input
              type="text"
              name="SingleLine"
              placeholder="*Lead Name"
              className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="Email"
              placeholder="Email"
              className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="text"
              name="PhoneNumber_countrycode"
              placeholder="*Phone Number"
              className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
              required
            />
          </div>

          {/* Requirement & City */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Requirement *
              </label>
              <select
                name="Dropdown"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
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
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                required
              >
                <option value="">-Select-</option>
                <option value="Gurugram">Gurugram</option>
                {/* <option value="Noida">Noida</option> */}
              </select>
            </div>
          </div>

          {/* Company Name & Designation */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Company Name *
              </label>
              <input
                type="text"
                name="SingleLine1"
                placeholder="*Company Name"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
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
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1FA971] focus:border-transparent text-sm"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-[#1FA971] text-white py-2 rounded-lg font-semibold hover:bg-[#0046B3] transition-colors text-sm"
          >
            <Gift className="w-4 h-4" />
            <span>Submit Referral</span>
          </button>

          {/* Disclaimer */}
          <p className="text-xs text-gray-500 text-center">
            By submitting, you agree to our terms and privacy policy. We&apos;ll contact you within 24 hours.
          </p>
        </div>
      </form>
    </div>
  )
}

export default PopupForm