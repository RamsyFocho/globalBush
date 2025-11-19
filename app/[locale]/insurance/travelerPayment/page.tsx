'use client'
import React from 'react'
import { useSearchParams } from 'next/navigation'
import StepProgress from '@/components/StepProgress'
import { useStepProgress } from '@/hooks/useStepProgress'
import { MapPin, FileText, User, CreditCard } from 'lucide-react'

const TravelerPayment = () => {
  const searchParams = useSearchParams()

  const initialSteps = [
    {
      id: 1,
      title: 'Your travel',
      status: 'completed' as const,
      description: 'Completed',
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: 2,
      title: 'Your quotation',
      status: 'completed' as const,
      description: 'Completed',
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 3,
      title: 'Your details',
      status: 'completed' as const,
      description: 'Completed',
      icon: <User className="w-4 h-4" />,
    },
    {
      id: 4,
      title: 'Payment',
      status: 'in-progress' as const,
      description: 'In progress',
      icon: <CreditCard className="w-4 h-4" />,
    },
  ]

  const { steps, currentStep } = useStepProgress(initialSteps, 4)

  const planName = searchParams.get('planName') || 'Mutualde Basic'
  const provider = searchParams.get('provider') || 'Mutualde'
  const price = searchParams.get('price') || '25.77'
  const fromCountry = searchParams.get('from') || 'Aland Islands'
  const toCountry = searchParams.get('to') || 'Andorra'
  const departureDate = searchParams.get('departure') || '16/11/2025'
  const returnDate = searchParams.get('returnDate') || '18/11/2025'
  const numberOfTravelers = parseInt(searchParams.get('travellers') || '1')

  return (
    <div className="min-h-screen bg-slate-50 scroll-smooth">
      {/* Progress bar */}
      <StepProgress
        steps={steps}
        currentStep={currentStep}
        className="border-b border-slate-200 sticky top-0 bg-white z-20"
      />

      {/* Main content */}
      <div className="w-full px-6 sm:px-10 lg:px-20 py-10">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Complete Your Payment
            </h1>
            <p className="text-slate-600 text-lg">
              Review your insurance details and complete the payment
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left side */}
            <div className="lg:col-span-2 space-y-8">
              {/* Insurance Summary */}
              <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-slate-900">
                    {provider}
                  </h2>
                  <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                    Visa compliant
                  </span>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                  <h3 className="font-bold text-lg text-slate-800 mb-2">
                    {planName}
                  </h3>
                  <ul className="text-sm text-slate-600 space-y-2">
                    {['Worldwide Coverage', 'No deductible', 'Single trip'].map(
                      (item) => (
                        <li key={item} className="flex items-center">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                          {item}
                        </li>
                      )
                    )}
                    <li className="flex items-center text-blue-600 font-medium">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      IPID + Terms and Conditions
                    </li>
                  </ul>
                </div>
              </div>

              {/* Travel Info */}
              <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-5">
                  Travel Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  {[
                    ['Departure', fromCountry],
                    ['Arrival', toCountry],
                    ['Departure Date', departureDate],
                    ['Return Date', returnDate],
                    [
                      'Travelers',
                      `${numberOfTravelers} ${
                        numberOfTravelers === 1 ? 'traveler' : 'travelers'
                      }`,
                    ],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="font-medium text-slate-600">{label}</p>
                      <p className="text-slate-900 font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coverage */}
              <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Medical Expenses abroad up to €30,000
                </h2>
                <ul className="space-y-3 text-slate-700">
                  {[
                    'Medical Repatriation',
                    '24/7 Travel Assistance',
                    'Covid-19 Coverage',
                    'All epidemics',
                    'Luggage Insurance',
                    'Personal Liability Abroad',
                  ].map((item) => (
                    <li key={item} className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                  <li className="flex items-center text-blue-600 font-medium">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    More guarantees
                  </li>
                </ul>
              </div>
            </div>

            {/* Right side (Payment) */}
            <div className="space-y-8">
              {/* Order Summary */}
              <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 sticky top-6 p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">
                  Order Summary
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Insurance Plan</span>
                    <span className="font-medium">{planName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Travelers</span>
                    <span className="font-medium">{numberOfTravelers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Coverage:</span>
                    <span className="font-medium">
                      {departureDate} - {returnDate}
                    </span>
                  </div>
                  <hr className="my-3 border-slate-200" />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${price}</span>
                  </div>
                </div>
              </div>

              {/* Payment Section */}
              <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">
                  Payment Details
                </h2>

                <div className="mb-6">
                  <h3 className="font-medium text-slate-700 mb-3">
                    Express payment
                  </h3>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-200">
                    Pay with link
                  </button>
                  <p className="text-center text-slate-500 text-sm mt-4">
                    Or pay with card
                  </p>
                </div>

                {/* Card Form */}
                <div className="space-y-4">
                  {[
                    ['Name on card', 'eg. Maria Lost'],
                    ['Card number', '1234 5678 9012 3456'],
                  ].map(([label, placeholder]) => (
                    <div key={label}>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        {label}
                      </label>
                      <input
                        type="text"
                        placeholder={placeholder}
                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                      />
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      ['Valid until', 'MM/YY'],
                      ['CVC', '123'],
                    ].map(([label, placeholder]) => (
                      <div key={label}>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          {label}
                        </label>
                        <input
                          type="text"
                          placeholder={placeholder}
                          className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-purple-600 to-emerald-600 text-white py-3 mt-6 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95">
                  Confirm Payment
                </button>

                <div className="text-center mt-6 pt-6 border-t border-slate-200">
                  <p className="text-sm text-slate-600 mb-4">
                    Guaranteed safe & secure checkout
                  </p>
                  <div className="flex justify-center space-x-3">
                    {['VISA', 'MC', 'PP'].map((brand) => (
                      <div
                        key={brand}
                        className="bg-slate-100 px-3 py-2 rounded-lg font-bold text-slate-800 text-sm"
                      >
                        {brand}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TravelerPayment
