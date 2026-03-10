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
      question: "Who can benefit from Launchwise virtual office services?",
      answer: "Our services at Launchwise are ideal for startups, entrepreneurs, freelancers, remote companies, and expanding businesses that need a professional business address for registrations, communication, and credibility."
    },
    {
      question: "Can I use a Launchwise address for company registration or GST?",
      answer: "Yes. Our virtual office addresses are suitable for business registration and GST compliance, along with the required documentation to support the process."
    },
    {
      question: "How does Launchwise help businesses operate remotely?",
      answer: "Launchwise provides a verified business address along with support services such as mail handling and compliance documentation, allowing businesses to maintain a professional presence while operating from anywhere."
    },
    {
      question: "Why choose Launchwise for a virtual office?",
      answer: "Launchwise focuses on providing credible business addresses, reliable support services, and flexible solutions designed for modern businesses that want to stay professional without the cost of a physical office."
    },
    {
      question: "Is Launchwise suitable for growing businesses?",
      answer: "Absolutely, many businesses start with a virtual office to reduce overhead costs while maintaining a professional image. As they grow, our services continue to support their evolving needs."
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