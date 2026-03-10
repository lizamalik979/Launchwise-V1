"use client"

import React, { useEffect } from 'react'
import { UserPlus, CheckCircle, MessageCircle, Gift } from 'lucide-react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const HowItWorks = () => {
  const [activeStep, setActiveStep] = React.useState(0);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    });

    // Progressive activation timer
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Helper function to determine step state
  const getStepState = (index: number) => {
    if (index < activeStep) return 'completed';
    if (index === activeStep) return 'active';
    return 'pending';
  };

  const steps = [
    {
      icon: UserPlus,
      title: "Submit Referral",
      description: "Fill out the referral form with contact details"
    },
    {
      icon: CheckCircle,
      title: "Eligibility Check",
      description: "We verify the referral meets our criteria"
    },
    {
      icon: MessageCircle,
      title: "Launchwise Consultation",
      description: "Our team connects with your referral"
    },
    {
      icon: Gift,
      title: "Earn Rewards",
      description: "Get rewarded when they join Launchwise"
    }
  ]

  return (
    <div className="bg-gray-50 py-16">
      {/* Custom CSS for line drawing animation */}
      <style jsx global>{`
        [data-aos="draw-line"] {
          transform: scaleX(0) !important;
          transform-origin: left center !important;
        }
        
        [data-aos="draw-line"].aos-animate {
          transform: scaleX(1) !important;
        }
        
        .group:hover .group-hover\\:scale-110 {
          transform: scale(1.1);
        }
        
        .group:hover .group-hover\\:translate-y-\\[-2px\\] {
          transform: translateY(-2px);
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-20">
        {/* Header Section */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple steps to start earning rewards through referrals
          </p>
        </div>

        {/* Process Flow */}
        <div className="relative">
          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => {
              const stepState = getStepState(index);
              const isCompleted = stepState === 'completed';
              const isActive = stepState === 'active';
              // const isPending = stepState === 'pending';
              
              return (
                <div 
                  key={index} 
                  className="relative group cursor-pointer"
                  data-aos="fade-up"
                  data-aos-delay={index * 200}
                  onClick={() => setActiveStep(index)}
                >
                  {/* Mobile Layout: Icon on left, content on right */}
                  <div className="flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0">
                    {/* Icon Circle */}
                    <div className={`relative z-10 w-16 h-16 bg-white border-2 rounded-full flex items-center justify-center lg:mb-4 flex-shrink-0 transition-all duration-500 ${
                      isCompleted || isActive
                        ? 'border-[#1FA971] scale-110 shadow-lg shadow-blue-200' 
                        : 'border-gray-300 group-hover:border-[#1FA971] group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-200'
                    }`}>
                      <step.icon className={`w-8 h-8 transition-all duration-500 ${
                        isCompleted || isActive
                          ? 'text-[#1FA971] scale-110' 
                          : 'text-gray-400 group-hover:text-[#1FA971] group-hover:scale-110'
                      }`} />
                      
                      {/* Step Number (Mobile) */}
                      <div className={`lg:hidden absolute -top-1 -right-1 w-6 h-6 text-white rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                        isCompleted || isActive
                          ? 'bg-[#1FA971] scale-110' 
                          : 'bg-gray-400 group-hover:bg-[#1FA971] group-hover:scale-110'
                      }`}>
                        {index + 1}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className={`flex-1 lg:flex-none lg:max-w-48 text-left lg:text-center transition-all duration-500 ${
                      isCompleted || isActive
                        ? 'translate-y-[-2px]' 
                        : 'group-hover:translate-y-[-2px]'
                    }`}>
                      <h3 className={`text-lg font-bold mb-2 transition-colors duration-500 ${
                        isCompleted || isActive
                          ? 'text-[#1FA971]' 
                          : 'text-gray-800 group-hover:text-[#1FA971]'
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Connecting Line (Desktop only, between icons) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 h-0.5 z-0" style={{ width: 'calc(100% + 2rem)' }}>
                      {/* Grey background line - always visible */}
                      <div className="absolute inset-0 bg-gray-300"></div>
                      {/* Blue animated line - scales based on progress */}
                      <div 
                        className="absolute inset-0 bg-[#1FA971] transition-all duration-1000 ease-out" 
                        style={{ 
                          transform: activeStep > index ? 'scaleX(1)' : 'scaleX(0)',
                          transformOrigin: 'left center'
                        }}
                      >                                             
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowItWorks