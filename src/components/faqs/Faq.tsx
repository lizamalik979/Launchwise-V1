'use client'

import React, { useState, useRef, useEffect } from 'react'
import { 
  Users, 
  IndianRupee, 
  MessageCircle, 
  Search,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

interface FaqItem {
  question: string
  answer: string
}

interface FaqCategory {
  id: string
  title: string
  icon: React.ReactNode
  items: FaqItem[]
}

interface FaqProps {
  activeCategory: string;
}

const Faq = ({ activeCategory }: FaqProps) => {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({})
  const faqRef = useRef<HTMLDivElement>(null)
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  // Scroll to specific category when category changes (except 'all')
  useEffect(() => {
    if (activeCategory !== 'all') {
      const targetRef = categoryRefs.current[activeCategory]
      if (targetRef) {
        // Add offset to show heading + some FAQs
        const offset = 100
        const elementPosition = targetRef.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    }
  }, [activeCategory])

  const faqData: FaqCategory[] = [
    {
      id: 'getting-started',
      title: "Getting Started",
      icon: <Users className="w-6 h-6 text-blue-600" />,
      items: [
        {
          question: "What is included in my workspace booking?",
          answer: "Your workspace booking includes a dedicated desk or office space, high-speed internet, access to common areas, meeting rooms (subject to availability), and basic office amenities. You'll also have access to our community events and networking opportunities."
        },
        {
          question: "Do I need to sign a long-term contract?",
          answer: "No, we offer flexible membership options. You can choose from daily, weekly, monthly, or annual plans depending on your needs. There are no long-term commitments required for most of our plans."
        },
        {
          question: "How do I book my first workspace?",
          answer: "Booking is simple! You can reserve your workspace through our website, mobile app, or by contacting our team directly. We'll guide you through the process and help you choose the perfect space for your needs."
        },
        {
          question: "Can I tour the space before booking?",
          answer: "Absolutely! We encourage all potential members to schedule a tour of our facilities. You can book a tour through our website or contact us directly. Our team will show you around and answer any questions you may have."
        }
      ]
    },
    {
      id: 'membership-pricing',
      title: "Membership & Pricing",
      icon: <IndianRupee className="w-6 h-6 text-green-600" />,
      items: [
        {
          question: "What membership plans do you offer?",
          answer: "We offer several flexible membership options including hot desks, dedicated desks, private offices, and virtual office services. Each plan comes with different amenities and pricing to suit various business needs and budgets."
        },
        {
          question: "Can I upgrade my plan later?",
          answer: "Yes, you can upgrade your membership plan at any time. Simply contact our team and we'll help you transition to a plan that better suits your growing business needs."
        },
        {
          question: "Are there any hidden fees?",
          answer: "We believe in transparent pricing. All fees are clearly outlined in your membership agreement. There are no hidden charges - what you see is what you pay."
        },
        {
          question: "Do you offer student discounts?",
          answer: "Yes, we offer special pricing for students and recent graduates. Please contact our team with your student ID or graduation certificate to learn about our educational discounts."
        }
      ]
    },
    {
      id: 'facilities-services',
      title: "Facilities & Services",
      icon: <MessageCircle className="w-6 h-6 text-purple-600" />,
      items: [
        {
          question: "Are meeting rooms included in the price?",
          answer: "Meeting room access varies by membership plan. Some plans include a certain number of meeting room hours per month, while others offer pay-per-use options. Contact us for specific details about your plan."
        },
        {
          question: "Is parking available?",
          answer: "Yes, we provide parking options for our members. The availability and cost depend on your location and membership plan. Some locations offer free parking, while others may have paid parking options nearby."
        },
        {
          question: "Do you provide office supplies?",
          answer: "We provide basic office supplies in our common areas, including paper, pens, and printing services. For specialized supplies, you may need to bring your own or we can help you source them."
        },
        {
          question: "Can I receive mail and packages?",
          answer: "Yes, we offer mail and package handling services. You can have mail and packages delivered to our address, and we'll notify you when they arrive. This service is included in most membership plans."
        }
      ]
    },
    {
      id: 'policies-guidelines',
      title: "Policies & Guidelines",
      icon: <Search className="w-6 h-6 text-orange-600" />,
      items: [
        {
          question: "What's your cancellation policy?",
          answer: "We offer flexible cancellation policies. Most plans allow you to cancel with 30 days' notice. Some plans may have different terms, so please check your specific membership agreement for details."
        },
        {
          question: "Can I bring guests?",
          answer: "Yes, you can bring guests to our space. We ask that you register them at the front desk for security purposes. Guest policies may vary by location and membership plan."
        },
        {
          question: "Are pets allowed?",
          answer: "We have a pet-friendly policy at most locations, but pets must be well-behaved and on a leash. Please check with your specific location for their pet policy and any restrictions."
        },
        {
          question: "Is there a dress code?",
          answer: "We maintain a professional but relaxed dress code. Business casual attire is appropriate. We ask that clothing be clean and professional, respecting the work environment for all members."
        }
      ]
    }
  ]

  return (
    <div ref={faqRef} className="min-h-screen py-16 px-2 sm:px-6 lg:px-8" style={{ backgroundColor: '#F7F5F3' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our workspace solutions
          </p>
        </div>

        <div className="space-y-8">
          {faqData.map((category, categoryIndex) => {
            const iconBackgrounds = [
              'bg-blue-100', // Getting Started
              'bg-green-100', // Membership & Pricing
              'bg-purple-100', // Facilities & Services
              'bg-orange-100' // Policies & Guidelines
            ]
            
            return (
            <div 
              key={categoryIndex} 
              ref={(el) => {
                categoryRefs.current[category.id] = el
              }}
              className="rounded-xl p-4 sm:p-8 w-full"
            >
              <div className="flex items-center mb-8">
                <div className={`mr-4 p-3 rounded-lg ${iconBackgrounds[categoryIndex]}`}>
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-3">
                {category.items.map((item, itemIndex) => {
                  const key = `${categoryIndex}-${itemIndex}`
                  const isOpen = openItems[key]

                  return (
                    <div key={itemIndex} className="bg-white rounded-lg border border-gray-200 w-full">
                      <button
                        onClick={() => toggleItem(categoryIndex, itemIndex)}
                        className="w-full px-4 sm:px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-300 rounded-lg"
                      >
                        <span className="font-bold text-gray-900 pr-4">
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
          )})}
        </div>
      </div>
    </div>
  )
}

export default Faq