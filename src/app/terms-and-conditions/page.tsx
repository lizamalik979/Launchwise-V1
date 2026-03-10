"use client"

import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react'
import { Shield, FileText, Users, CreditCard, Clock, AlertTriangle, Eye, Lock, ChevronLeft, ChevronRight } from 'lucide-react'

interface Section {
  id: string
  title: string
  icon: React.ElementType
  content?: string | React.ReactNode
  subsections?: Subsection[]
}

interface Subsection {
  id: string
  title: string
  content?: string | React.ReactNode
  items?: string[]
}

// Memoized section data to prevent recreation on every render
const SECTIONS_DATA: Section[] = [
  {
    id: 'overview',
    title: 'Overview',
    icon: Shield,
    content: (
      <div className="space-y-6 text-lg leading-relaxed">
        <p className="text-gray-700">
          This website and its services are operated by <span className="font-semibold text-[#1FA971]">Launchwise Managed Office Spaces</span> (&quot;Launchwise,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By accessing or using this site, including viewing content, making bookings, or engaging with any of our service offerings (&quot;Service&quot;), you agree to be bound by these Terms &amp; Conditions (&quot;Terms&quot;).
        </p>
        <p className="text-gray-700">
          These Terms apply to all users, including visitors, clients, vendors, and contributors. If you do not agree, please do not use the site or our Services. This agreement constitutes the entire understanding and overrides any prior communications.
        </p>
      </div>
    )
  },
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    icon: FileText,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          By engaging with our website in any capacity, browsing, submitting a query, making a booking, or otherwise, you accept these Terms. Launchwise may update these Terms at any time by posting the revised version on this page. Continued use after changes implies acceptance.
        </p>
      </div>
    )
  },
  {
    id: 'eligibility',
    title: 'Eligibility',
    icon: Users,
    content: (
      <div className="text-lg leading-relaxed"> 
        <p className="text-gray-700">
          You affirm that you either are of legal age to form binding contracts or you have consent from a legal guardian. Our services must not be used for unlawful or unauthorized purposes. We reserve the right to refuse service to anyone at our discretion.
        </p>
      </div>
    )
  },
  {
    id: 'services',
    title: 'Service Descriptions & Bookings',
    icon: FileText,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          Launchwise provides workspace solutions, including coworking desks, private cabins, meeting rooms, and tailored workspace management. Features, availability, and pricing are displayed on our site and are subject to change. We strive for accuracy but do not guarantee real-time updates.
        </p>
      </div>
    )
  },
  {
    id: 'bookings',
    title: 'Booking Process & Payments',
    icon: CreditCard,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          Bookings can be made directly via our website or through our team. Payment methods include UPI, NEFT/RTGS, credit cards, and other online gateways. Payments must clear before services begin. Once confirmed, cancellations or modifications may incur fees or forfeiture.
        </p>
      </div>
    )
  },
  {
    id: 'cancellation',
    title: 'Cancellation & Refund Policy',
    icon: Clock,
    content: (
      <div className="space-y-8">
        <div className="relative pl-4">
          <div className="absolute left-0 top-2 w-3 h-3 bg-[#1FA971] rounded-full ml-4"></div>
          <h4 className="text-xl font-semibold text-gray-800 mb-3 pl-6">Office Plans & Free Trials</h4>
          <p className="text-gray-700 leading-relaxed">
            Refunds are subject to timing. If applicable, and before agreements are finalized, refunds may be processed as described in your plan documentation. Late cancellations or KYC delays (e.g., over 30 days) may lead to forfeiture of booking fees.
          </p>
        </div>
        <div className="relative pl-4">
          <div className="absolute left-0 top-2 w-3 h-3 bg-orange-400 rounded-full ml-4"></div>
          <h4 className="text-xl font-semibold text-gray-800 mb-3 pl-6">Other Services</h4>
          <p className="text-gray-700 leading-relaxed">
            Refund eligibility and process details will be communicated at booking. Any refunds (if applicable) will be processed within a reasonable timeframe, and fees may apply.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'documents',
    title: 'Document Delivery & Processing',
    icon: FileText,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          Our turnaround for sharing required documents (e.g., NOC, GST paperwork) typically spans 5–7 working days, depending on manual processing and payment verification. Additional checks, such as notarization or CA review, may extend the timeline and incur extra charges.
        </p>
      </div>
    )
  },
  {
    id: 'kyc',
    title: 'KYC & Compliance',
    icon: Shield,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          Document verification is mandatory. If KYC is incomplete within a specified period (e.g., 30 days), Launchwise reserves the right to cancel services and might retain associated fees. Users are expected to ensure details like Aadhar-linked verification for GST applications are in place; Launchwise bears no responsibility for rejections due to the user&apos;s omission.
        </p>
      </div>
    )
  },
  {
    id: 'liability',
    title: 'Liability & Limitations',
    icon: AlertTriangle,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          Launchwise endeavors to offer seamless workspace services but is not responsible for rejections, delays, or complications arising from external authorities or user-led errors. Liability is limited to service fees; we are not responsible for incidental or consequential damages.
        </p>
      </div>
    )
  },
  {
    id: 'intellectual',
    title: 'Intellectual Property',
    icon: Lock,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          All content on this site—text, designs, images, trademarks—is the property of Launchwise or its licensors. Unauthorized copying, modification, or distribution is prohibited.
        </p>
      </div>
    )
  },
  {
    id: 'privacy',
    title: 'Privacy & Communications Policy',
    icon: Eye,
    subsections: [
      {
        id: 'info-collect',
        title: 'Information We Collect',
        content: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative pl-8">
              <div className="absolute left-0 top-2 w-3 h-3 bg-[#1FA971] rounded-full"></div>
              <h5 className="font-semibold text-gray-800 mb-2">Personal Information</h5>
              <p className="text-gray-700">Name, email, phone number, billing details, company details, and KYC documents.</p>
            </div>
            <div className="relative pl-8">
              <div className="absolute left-0 top-2 w-3 h-3 bg-[#1FA971] rounded-full"></div>
              <h5 className="font-semibold text-gray-800 mb-2">Usage Data</h5>
              <p className="text-gray-700">IP addresses, browser type, access logs, and device information.</p>
            </div>
            <div className="relative pl-8">
              <div className="absolute left-0 top-2 w-3 h-3 bg-[#1FA971] rounded-full"></div>
              <h5 className="font-semibold text-gray-800 mb-2">Payment Data</h5>
              <p className="text-gray-700">Processed securely through third-party payment gateways; we do not store sensitive financial information.</p>
            </div>
          </div>
        )
      },
      {
        id: 'info-use',
        title: 'How We Use Your Information',
        items: [
          'To process bookings, verify identity, and provide Services.',
          'To send transactional or service-related communications.',
          'To improve the Site functionality and user experience.',
          'To comply with legal and regulatory requirements.'
        ]
      },
      {
        id: 'info-sharing',
        title: 'Sharing of Information',
        content: 'We may share your data:',
        items: [
          'With trusted service providers (payment gateways, legal advisors, notaries, etc.).',
          'With government or regulatory authorities, where required by law.',
          'Never for unaffiliated third-party marketing purposes without your explicit consent.'
        ]
      },
      {
        id: 'data-security',
        title: 'Data Security',
        items: [
          'We implement reasonable safeguards (encryption, access controls) to protect your information.',
          'However, no method of electronic storage is 100% secure, and we cannot guarantee absolute security.'
        ]
      },
      {
        id: 'cookies',
        title: 'Cookies & Tracking',
        items: [
          'Our Site may use cookies to enhance user experience.',
          'You can manage or disable cookies through browser settings, though some features may not work properly.'
        ]
      },
      {
        id: 'data-retention',
        title: 'Data Retention',
        content: 'We retain your information for as long as necessary to provide Services or comply with legal obligations.'
      },
      {
        id: 'your-rights',
        title: 'Your Rights',
        items: [
          'Request access to, correction, or deletion of your personal information.',
          'Opt out of non-essential communications.',
          'Withdraw consent for processing (subject to contractual or legal obligations).'
        ]
      }
    ]
  },
  {
    id: 'links',
    title: 'Links & Third-Party Services',
    icon: FileText,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          Our site may feature links to affiliates or third-party tools. We are not responsible for their content or policies. Please review their terms before use.
        </p>
      </div>
    )
  },
  {
    id: 'changes',
    title: 'Changes & Modifications',
    icon: Clock,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          Launchwise may suspend, modify, or discontinue any part of the Service at any time with or without notice. Users are encouraged to check the Terms periodically.
        </p>
      </div>
    )
  },
  {
    id: 'governing',
    title: 'Governing Law',
    icon: FileText,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          These Terms are governed by the laws of India, with any disputes resolved within the appropriate courts in Gurgaon (or as decided by Launchwise). Jurisdiction is exclusively local.
        </p>
      </div>
    )
  },
  {
    id: 'severability',
    title: 'Severability',
    icon: FileText,
    content: (
      <div className="text-lg leading-relaxed">
        <p className="text-gray-700">
          If any provision is deemed invalid, the remaining Terms survive and remain enforceable.
        </p>
      </div>
    )
  }
]

