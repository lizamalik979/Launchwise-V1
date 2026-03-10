"use client"

import React, { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const HeroSectionForm = () => {
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Submit the form directly to Zoho
        if (formRef.current) {
            formRef.current.submit();
        }
    };

    return (
        <form 
            ref={formRef}
            onSubmit={handleSubmit} 
            method="POST"
            action="https://forms.zohopublic.in/safeledgerprivatelimited/form/CoworkingSpaceAds2025/formperma/HTuo3_lPytGzlwDTG9N_3JGk_PLmoHAeQ8sQCYmfpS4/htmlRecords/submit"
            acceptCharset="UTF-8"
            className="bg-white rounded-3xl p-4 md:p-6 lg:p-8"
            style={{
                border: '1px solid #EAEAEA',
                boxShadow: '0px 5px 11px 0px #0000000A, 0px 20px 20px 0px #00000008, 0px 45px 27px 0px #00000005, 0px 80px 32px 0px #00000003, 0px 125px 35px 0px #00000000'
            }}
        >
            <div className="max-w-4xl mx-auto">
                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {/* Full Name */}
                    <div className="md:col-span-1">
                        <label htmlFor="fullName" className="block text-gray-700 font-medium mb-1 text-sm">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="SingleLine"
                            id="fullName"
                            placeholder="Enter your name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors text-sm"
                            required
                        />
                    </div>

                    {/* Work Email */}
                    <div className="md:col-span-1">
                        <label htmlFor="workEmail" className="block text-gray-700 font-medium mb-1 text-sm">
                            Work Email
                        </label>
                        <input
                            type="email"
                            name="Email"
                            id="workEmail"
                            placeholder="Enter your email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors text-sm"
                            required
                        />
                    </div>

                    {/* Contact Number */}
                    <div className="md:col-span-1">
                        <label htmlFor="contactNumber" className="block text-gray-700 font-medium mb-1 text-sm">
                            Contact Number
                        </label>
                        <input
                            type="tel"
                            name="PhoneNumber_countrycode"
                            id="contactNumber"
                            placeholder="+91 9876543210"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors text-sm"
                            required
                        />
                    </div>
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* Team Size */}
                    <div>
                        <label htmlFor="teamSize" className="block text-gray-700 font-medium mb-1 text-sm">
                            Team Size
                        </label>
                        <select
                            name="Dropdown"
                            id="teamSize"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors bg-white text-sm"
                            required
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
                        <label htmlFor="city" className="block text-gray-700 font-medium mb-1 text-sm">
                            City
                        </label>
                        <input
                            type="text"
                            name="Dropdown1"
                            id="city"
                            value="Gurugram"
                            readOnly
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 text-sm cursor-not-allowed"
                        />
                    </div>
                </div>

                {/* Submit Button */}
                <div className="text-center relative">
                    <button
                        type="submit"
                        className="bg-gradient-to-r cursor-pointer from-[#1FA971] to-[#1FA971] text-white font-semibold py-3 px-4 md:px-6 rounded-lg text-sm md:text-base transition-all duration-300 transform hover:scale-105 shadow-lg absolute top-full left-1/2 transform -translate-x-1/2 mt-1 md:mt-3 whitespace-nowrap flex items-center gap-2"
                    >
                        <span>Find My WorkSpace</span>
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </form>
    )
}

export default HeroSectionForm;
