"use client"

import React, { memo } from 'react'
import { Check, Home, ArrowRight, Phone, Mail } from 'lucide-react'
import Link from 'next/link'

// Memoized Contact Card Component
const ContactCard = memo(({ 
  icon: Icon, 
  title, 
  description, 
  contactInfo, 
  contactType 
}: { 
  icon: React.ElementType
  title: string
  description: string
  contactInfo: string
  contactType: 'tel' | 'mailto'
}) => (
  <div className="text-center">
    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <Icon className="w-8 h-8 text-[#1FA971]" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 mb-3">{description}</p>
    <a 
      href={`${contactType}:${contactInfo}`}
      className="text-[#1FA971] font-semibold text-lg hover:underline transition-colors"
      aria-label={`${title}: ${contactInfo}`}
    >
      {contactInfo}
    </a>
  </div>
))

ContactCard.displayName = 'ContactCard'

// Memoized Action Button Component
const ActionButton = memo(({ 
  href, 
  variant, 
  children, 
  icon: Icon 
}: { 
  href: string
  variant: 'primary' | 'secondary'
  children: React.ReactNode
  icon?: React.ElementType
}) => (
  <Link 
    href={href}
    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
      variant === 'primary' 
        ? 'bg-[#1FA971] text-white hover:bg-[#0046B3]' 
        : 'bg-white text-gray-800 border border-gray-300 hover:bg-gray-50'
    }`}
  >
    {Icon && <Icon className="w-5 h-5" />}
    {children}
  </Link>
))

ActionButton.displayName = 'ActionButton'

const ThankYouPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white py-16 md:py-20 px-4 md:px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 md:w-24 md:h-24 bg-[#1FA971] rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 md:w-12 md:h-12 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Thank You!
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Your details have been successfully submitted. Our team will contact you shortly to discuss the next steps.
          </p>
          
          <div className="flex flex-col mt-8 sm:flex-row gap-4 justify-center items-center">
            <ActionButton 
              href="/" 
              variant="primary"
              icon={Home}
            >
              Back to Home
            </ActionButton>
            
            <ActionButton 
              href="/refer-and-earn" 
              variant="secondary"
              icon={ArrowRight}
            >
              Refer Another Contact
            </ActionButton>
          </div>
        </div>
      </div>

      {/* Need Assistance Section */}
      <div className="pb-16 md:pb-20 px-4 md:px-8 lg:px-20 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-6">
            Need Immediate Assistance?
          </h2>
          
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Our team is here to help you with any questions.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 max-w-4xl mx-auto">
            <ContactCard
              icon={Phone}
              title="Call Us"
              description="Speak directly with our referral team."
              contactInfo="+919319660733"
              contactType="tel"
            />
            
            <ContactCard
              icon={Mail}
              title="Email Us"
              description="Send us your questions anytime."
              contactInfo="sales@Launchwise.in"
              contactType="mailto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThankYouPage