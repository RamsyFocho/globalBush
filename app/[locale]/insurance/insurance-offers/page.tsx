'use client'
import React, { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import StepProgress from '@/components/StepProgress'
import { useStepProgress } from '@/hooks/useStepProgress'
import { MapPin, FileText, User, CreditCard } from 'lucide-react'

interface InsurancePlan {
  id: number
  provider: string
  planName: string
  rating: string
  review: string
  features: string[]
  coverage: string[]
  price: string
  duration: string
  specialOffer: string
}

const TravelInsurancePage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Initialize steps with icons for the insurance flow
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
      status: 'in-progress' as const,
      description: 'In progress',
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 3,
      title: 'Your details',
      status: 'not-started' as const,
      icon: <User className="w-4 h-4" />,
    },
    {
      id: 4,
      title: 'Payment',
      status: 'not-started' as const,
      icon: <CreditCard className="w-4 h-4" />,
    },
  ]

  const { steps, currentStep } = useStepProgress(initialSteps, 2)

  // Get search parameters from URL
  const fromCountry = searchParams.get('from') || 'Cameroon'
  const toCountry = searchParams.get('to') || 'Albania'
  const departureDate = searchParams.get('departure') || '2025-11-17'
  const returnDate = searchParams.get('returnDate') || '2025-11-18'
  const travelers = parseInt(searchParams.get('travellers') || '1')

  const [selectedFilters, setSelectedFilters] = useState<Set<string>>(new Set())
  const [sortBy, setSortBy] = useState('price-low')

  const insurancePlans: InsurancePlan[] = [
    {
      id: 1,
      provider: 'Mutualde',
      planName: 'BASIC LITE',
      rating: '9.9',
      review:
        'Great and super prompt support from the teams, really appreciated the award.',
      features: [
        'Visa compliant',
        'Worldwide Coverage',
        'Deductible: €30',
        'Single trip',
      ],
      coverage: [
        'Medical Expenses abroad up to €30,000',
        'Medical Repatriation',
        '24/7 Travel Assistance',
        'Covid-19',
        'Luggage Insurance',
        'Personal Liability Abroad',
        'More guarantees',
      ],
      price: '$12.85',
      duration: '2 days',
      specialOffer: 'Refund in case of visa refusal',
    },
    {
      id: 2,
      provider: 'Mutualde',
      planName: 'BASIC',
      rating: '9.9',
      review:
        'Great and super prompt support from the teams, really appreciated the award.',
      features: [
        'Visa compliant',
        'Worldwide Coverage',
        'No deductible',
        'Single trip',
      ],
      coverage: [
        'Medical Expenses abroad up to €30,000',
        'Medical Repatriation',
        '24/7 Travel Assistance',
        'Covid-19',
        'Luggage Insurance',
        'Personal Liability Abroad',
        'More guarantees',
      ],
      price: '$25.71',
      duration: '2 days',
      specialOffer: 'Refund in case of visa refusal',
    },
    {
      id: 3,
      provider: 'IMPACT',
      planName: 'COMPREHENSIVE',
      rating: '9.9',
      review:
        'Great and super prompt support from the teams, really appreciated the award.',
      features: [
        'Visa compliant',
        'Worldwide Coverage',
        'No deductible',
        'Single trip',
      ],
      coverage: [
        'Medical Expenses abroad up to €100,000',
        'Medical Repatriation',
        '24/7 Travel Assistance',
        'Covid-19 Coverage',
        'Trip Cancellation',
        'Lost Luggage Protection',
        'More guarantees',
      ],
      price: '$34.27',
      duration: '2 days',
      specialOffer: 'IPID + Terms and Conditions',
    },
  ]

  const medicalExpenseFilters = [
    { id: 'med-30k', label: '30000 €', checked: true },
    { id: 'med-100k', label: '100000 €', checked: false },
  ]

  const popularFilters = [
    { id: 'no-deductible', label: 'No-deductible (excess)' },
    { id: 'moderate', label: 'Moderate coverage' },
    { id: 'schengen', label: 'Schengen compliant' },
    { id: 'comprehensive', label: 'Comprehensive' },
    { id: 'covid', label: 'Covid-19' },
    { id: 'annual', label: 'Annual' },
    { id: 'worldwide', label: 'Worldwide' },
  ]

  const additionalFilters = [
    { id: 'liability', label: 'Personal Liability Abroad' },
    { id: 'sports', label: 'Sports' },
    { id: 'travelers', label: 'Travelers' },
  ]

  const insurers = [{ id: 'nutvaqic', label: 'NUTVAQIC' }]

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  // FIXED: Function to handle insurance selection - routes to travelerForm
  const handleSelectInsurance = (plan: InsurancePlan) => {
    // Create query parameters with consistent naming
    const queryParams = new URLSearchParams({
      // Original search parameters
      from: fromCountry,
      to: toCountry,
      departure: departureDate,
      returnDate: returnDate,
      travellers: travelers.toString(), // Consistent spelling
      // Selected insurance plan details
      planId: plan.id.toString(), // Fixed parameter name (was 'pland')
      provider: plan.provider,
      planName: plan.planName,
      price: plan.price.replace('$', ''),
      coverage: plan.coverage.join('|'),
      features: plan.features.join('|'),
      specialOffer: plan.specialOffer,
    }).toString()

    router.push(`/insurance/travelerForm?${queryParams}`)
  }

  // FIXED: Function to handle search modification
  const handleModifySearch = () => {
    // You might want to route back to the search form
    router.push('/insurance') // or wherever your search form is located
  }

  // Toggle filter selection
  const toggleFilter = (filterId: string) => {
    setSelectedFilters((prev) => {
      const newFilters = new Set(prev)
      if (newFilters.has(filterId)) {
        newFilters.delete(filterId)
      } else {
        newFilters.add(filterId)
      }
      return newFilters
    })
  }

  // Sort insurance plans
  const getSortedPlans = () => {
    const plans = [...insurancePlans]

    switch (sortBy) {
      case 'price-low':
        return plans.sort(
          (a, b) =>
            parseFloat(a.price.replace('$', '')) -
            parseFloat(b.price.replace('$', ''))
        )
      case 'price-high':
        return plans.sort(
          (a, b) =>
            parseFloat(b.price.replace('$', '')) -
            parseFloat(a.price.replace('$', ''))
        )
      case 'coverage':
        return plans.sort((a, b) => b.coverage.length - a.coverage.length)
      default:
        return plans
    }
  }

  const sortedPlans = getSortedPlans()

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Elegant Step Progress Component */}
      <StepProgress
        steps={steps}
        currentStep={currentStep}
        className="border-b border-slate-200"
      />

      {/* Main Content */}
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Search Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-full">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">
                  Your Search Results
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-slate-600 mb-2 font-medium">
                      Departure country
                    </p>
                    <p className="font-semibold text-lg text-slate-900">
                      {fromCountry}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-2 font-medium">
                      Arrival country
                    </p>
                    <p className="font-semibold text-lg text-slate-900">
                      {toCountry}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-2 font-medium">
                      Departure date
                    </p>
                    <p className="font-semibold text-lg text-slate-900">
                      {formatDate(departureDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-2 font-medium">
                      Return date
                    </p>
                    <p className="font-semibold text-lg text-slate-900">
                      {formatDate(returnDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-2 font-medium">
                      Travelers
                    </p>
                    <p className="font-semibold text-lg text-slate-900">
                      {travelers} {travelers === 1 ? 'traveler' : 'travelers'}
                    </p>
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleModifySearch}
                      className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all duration-200 text-sm font-semibold shadow-md hover:shadow-lg"
                    >
                      Modify Search
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-600">
                {fromCountry} → {toCountry}, {formatDate(departureDate)} -{' '}
                {formatDate(returnDate)}, {travelers}{' '}
                {travelers === 1 ? 'traveler' : 'travelers'}
              </p>
              <p className="text-lg font-semibold text-slate-900 mt-2">
                {insurancePlans.length} insurance plans available • From{' '}
                {insurancePlans[0]?.price}
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 sticky top-6">
                <h2 className="text-xl font-bold text-slate-900 mb-6">
                  Filters
                </h2>

                {/* Medical Expenses */}
                <div className="mb-6">
                  <h3 className="font-semibold text-slate-900 mb-4 text-lg">
                    Medical Expenses
                  </h3>
                  <div className="space-y-3">
                    {medicalExpenseFilters.map((filter) => (
                      <div key={filter.id} className="flex items-center">
                        <input
                          type="checkbox"
                          id={filter.id}
                          checked={selectedFilters.has(filter.id)}
                          onChange={() => toggleFilter(filter.id)}
                          className="h-5 w-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        />
                        <label
                          htmlFor={filter.id}
                          className="ml-3 text-sm font-medium text-slate-700 cursor-pointer"
                        >
                          {filter.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popular Filters */}
                <div className="mb-6">
                  <h3 className="font-semibold text-slate-900 mb-4 text-lg">
                    Popular Filters
                  </h3>
                  <div className="space-y-3">
                    {popularFilters.map((filter) => (
                      <div key={filter.id} className="flex items-center">
                        <input
                          type="checkbox"
                          id={filter.id}
                          checked={selectedFilters.has(filter.id)}
                          onChange={() => toggleFilter(filter.id)}
                          className="h-5 w-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        />
                        <label
                          htmlFor={filter.id}
                          className="ml-3 text-sm font-medium text-slate-700 cursor-pointer"
                        >
                          {filter.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Filters */}
                <div className="mb-6">
                  <h3 className="font-semibold text-slate-900 mb-4 text-lg">
                    Additional Coverage
                  </h3>
                  <div className="space-y-3">
                    {additionalFilters.map((filter) => (
                      <div key={filter.id} className="flex items-center">
                        <input
                          type="checkbox"
                          id={filter.id}
                          checked={selectedFilters.has(filter.id)}
                          onChange={() => toggleFilter(filter.id)}
                          className="h-5 w-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        />
                        <label
                          htmlFor={filter.id}
                          className="ml-3 text-sm font-medium text-slate-700 cursor-pointer"
                        >
                          {filter.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Insurers */}
                <div className="pt-6 border-t border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-4 text-lg">
                    Insurance Providers
                  </h3>
                  <div className="space-y-3">
                    {insurers.map((insurer) => (
                      <div key={insurer.id} className="flex items-center">
                        <input
                          type="checkbox"
                          id={insurer.id}
                          checked={selectedFilters.has(insurer.id)}
                          onChange={() => toggleFilter(insurer.id)}
                          className="h-5 w-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        />
                        <label
                          htmlFor={insurer.id}
                          className="ml-3 text-sm font-medium text-slate-700 cursor-pointer"
                        >
                          {insurer.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clear Filters Button */}
                {selectedFilters.size > 0 && (
                  <button
                    onClick={() => setSelectedFilters(new Set())}
                    className="w-full mt-6 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>

            {/* Insurance Plans */}
            <div className="lg:w-3/4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-300">
                    USD ($)
                  </span>
                  <span className="text-sm text-slate-600">
                    Showing {sortedPlans.length} plans
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-slate-600">
                    Sort by:
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm border-2 border-slate-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white font-medium"
                  >
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="coverage">Coverage Amount</option>
                  </select>
                </div>
              </div>

              <div className="space-y-6">
                {sortedPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <div className="p-6">
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Left Content */}
                        <div className="flex-1">
                          {/* Provider and Rating */}
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-4">
                            <div className="flex items-center space-x-3">
                              <span className="font-bold text-slate-900 text-xl">
                                {plan.provider}
                              </span>
                              <span className="text-xl font-extrabold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                                {plan.planName}
                              </span>
                            </div>

                            {/* Trust Rating */}
                            <div className="text-right">
                              <div className="flex items-center justify-end space-x-2">
                                <span className="text-sm font-semibold text-slate-900">
                                  Trust Score
                                </span>
                                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold text-lg">
                                  {plan.rating}
                                </div>
                              </div>
                              <p className="text-sm text-slate-600 mt-2 max-w-xs ml-auto">
                                "{plan.review}"
                              </p>
                            </div>
                          </div>

                          {/* Features */}
                          <div className="mb-6 flex flex-wrap gap-3">
                            {plan.features.map((feature, index) => (
                              <span
                                key={index}
                                className="inline-block bg-slate-100 text-slate-700 text-sm font-medium px-4 py-2 rounded-full border border-slate-300"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>

                          {/* Coverage Details */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            {plan.coverage.map((item, index) => (
                              <div key={index} className="flex items-start">
                                <svg
                                  className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                <span className="text-sm text-slate-700 font-medium">
                                  {item}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Special Offer */}
                          {plan.specialOffer && (
                            <div className="mt-6 pt-4 border-t border-slate-200">
                              <div className="flex items-center text-sm font-bold text-blue-600 bg-blue-50 px-4 py-3 rounded-xl">
                                <svg
                                  className="h-5 w-5 mr-3"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                {plan.specialOffer}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Right Side - Price and Action */}
                        <div className="lg:w-64 flex-shrink-0">
                          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                            <div className="text-center">
                              <div className="text-3xl font-bold text-slate-900 mb-2">
                                {plan.price}
                              </div>
                              <div className="text-sm text-slate-600 mb-6 font-medium">
                                Total for {travelers}{' '}
                                {travelers === 1 ? 'traveler' : 'travelers'}
                                <br />
                                <span className="text-xs">
                                  Coverage: {plan.duration}
                                </span>
                              </div>
                              <button
                                onClick={() => handleSelectInsurance(plan)}
                                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-4 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-bold text-sm mb-4 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                              >
                                SELECT THIS INSURANCE
                              </button>
                              {plan.specialOffer &&
                                plan.specialOffer.includes('Refund') && (
                                  <div className="text-xs text-blue-600 font-semibold">
                                    ✅ Refund in case of visa refusal
                                  </div>
                                )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TravelInsurancePage
