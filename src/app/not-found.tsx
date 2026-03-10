"use client"

import React from 'react'
import Link from 'next/link'
import { Home, ArrowLeft, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* 404 Error Code */}
        <div className="text-6xl font-bold text-[#1FA971] mb-4">404</div>
        
        {/* Main Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Oops! Page Not Found
        </h1>
        
        {/* Explanatory Text */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back to exploring our amazing coworking spaces.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
          <Link 
            href="/"
            className="flex items-center justify-center gap-2 bg-[#1FA971] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#0046B3] transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>
        
        {/* Separator Line */}
        <div className="border-t border-gray-200 mb-8"></div>
        
        {/* Social Media Section */}
        <div className="mb-6">
          <p className="text-gray-600 text-sm mb-4">
            Or connect with us on social media:
          </p>
          
          {/* Social Media Links */}
          <div className="flex justify-center gap-6">
            <a 
              href="https://www.instagram.com/Launchwise_workspaces/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#1FA971] transition-colors"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/company/Launchwiseworkspaces/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#1FA971] transition-colors"
              aria-label="Follow us on LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="https://x.com/LaunchwiseSpaces" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#1FA971] transition-colors"
              aria-label="Follow us on Twitter"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a 
              href="https://www.facebook.com/profile.php?id=61579254335436" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#1FA971] transition-colors"
              aria-label="Follow us on Facebook"
            >
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
} 