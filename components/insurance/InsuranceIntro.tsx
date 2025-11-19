'use client'

import { useState } from 'react'

const InsuranceIntro = () => {
  const [activeDropdown, setActiveDropdown] = useState('schengen')

  const insuranceProducts = [
    {
      id: 'world-wide',
      title: 'World Wide',
      description:
        "GlobalBush Travel Insurance makes sure you're ready for your world wide visa application with a wide range of compliant visa insurance policies. With our expertise, you can be confident that the policy you purchase meets all world wide Area Agreement requirements, including emergency medical coverage with €30,000 minimum. Our 100% online process with partnerships from top insurance providers worldwide allows you to quickly compare policy options and receive a digital certificate in just a few minutes, ensuring you're protected on every leg of the journey.",
      buttonText: 'Find my insurance now',
    },
    {
      id: 'short-trips',
      title: 'Short trips',
      description:
        'Perfect for quick getaways and weekend vacations. Get comprehensive coverage for short-term travel with flexible options that fit your schedule and destination. Our short trip policies offer protection for medical emergencies, trip cancellations, lost luggage, and more - all with instant digital delivery.',
      buttonText: 'Find my insurance now',
    },
    {
      id: 'annual',
      title: 'Annual multi-trip',
      description:
        "Ideal for frequent travelers. One policy that covers all your trips throughout the year with maximum convenience and cost savings. Whether you're traveling for business or pleasure, our annual multi-trip insurance provides continuous coverage with no need to purchase separate policies for each journey.",
      buttonText: 'Find my insurance now',
    },
  ]

  const toggleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          Travel Insurance for <span className="text-blue-600">everyone</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Whoever you are, wherever you are, we can insure your trip!
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column - Intro Text & Dropdowns */}
        <div className="lg:col-span-7 space-y-8">
          {/* Intro Paragraph */}
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed text-lg">
              GlobalBush Travel Insurance is travel insurance designed for
              everyone, no matter who you are or where you're headed. Our
              current enrolle policies offer peace of mind and protection for
              every service with coverage that adapts to your unique needs and
              destinations - 100% online. Choosing GlobalBush means traveling
              confidently, knowing you're safeguarded every step of the way.
            </p>
          </div>

          {/* Dropdowns Section */}
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Travel insurance for...
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Whoever you are, wherever you are, we can insure your trip!
            </p>

            {/* Dropdown Items */}
            <div className="space-y-4">
              {insuranceProducts.map((product) => (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg bg-white"
                >
                  {/* Dropdown Header */}
                  <button
                    onClick={() => toggleDropdown(product.id)}
                    className="w-full p-6 text-left bg-white hover:bg-gray-50 transition-colors duration-200 flex justify-between items-center group"
                    aria-expanded={activeDropdown === product.id}
                  >
                    <span className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </span>
                    <svg
                      className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${
                        activeDropdown === product.id
                          ? 'rotate-180 text-blue-600'
                          : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Dropdown Content */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      activeDropdown === product.id
                        ? 'max-h-96 opacity-100'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-6 bg-gray-50 border-t border-gray-200">
                      <div className="space-y-6">
                        <p className="text-gray-700 leading-relaxed text-lg">
                          {product.description}
                        </p>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg">
                          {product.buttonText}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
            <div className="aspect-[4/5] lg:aspect-[3/4] bg-gradient-to-br from-blue-50 to-gray-100">
              <img
                src="/images/insurance/happy-couple.png"
                alt="Happy travelers with luggage at airport, protected by comprehensive travel insurance"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Image Badge */}
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
              <div className="text-sm font-semibold text-gray-800">
                ✓ Protected
              </div>
              <div className="text-xs text-gray-600">24/7 Support</div>
            </div>
          </div>

          {/* Stats under image */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">70K+</div>
              <div className="text-sm text-gray-600">Travelers</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">98%</div>
              <div className="text-sm text-gray-600">Approval Rate</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose Our Travel Insurance?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive coverage designed for modern travelers with peace of
            mind guaranteed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Comprehensive Coverage
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Protection for medical emergencies, trip cancellations, lost
              luggage, and more with extensive worldwide coverage.
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Instant Digital Certificate
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Get your insurance documents immediately after purchase with our
              100% online process and instant delivery.
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              24/7 Global Support
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Multilingual assistance available anytime, anywhere in the world
              with our dedicated support team.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InsuranceIntro
