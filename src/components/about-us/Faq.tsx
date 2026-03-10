'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface FaqItem {
  question: string
  answer: string
}

const Faq = () => {
  const [openItems, setOpenItems] = useState<{ [key: number]: boolean }>({})

  const toggleItem = (index: number) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const faqData: FaqItem[] = [
    {
      question: "What types of workspaces do you offer?",
      answer: "We offer fully-equipped private offices, shared workspaces, and meeting rooms to suit businesses of all sizes."
    },
    {
      question: "Are your workspaces ready to move in?",
      answer: "Yes, all our workspaces are fully furnished and ready for immediate use, with modern amenities included."
    },
    {
      question: "Do you provide business support services?",
      answer: "Yes, we offer mail handling, call answering, receptionist support, and GST-compliant addresses."
    },
    {
      question: "How flexible are your rental plans?",
      answer: "Our rental plans are flexible, allowing monthly, quarterly, or yearly options based on your business needs."
    }
  ]

  return (
    <div className="py-16 px-4 md:px-8 lg:px-20 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            FAQs – Workspace Solutions
          </h2>
          <p className="text-lg text-gray-600">
            Get answers to common questions about our workspace services
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openItems[index]

            return (
              <div key={index} className="bg-white rounded-lg border border-gray-200 shadow-sm">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300 rounded-lg"
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Faq