"use client"

import React, { useState } from 'react'
import { ArrowRight, Target, Users, TrendingUp } from 'lucide-react'
import PopupForm from '../home/PopupForm'

const Ready = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 relative">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#1FA971]/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-[#1FA971]/10 to-transparent rounded-full blur-3xl"></div>
      
      {/* Main Content */}
      <div className="text-center relative z-10">
        {/* Header Section */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1FA971]/10 to-[#1FA971]/5 px-4 py-2 rounded-full mb-6">
            <Target className="w-4 h-4 text-[#1FA971]" />
            <span className="text-[#1FA971] font-medium text-sm">Ready to Transform</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Ready to Transform Your Business?
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join organizations worldwide that trust E8Q to deliver sustainable growth solutions and workforce development programs.
          </p>
        </div>

        {/* Highlighted Call-to-Action Box */}
        <div className="bg-gradient-to-r from-white-10 to-white-50 rounded-2xl shadow-xl border border-amber-100 p-8 md:p-12 max-w-4xl mx-auto relative overflow-hidden">
          {/* Decorative gradient overlay */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#1FA971]/5 to-transparent rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-amber-200/20 to-transparent rounded-full"></div>
          
          <div className="relative z-10">
            {/* Main CTA Text */}
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Your growth is our priority. Let&apos;s build it — together.
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Schedule a consultation today and discover how we can help you achieve your strategic goals.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => setIsPopupOpen(true)}
                className="bg-gradient-to-r from-[#1FA971] to-[#1FA971]/90 text-white cursor-pointer font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-[#1FA971]/25 flex items-center justify-center gap-3 text-base relative overflow-hidden group min-w-[200px]"
              >
                <span className="relative z-10">Schedule Consultation</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1FA971]/0 via-white/10 to-[#1FA971]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              {/* <button className="border-2 border-[#1FA971] text-[#1FA971] font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:bg-[#1FA971] hover:text-white hover:shadow-lg hover:shadow-[#1FA971]/25 flex items-center justify-center gap-3 text-base group min-w-[200px]">
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Learn More</span>
              </button> */}
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 pt-8 border-t border-amber-200/50">
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#1FA971]" />
                  <span>Proven Results</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#1FA971]" />
                  <span>Global Network</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#1FA971]" />
                  <span>Strategic Focus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Form */}
      <PopupForm 
        isOpen={isPopupOpen} 
        onClose={() => setIsPopupOpen(false)} 
      />
    </div>
  )
}

export default Ready