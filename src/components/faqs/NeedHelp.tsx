"use client"
import React from 'react'
import { Phone, Mail, ArrowRight } from 'lucide-react'
import PopupForm from '../home/PopupForm'
import { useState } from 'react'
const NeedHelp = () => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F7F5F3' }}>
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading and Subheading */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Still Need Help?
          </h2>
          <p className="text-gray-600">
            Our friendly team is here to answer any questions you might have.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Call Us Card */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                <Phone className="w-6 h-6 text-gray-700" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Call Us
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                Mon-Fri 9AM-6PM
              </p>
              <p className="font-semibold text-gray-900">
                +1 (234) 567-890
              </p>
            </div>
          </div>

          {/* Email Us Card */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                <Mail className="w-6 h-6 text-gray-700" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Email Us
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                We&apos;ll respond within 24hrs
              </p>
              <p className="font-semibold text-gray-900">
                hello@Launchwise.com
              </p>
            </div>
          </div>
        </div>

        {/* Call-to-Action Button */}
        <div className="flex justify-center">
          <button onClick={() => setIsOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center gap-2 transition-colors duration-300">
            Start a Conversation
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      {isOpen && <PopupForm isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </div>
  )
}

export default NeedHelp