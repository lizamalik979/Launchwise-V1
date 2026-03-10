"use client"
import React, { useState, useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const locations = [
  {
    name: "Golf Course Road Extension",
    distance: "2km Away"
  },
  {
    name: "NH -8 Highway",
    distance: "5km Away"
  },
  {
    name: "Huda City Centre Metro Station",
    distance: "6km Away"
  },
  {
    name: "Indira Gandhi International Airport",
    distance: "22km Away"
  },
  {
    name: "Medanta -The Medicity Hospital",
    distance: "7km Away"
  },
  {
    name: "St. Xavier High School",
    distance: "1km Away"
  }
];

const PrimeLocation = () => {
  const [showFullDisclaimer, setShowFullDisclaimer] = useState(false);

  const fullDisclaimer = "The contents, information, images, visuals or sketches, computer generated images including landscaping on the website are merely representative images or artistic renderings for general informational purposes only, unless specifically claimed to be actual photograph. The maps/floor plans/layouts are not drawn to any particular scale, and are subject to change without prior notice. The developer reserves the right to make any changes in the project without prior notice.";

  const truncatedDisclaimer = fullDisclaimer.substring(0, 250) + "...";

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out',
      once: true
    });
  }, []);

  return (
    <div className="bg-white py-8 md:py-16 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#242424]  text-xl md:text-3xl text-left md:text-center font-bold mb-4" data-aos="fade-up">
            Prime Location
          </h2>
          <p className="text-gray-600 text-sm md:text-lg text-left md:text-center" data-aos="fade-up">
            Strategically positioned with unmatched connectivity to key business and cultural hubs.
          </p>
        </div>

        {/* Content Container */}
        <div className="flex flex-col">
          {/* Map Container with Locations Overlay */}
          <div className="relative w-full h-[300px] md:h-[354px] rounded-2xl overflow-hidden" data-aos="fade-up">
            {/* Google Maps Embed */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.2233913121413!2d77.0559168!3d28.4057165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d232feac73921%3A0xf89506df3431ebf!2sM3M%20IFC!5e0!3m2!1sen!2sin!4v1703491234567!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="M3M IFC Location"
              className="rounded-2xl"
            ></iframe>
          </div>
          {/* Locations Card Overlay */}
          <div className=" bg-[#FBFBFB] rounded-2xl py-6 px-8 w-[100%]">
            <h3 className='text-xl md:text-2xl font-bold text-gray-900 mb-4'>
              Connected Landmarks
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-6">

              {locations.map((location, index) => (
                <div key={index} className="text-left h-[70px] flex flex-col justify-between" data-aos="fade-up" data-aos-delay={index * 100}>
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                    {location.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {location.distance}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Corporate Office
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                41st Floor, Tower-1, M3M International Financial Center, Sector-66, Golf Course Road (Extn.), Gurugram-122101, Haryana, India.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Building Hours
              </h3>
              <div className="text-gray-600 text-sm leading-relaxed">
                <p>Monday - Friday: 6:00AM-10:00PM</p>
                <p>Weekend: 8:00AM - 6:00PM</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Contact Information
              </h3>
              <div className="text-gray-600 text-sm leading-relaxed">
                <p>Phone: 99999 99999</p>
                <p>Email: Launchwise@gmail.com</p>
              </div>
            </div>
          </div> */}

          {/* Disclaimer */}
          <div className="text-xs text-gray-500 mb-10 md:mb-0 mt-10" data-aos="fade-up">
            <strong className="font-semibold">DISCLAIMER:</strong> {showFullDisclaimer ? fullDisclaimer : truncatedDisclaimer}
            <button
              className="text-blue-600 hover:underline ml-1"
              onClick={() => setShowFullDisclaimer(!showFullDisclaimer)}
            >
              {showFullDisclaimer ? 'Read Less' : 'Read More'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrimeLocation