'use client'
import React, { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import PopupForm from '../home/PopupForm'

const WhatIncluded = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    return (
        <div className="bg-[#1FA971] py-16 px-4 md:px-8 lg:px-20">
            <div className="max-w-6xl mx-auto text-center">

                {/* Main Heading */}
                <h2 className="text-[32px] md:text-[40px] lg:text-[40px] font-bold text-white mb-6 leading-tight">
                    Comfort & Efficiency in One Space — See What&apos;s Included
                </h2>

                {/* Subtitle */}
                <p className="text-white/90 text-lg md:text-xl mb-8 max-w-4xl mx-auto leading-relaxed">
                    From high-speed Wi-Fi to inspiring community spaces, every Launchwise workspace is packed with premium amenities designed to help you work smarter, connect deeper, and achieve more.
                </p>

                {/* Call to Action Button */}
                <button onClick={() => setIsPopupOpen(true)} className="bg-white text-[#1FA971] font-semibold py-4 px-8 cursor-pointer rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2 mx-auto">
                    <span>Explore  Amenities</span>
                    <ArrowRight className="w-5 h-5" />
                </button>

            </div>
            <PopupForm
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
            />
        </div>
    )
}

export default WhatIncluded