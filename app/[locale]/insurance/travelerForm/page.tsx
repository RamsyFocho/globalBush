'use client'
import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  User,
  Calendar,
  MapPin,
  FileText,
  Shield,
  MapPin as TravelIcon,
  FileText as QuoteIcon,
  CreditCard,
} from 'lucide-react'
import StepProgress from '@/components/StepProgress'
import { useStepProgress } from '@/hooks/useStepProgress'

interface TravelerFormData {
  firstName: string
  lastName: string
  city: string
  country: string
  phone: string
  email: string
  alternateEmail: string
  passportNumber: string
  nationality: string
  dateOfBirth: {
    day: string
    month: string
    year: string
  }
}

const TravelerDetailsForm = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const numberOfTravelers = parseInt(searchParams.get('travellers') || '1')

  // Initialize steps with icons for the traveler details form
  const initialSteps = [
    {
      id: 1,
      title: 'Your travel',
      status: 'completed' as const,
      description: 'Completed',
      icon: <TravelIcon className="w-4 h-4" />,
    },
    {
      id: 2,
      title: 'Your quotation',
      status: 'completed' as const,
      description: 'Completed',
      icon: <QuoteIcon className="w-4 h-4" />,
    },
    {
      id: 3,
      title: 'Your details',
      status: 'in-progress' as const,
      description: 'In progress',
      icon: <User className="w-4 h-4" />,
    },
    {
      id: 4,
      title: 'Payment',
      status: 'not-started' as const,
      icon: <CreditCard className="w-4 h-4" />,
    },
  ]

  const { steps, currentStep } = useStepProgress(initialSteps, 3)

  const [travelers, setTravelers] = useState<TravelerFormData[]>([])
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [acceptMarketing, setAcceptMarketing] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Initialize form data based on number of travelers
  useEffect(() => {
    const initialTravelers = Array(numberOfTravelers)
      .fill(null)
      .map(() => ({
        firstName: '',
        lastName: '',
        city: '',
        country: '',
        phone: '',
        email: '',
        alternateEmail: '',
        passportNumber: '',
        nationality: '',
        dateOfBirth: {
          day: '',
          month: '',
          year: '',
        },
      }))
    setTravelers(initialTravelers)
  }, [numberOfTravelers])

  const updateTraveler = (
    index: number,
    field: string,
    value: string | object
  ) => {
    setTravelers((prev) =>
      prev.map((traveler, i) =>
        i === index
          ? typeof value === 'string'
            ? { ...traveler, [field]: value }
            : { ...traveler, ...value }
          : traveler
      )
    )
  }

  const updateDateOfBirth = (
    index: number,
    field: 'day' | 'month' | 'year',
    value: string
  ) => {
    setTravelers((prev) =>
      prev.map((traveler, i) =>
        i === index
          ? {
              ...traveler,
              dateOfBirth: {
                ...traveler.dateOfBirth,
                [field]: value,
              },
            }
          : traveler
      )
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!acceptTerms) {
      alert('Please accept the terms and conditions to continue.')
      return
    }

    // Validate all required fields
    const isFormValid = travelers.every(
      (traveler) =>
        traveler.firstName.trim() !== '' &&
        traveler.lastName.trim() !== '' &&
        traveler.city.trim() !== '' &&
        traveler.country.trim() !== '' &&
        traveler.email.trim() !== '' &&
        traveler.passportNumber.trim() !== '' &&
        traveler.nationality.trim() !== '' &&
        traveler.dateOfBirth.day !== '' &&
        traveler.dateOfBirth.month !== '' &&
        traveler.dateOfBirth.year !== ''
    )

    if (!isFormValid) {
      alert('Please fill in all required fields for all travelers.')
      return
    }

    setIsSubmitting(true)

    try {
      // Prepare data to pass to payment page
      const formData = {
        travelers,
        insuranceDetails: {
          plan: searchParams.get('planName') || 'MUTUADE BASIC',
          provider: searchParams.get('provider') || 'Mutualde',
          price: searchParams.get('price') || '257.76',
          from: searchParams.get('from') || 'Aland Islands',
          to: searchParams.get('to') || 'Andorra',
          departure: searchParams.get('departure') || '16/11/2025',
          returnDate: searchParams.get('returnDate') || '18/11/2025',
          numberOfTravelers,
        },
        acceptMarketing,
      }

      // Create query parameters for payment page
      const paymentParams = new URLSearchParams({
        // Pass all original search parameters
        ...Object.fromEntries(searchParams.entries()),
        // Add traveler count
        travellers: numberOfTravelers.toString(),
        // Add form submission data (you might want to encode this differently for large data)
        formData: JSON.stringify(formData),
      })

      // Route to payment page
      router.push(`/insurance/travelerPayment?${paymentParams.toString()}`)
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error processing your request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Mock countries for dropdown
  const countries = [
    'United States',
    'Canada',
    'United Kingdom',
    'France',
    'Germany',
    'Italy',
    'Spain',
    'Australia',
    'Japan',
    'Singapore',
  ]

  // Months for date of birth
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  // Days (1-31)
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString())

  // Years (1900-current year)
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) =>
    (currentYear - i).toString()
  )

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
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">
              Traveler Details
            </h1>
            <p className="text-lg text-slate-600">
              Please provide details for all {numberOfTravelers} traveler
              {numberOfTravelers > 1 ? 's' : ''}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Traveler Forms */}
            {travelers.map((traveler, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
                  <User className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-xl font-semibold text-slate-900">
                    Traveler details {index + 1}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      First name (Given Names)*
                    </label>
                    <input
                      type="text"
                      required
                      value={traveler.firstName}
                      onChange={(e) =>
                        updateTraveler(index, 'firstName', e.target.value)
                      }
                      className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-200"
                      placeholder="Enter first name"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Last name (Surname)*
                    </label>
                    <input
                      type="text"
                      required
                      value={traveler.lastName}
                      onChange={(e) =>
                        updateTraveler(index, 'lastName', e.target.value)
                      }
                      className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-200"
                      placeholder="Enter last name"
                    />
                  </div>

                  {/* City of Residence */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      City of residence*
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        required
                        value={traveler.city}
                        onChange={(e) =>
                          updateTraveler(index, 'city', e.target.value)
                        }
                        className="w-full border-2 border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-200"
                        placeholder="Enter city"
                      />
                    </div>
                  </div>

                  {/* Country of Residence */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Country of residence*
                    </label>
                    <select
                      required
                      value={traveler.country}
                      onChange={(e) =>
                        updateTraveler(index, 'country', e.target.value)
                      }
                      className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 appearance-none bg-white"
                    >
                      <option value="">Select country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={traveler.phone}
                      onChange={(e) =>
                        updateTraveler(index, 'phone', e.target.value)
                      }
                      className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-200"
                      placeholder="+358 41 2345678"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email*
                    </label>
                    <input
                      type="email"
                      required
                      value={traveler.email}
                      onChange={(e) =>
                        updateTraveler(index, 'email', e.target.value)
                      }
                      className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-200"
                      placeholder="Enter email"
                    />
                  </div>

                  {/* Alternate Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Alternate email
                    </label>
                    <input
                      type="email"
                      value={traveler.alternateEmail}
                      onChange={(e) =>
                        updateTraveler(index, 'alternateEmail', e.target.value)
                      }
                      className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-200"
                      placeholder="Enter alternate email"
                    />
                  </div>

                  {/* Passport Number */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Passport number*
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        required
                        value={traveler.passportNumber}
                        onChange={(e) =>
                          updateTraveler(
                            index,
                            'passportNumber',
                            e.target.value
                          )
                        }
                        className="w-full border-2 border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all duration-200"
                        placeholder="Enter passport number"
                      />
                    </div>
                  </div>

                  {/* Nationality */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nationality*
                    </label>
                    <select
                      required
                      value={traveler.nationality}
                      onChange={(e) =>
                        updateTraveler(index, 'nationality', e.target.value)
                      }
                      className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 appearance-none bg-white"
                    >
                      <option value="">Select nationality</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date of Birth */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Date of birth*
                    </label>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block text-xs text-slate-500 mb-1">
                          Month
                        </label>
                        <select
                          required
                          value={traveler.dateOfBirth.month}
                          onChange={(e) =>
                            updateDateOfBirth(index, 'month', e.target.value)
                          }
                          className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 appearance-none bg-white"
                        >
                          <option value="">Select month</option>
                          {months.map((month) => (
                            <option key={month} value={month}>
                              {month}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-slate-500 mb-1">
                          Day
                        </label>
                        <select
                          required
                          value={traveler.dateOfBirth.day}
                          onChange={(e) =>
                            updateDateOfBirth(index, 'day', e.target.value)
                          }
                          className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 appearance-none bg-white"
                        >
                          <option value="">Select day</option>
                          {days.map((day) => (
                            <option key={day} value={day}>
                              {day}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-slate-500 mb-1">
                          Year
                        </label>
                        <select
                          required
                          value={traveler.dateOfBirth.year}
                          onChange={(e) =>
                            updateDateOfBirth(index, 'year', e.target.value)
                          }
                          className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 appearance-none bg-white"
                        >
                          <option value="">Select year</option>
                          {years.map((year) => (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Insurance Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
                <Shield className="w-6 h-6 text-indigo-600" />
                <h2 className="text-xl font-semibold text-slate-900">
                  Your insurance
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 font-semibold text-slate-900">
                        Summary
                      </th>
                      <th className="text-left py-3 font-semibold text-slate-900">
                        Guarantees
                      </th>
                      <th className="text-left py-3 font-semibold text-slate-900">
                        IPID + Terms
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-4">
                        <div className="space-y-2">
                          <div>
                            <strong>Plan:</strong>{' '}
                            {searchParams.get('planName') || 'MUTUADE BASIC'}
                          </div>
                          <div>
                            <strong>Provider:</strong>{' '}
                            {searchParams.get('provider') || 'Mutualde'}
                          </div>
                          <div>
                            <strong>Departure date:</strong>{' '}
                            {searchParams.get('departure') || '16/11/2025'}
                          </div>
                          <div>
                            <strong>Return date:</strong>{' '}
                            {searchParams.get('returnDate') || '18/11/2025'}
                          </div>
                          <div>
                            <strong>Departure country:</strong>{' '}
                            {searchParams.get('from') || 'Aland Islands'}
                          </div>
                          <div>
                            <strong>Arrival country:</strong>{' '}
                            {searchParams.get('to') || 'Andorra'}
                          </div>
                          <div>
                            <strong>Number of travelers:</strong>{' '}
                            {numberOfTravelers}
                          </div>
                          <div>
                            <strong>Price (tax included):</strong> $
                            {parseFloat(
                              searchParams.get('price') || '257.76'
                            ).toFixed(2)}{' '}
                            (for all travelers)
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-slate-600">
                        Insurance coverage details...
                      </td>
                      <td className="py-4 text-slate-600">
                        Policy documents and terms...
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                    required
                  />
                  <label htmlFor="terms" className="text-sm text-slate-700">
                    By clicking "Confirm my insurance" I acknowledge that I have
                    read and agree to the Terms of Use, the Privacy Policy, the
                    Cookies Policy, and the Disclaimer.
                  </label>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="marketing"
                    checked={acceptMarketing}
                    onChange={(e) => setAcceptMarketing(e.target.checked)}
                    className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                  />
                  <label htmlFor="marketing" className="text-sm text-slate-700">
                    I agree to receive promotional communications and marketing
                    materials by email, information about products and services,
                    according to Internet Privacy Policy.
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={!acceptTerms || isSubmitting}
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-offset-2 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <Shield className="w-5 h-5" />
                {isSubmitting ? 'Processing...' : 'Confirm my insurance'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default TravelerDetailsForm