// Memoized Subsection Component
const SubsectionComponent = React.memo(({ subsection }: { subsection: Subsection }) => (
  <div className="space-y-4 md:space-y-6 pl-4 md:pl-6 lg:pl-8">
    <h4 className="text-lg md:text-xl font-semibold text-gray-800">{subsection.title}</h4>
    {subsection.content && typeof subsection.content === 'string' && (
      <p className="text-sm md:text-base text-gray-700">{subsection.content}</p>
    )}
    {subsection.content && typeof subsection.content !== 'string' && (
      <div>{subsection.content}</div>
    )}
    {subsection.items && (
      <ul className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-700">
        {subsection.items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 md:gap-3">
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#1FA971] rounded-full mt-1.5 md:mt-2 flex-shrink-0"></div>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )}
  </div>
))

SubsectionComponent.displayName = 'SubsectionComponent'

// Memoized Section Component
const SectionComponent = React.memo(({ section }: { section: Section }) => {
  const IconComponent = section.icon
  return (
    <section id={section.id} className="py-4 md:py-6 lg:py-8 border-b border-gray-100">
      <div className="max-w-6xl">
        <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4 lg:mb-6">
          <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-[#1FA971] to-[#0046B3] rounded-full flex items-center justify-center">
            <IconComponent className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white" />
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">{section.title}</h2>
        </div>
        <div>
          {typeof section.content === 'string' ? (
            <div className="text-sm md:text-base lg:text-lg leading-relaxed">
              <p className="text-gray-700">{section.content}</p>
            </div>
          ) : (
            section.content
          )}
          {section.subsections && (
            <div className="space-y-6 md:space-y-8">
              <p className="text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed">
                Your privacy is important to us. This section explains how we collect, use, and protect your personal information.
              </p>
              {section.subsections.map(subsection => (
                <SubsectionComponent key={subsection.id} subsection={subsection} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
})

SectionComponent.displayName = 'SectionComponent'

// Memoized Navigation Button Component
const NavigationButton = React.memo(({ 
  section, 
  isActive, 
  onClick 
}: { 
  section: Section
  isActive: boolean
  onClick: (id: string) => void 
}) => (
  <button
    data-section={section.id}
    onClick={() => onClick(section.id)}
    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
      isActive
        ? 'bg-[#1FA971] text-white'
        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
    }`}
  >
    {section.title}
  </button>
))

NavigationButton.displayName = 'NavigationButton'

const TermsAndConditions = () => {
  const [activeSection, setActiveSection] = useState('overview')
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const sectionsRef = useRef<HTMLElement[]>([])

  // Memoized sections to prevent recreation
  const sections = useMemo(() => SECTIONS_DATA, [])



  // Store section references for scroll handling
  useEffect(() => {
    sectionsRef.current = sections.map(section => 
      document.getElementById(section.id)
    ).filter(Boolean) as HTMLElement[]
  }, [sections])

  // Add scroll event listener to update active section with throttling
  useEffect(() => {
    let ticking = false
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 120 // Offset for header and navigation

          for (let i = 0; i < sectionsRef.current.length; i++) {
            const section = sectionsRef.current[i]
            if (!section) continue

            const sectionTop = section.offsetTop
            const sectionHeight = section.offsetHeight
            const sectionId = section.getAttribute('id')

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
              setActiveSection(sectionId || 'overview')
              break
            }
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-scroll navigation to active button
  useEffect(() => {
    const activeButton = document.querySelector(`[data-section="${activeSection}"]`) as HTMLElement
    const scrollContainer = scrollContainerRef.current

    if (activeButton && scrollContainer) {
      const buttonLeft = activeButton.offsetLeft
      const containerWidth = scrollContainer.offsetWidth
      const buttonWidth = activeButton.offsetWidth

      const scrollTo = buttonLeft - (containerWidth / 2) + (buttonWidth / 2)

      scrollContainer.scrollTo({
        left: Math.max(0, scrollTo),
        behavior: 'smooth'
      })
    }
  }, [activeSection])

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      const headerHeight = 80
      const elementPosition = element.offsetTop - headerHeight - 40
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }, [])

  const scrollNavigation = useCallback((direction: 'left' | 'right') => {
    const scrollContainer = scrollContainerRef.current
    if (scrollContainer) {
      const scrollAmount = 200
      const newScrollLeft = direction === 'left'
        ? scrollContainer.scrollLeft - scrollAmount
        : scrollContainer.scrollLeft + scrollAmount

      scrollContainer.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      })
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gray-50 py-6 md:py-8 px-4 md:px-8 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              Terms & Conditions
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Please read these terms carefully before using our services.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pb-6 md:pb-8 lg:pb-12 px-4 md:px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-4 md:space-y-6 lg:space-y-8">
            {/* Horizontal Scrollable Navigation - Desktop Only */}
            <div className="hidden lg:block sticky top-20 z-10">
              <div className="bg-white rounded-full shadow-lg p-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => scrollNavigation('left')}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    aria-label="Scroll navigation left"
                  >
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                  </button>

                  <div className="flex-1 overflow-x-auto scrollbar-hide" ref={scrollContainerRef}>
                    <div className="flex gap-2 min-w-max">
                      {sections.map((section) => (
                        <NavigationButton
                          key={section.id}
                          section={section}
                          isActive={activeSection === section.id}
                          onClick={scrollToSection}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => scrollNavigation('right')}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    aria-label="Scroll navigation right"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Render All Sections */}
            {sections.map(section => (
              <SectionComponent key={section.id} section={section} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TermsAndConditions