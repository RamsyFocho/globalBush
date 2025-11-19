import React, { useState } from 'react'

const VisaFaq = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  const faqData = [
    {
      question: 'What does passport ranking mean?',
      answer:
        'Passport ranking refers to the relative strength and global mobility that a passport provides to its holders. It indicates how many countries and territories passport holders can visit without requiring a visa in advance.',
    },
    {
      question: 'What are the different types of passports?',
      answer:
        'There are several types of passports including regular passports for citizens, diplomatic passports for government officials, official/service passports for government business, and emergency/temporary passports issued in urgent situations.',
    },
    {
      question: 'Do I need a passport?',
      answer:
        'Yes, a passport is required for international travel to most countries. It serves as your primary identification document when crossing international borders and is essential for visa applications.',
    },
    {
      question: 'Do I need a visa?',
      answer:
        'Visa requirements depend on your destination, nationality, purpose of visit, and duration of stay. Many countries have visa-free or visa-on-arrival arrangements, while others require advance visa applications.',
    },
    {
      question: 'What is a biometric passport?',
      answer:
        "A biometric passport (or e-passport) contains an electronic chip that stores the holder's biometric information, including facial recognition data, fingerprints, and iris scans. This enhances security and facilitates automated border control.",
    },
    {
      question:
        'Which passports are ranked among the top 10 most powerful in the world?',
      answer:
        'The top 10 most powerful passports typically include countries like Japan, Singapore, Germany, South Korea, Italy, Spain, Finland, Luxembourg, Austria, and Denmark. Rankings may vary slightly between different indices.',
    },
    {
      question:
        'What is the current global ranking of the U.S. passport, and how has it changed compared to previous years?',
      answer:
        'The U.S. passport typically ranks among the top 10 most powerful passports globally, offering visa-free or visa-on-arrival access to numerous countries. Its ranking has remained relatively stable, though it may fluctuate slightly based on changing international relations and visa policies.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            At globalbushtravel.com, you will find answers to some of the most
            frequently asked questions about passport ranking and visas.
          </p>
        </header>

        {/* Intro Section */}
        <section className="bg-white rounded-2xl shadow-lg p-8 mb-10 border-l-4 border-blue-500">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            What are visa-free countries?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Visa-free countries are destinations that allow passport holders to
            enter without obtaining a visa beforehand. The duration of stay and
            permitted activities vary by country and bilateral agreements.
          </p>
        </section>

        {/* FAQ List */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-200 last:border-b-0 transition-colors duration-200 hover:bg-gray-50"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded-lg transition-all duration-200"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4 flex-1">
                  {faq.question}
                </span>
                <span
                  className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'bg-blue-500 text-white transform rotate-180'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <svg
                    className={`w-5 h-5 transition-transform duration-300 ${
                      activeIndex === index ? 'rotate-180' : ''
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
                </span>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeIndex === index
                    ? 'max-h-96 opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-10 text-center">
          <p className="text-gray-600 text-lg">
            Can't find what you're looking for?{' '}
            <a
              href="#"
              className="text-blue-600 hover:text-blue-700 font-semibold underline transition-colors duration-200"
            >
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default VisaFaq
