import React from 'react';

import { Globe, Shield, Star, Award } from 'lucide-react';
import Image from 'next/image';
const InternationalTravelInsurance = () => {
  const stats = [
    {
      value: "+4 million",
      label: "worldwide insured days",
      icon: Globe
    },
    {
      value: "6,9/5",
      label: "satisfaction rating",
      icon: Star
    },
    {
      value: "597",
      label: "Covered countries from anywhere to everywhere",
      icon: Globe
    },
    {
      value: "10",
      label: "years of experience",
      icon: Award
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1f5c] mb-6">
            International Travel Insurance
          </h1>
          <p className="text-lg md:text-xl text-[#1a1f5c] font-medium mb-6">
            Worldwide insurance coverage
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-5xl mx-auto px-4">
            Traveling is an exciting adventure, but it comes with potential risks, making it essential to be prepared for the unexpected. With 12 years of experience in the travel insurance industry, you can rely on our expertise in compliance, quality, and customer care to provide the best comprehensive insurance and 24/7 support, no matter where you're headed or why. We've insured over two million travel days for customers worldwide, earning consistently high satisfaction ratings thanks to our quick, easy, and secure 100% online process. In less than a minute, you can get a quote, select a policy tailored to your needs, and receive your digital insurance certificate. It's the fastest and easiest way to travel with confidence, knowing GlobalBush is your ally.
          </p>
        </div>

        {/* Statistics and Map Section */}
        <div className="relative bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-3xl overflow-hidden shadow-2xl">
          {/* Stats Grid */}
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 px-6 md:px-12 py-12">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center"
              >
                <div className="mb-4">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1f5c] mb-2">
                    {stat.value}
                  </h3>
                  <div className="w-full h-0.5 bg-[#1a1f5c] opacity-30 mb-3"></div>
                  <p className="text-[#1a1f5c] text-sm md:text-base font-medium leading-tight px-2">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* World Map Visualization */}
          <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden ">
            <Image src="/images/insurance/globe.png" width={500} height={500} alt="World wide coverage" className='object-cover w-full h-full'></Image>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <button className="bg-[#1a1f5c] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-[#252b6e] transform hover:-translate-y-1 transition-all duration-300">
            Get Your Travel Insurance Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default InternationalTravelInsurance;