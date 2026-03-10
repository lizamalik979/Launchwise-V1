"use client"

import React, { useRef } from 'react'
import { Mail, Phone} from 'lucide-react'

const ContactUsForm = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Submit the form directly to Zoho
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-2 md:px-4 py-2 md:py-12">

      {/* Main Content - Two Columns */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Get in Touch Text and Buttons */}
        <div className="bg-white p-8 flex flex-col justify-start">
          <div className="text-center mb-10 md:mb-20">
            <h1 className="text-3xl md:text-4xl text-left font-semibold text-gray-800 mb-3">
              Let&apos;s start the conversation
            </h1>
            <p className="text-md md:text-xl text-gray-600 max-w-2xl mx-auto text-left">
              Ready to enhance your business through sustainable solutions and improved team skills? We&apos;re here to help.
            </p>
          </div>
          <div className="mb-8">
            <h2 className="text-2xl font-bold md:text-3xl text-left font-semibold text-gray-800 mb-4">
              Get In Touch
            </h2>
            <p className="text-md md:text-lg text-left text-gray-600 mb-8">
              We&apos;re committed to understanding your unique challenges and providing tailored solutions that drive sustainable growth.
            </p>
          </div>

          {/* Contact Buttons */}
          <div className="space-y-4">
            <button
              onClick={() => window.open('mailto:Sales@Launchwise.in', '_blank')}
              className="w-full border-2 border-blue-600 text-blue-600 font-semibold py-3 px-4 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 flex items-center justify-center gap-2 text-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email</span>
            </button>
            <button
              onClick={() => window.open('tel:+918040184617', '_blank')}
              className="w-full border-2 border-blue-600 text-blue-600 font-semibold py-3 px-4 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 flex items-center justify-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </button>
          </div>
        </div>

        {/* Right Column - Request a Consultation Form */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Request a Consultation
            </h2>
            <p className="text-md text-gray-600">
              Tell us about your challenges and goals, and we&apos;ll get back to you within 24 hours.
            </p>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            method="POST"
            action="https://forms.zohopublic.in/safeledgerprivatelimited/form/CoworkingSpaceAds2025/formperma/HTuo3_lPytGzlwDTG9N_3JGk_PLmoHAeQ8sQCYmfpS4/htmlRecords/submit"
            acceptCharset="UTF-8"
            className="space-y-4"
          >
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2 text-sm">
                Full Name
              </label>
              <input
                type="text"
                name="SingleLine"
                id="fullName"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            {/* Work Email */}
            <div>
              <label htmlFor="workEmail" className="block text-gray-700 font-medium mb-2 text-sm">
                Work Email
              </label>
              <input
                type="email"
                name="Email"
                id="workEmail"
                placeholder="Enter your work Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="contactNumber" className="block text-gray-700 font-medium mb-2 text-sm">
                Contact Number
              </label>
              <input
                type="tel"
                name="PhoneNumber_countrycode"
                id="contactNumber"
                placeholder="+91 99999 99999"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Team Size */}
            <div>
              <label htmlFor="teamSize" className="block text-gray-700 font-medium mb-2 text-sm">
                Team Size
              </label>
              <select
                name="Dropdown"
                id="teamSize"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="-Select-">Select the size</option>
                <option value="1-5 People">1-5 People</option>
                <option value="6-10 People">6-10 People</option>
                <option value="11-20 People">11-20 People</option>
                <option value="21-50 People">21-50 People</option>
                <option value="50+ People">50+ People</option>
              </select>
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className="block text-gray-700 font-medium mb-2 text-sm">
                City
              </label>
              <input
                type="text"
                name="Dropdown1"
                id="city"
                value="Gurugram"
                readOnly
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <span>Submit</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactUsForm