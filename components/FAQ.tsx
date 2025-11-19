// components/FAQ.tsx
'use client'

import { useState } from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'

const faqs = [
  {
    question: 'How does Global Bush Travel work?',
    answer:
      'Global Bush Travel helps you search, compare, and book flights from hundreds of airlines and travel partners worldwide, giving you the best options at the best prices.',
  },
  {
    question: 'How can I find the cheapest flight using Global Bush Travel?',
    answer:
      'Use our smart search tools and filters to compare prices across multiple airlines and routes. You can also set alerts to track fare drops and grab the lowest deals.',
  },
  {
    question: 'Where should I book a flight to right now?',
    answer:
      'Global Bush Travel offers inspiration tools and travel deals to help you discover trending destinations, seasonal offers, and budget-friendly getaways.',
  },
  {
    question: 'Do I book my flight with Global Bush Travel?',
    answer:
      'Yes. Once you’ve found your perfect flight, Global Bush Travel connects you directly with trusted airlines and travel partners for a secure booking experience.',
  },
  {
    question: 'What happens after I have booked my flight?',
    answer:
      'After booking, you’ll receive a confirmation email from the airline or travel partner with your ticket details and further instructions.',
  },
  {
    question: 'Does Global Bush Travel do hotels too?',
    answer:
      'Yes. We don’t just handle flights—Global Bush Travel also lets you search and book hotels around the world, from budget stays to luxury resorts.',
  },
  {
    question: 'What about car hire?',
    answer:
      'We’ve got you covered there too. Compare and book car rentals easily through Global Bush Travel to make your journey smoother.',
  },
  {
    question: 'What’s a Price Alert?',
    answer:
      'Price Alerts notify you when flight prices change, so you can book at the right time and save money.',
  },
  {
    question: 'Can I book a flexible flight ticket?',
    answer:
      'Yes. Global Bush Travel offers flexible ticket options that allow changes or cancellations, giving you peace of mind if your plans shift.',
  },
  {
    question: 'Can I book flights that emit less CO₂?',
    answer:
      'Absolutely. We provide eco-friendly travel options so you can choose flights with lower carbon emissions and travel more sustainably.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl md:text-4xl font-bold mb-6 text-center lg:text-left">
        Booking flights with Global Bush Travel
      </h2>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b hover:border hover:border-primary border-gray-300 p-2"
          >
            <button
              className="flex  text-sm justify-between items-center w-full md:text-lg text-left font-medium text-gray-800 hover:text-primary"
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              {openIndex === index ? (
                <FaChevronUp className="text-gray-500" />
              ) : (
                <FaChevronDown className="text-gray-500" />
              )}
            </button>
            {openIndex === index && (
              <p className="mt-2 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
