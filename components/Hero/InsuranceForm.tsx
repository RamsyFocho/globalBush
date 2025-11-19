'use client'
import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, Calendar, Users, ChevronDown } from 'lucide-react'
import { Countries } from '@/lib/utils/countries'

interface Country {
  code: string
  name: string
  flag: string
}

const InsuranceForm = () => {
  const router = useRouter()

  const [departureQuery, setDepartureQuery] = useState('')
  const [arrivalQuery, setArrivalQuery] = useState('')
  const [selectedDepartureCountry, setSelectedDepartureCountry] =
    useState<Country | null>(null)
  const [selectedArrivalCountry, setSelectedArrivalCountry] =
    useState<Country | null>(null)
  const [departureDate, setDepartureDate] = useState<Date>(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return today
  })
  const [returnDate, setReturnDate] = useState<Date>(() => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    date.setDate(date.getDate() + 14)
    return date
  })
  const [travelers, setTravelers] = useState(1)
  const [showDepartureDropdown, setShowDepartureDropdown] = useState(false)
  const [showArrivalDropdown, setShowArrivalDropdown] = useState(false)
  const [showTravelersDropdown, setShowTravelersDropdown] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [datePickerType, setDatePickerType] = useState<'departure' | 'return'>(
    'departure'
  )

  // Refs for dropdown containers
  const travelersRef = useRef<HTMLDivElement>(null)
  const departureRef = useRef<HTMLDivElement>(null)
  const arrivalRef = useRef<HTMLDivElement>(null)

  // Use imported Countries instead of mock data
  const countries: Country[] = Countries
  console.log("🌐 Countries", Countries);

  // Get today's date at start of day for comparison
  const getToday = (): Date => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return today
  }

  // Get minimum return date (departure date + 1 day)
  const getMinReturnDate = (): Date => {
    const minDate = new Date(departureDate)
    minDate.setDate(minDate.getDate() + 1)
    minDate.setHours(0, 0, 0, 0)
    return minDate
  }

  // Update return date when departure date changes to maintain validity
  useEffect(() => {
    const minReturnDate = getMinReturnDate()
    if (returnDate < minReturnDate) {
      setReturnDate(minReturnDate)
    }
  }, [departureDate])

  const filteredDepartureCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(departureQuery.toLowerCase())
  )

  const filteredArrivalCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(arrivalQuery.toLowerCase())
  )

  const formatDate = (date: Date) => {
    const month = date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
    const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
    return { month, weekday }
  }

  const formatDateForInput = (date: Date): string => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const formatDateForDisplay = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  // Check if a date is valid (present or future for departure, after departure for return)
  const isDateValid = (date: Date, type: 'departure' | 'return'): boolean => {
    const today = getToday()
    if (type === 'departure') {
      return date >= today
    } else {
      return date > departureDate
    }
  }

  const handleDateChange = (
    dateString: string,
    type: 'departure' | 'return'
  ) => {
    const newDate = new Date(dateString)
    newDate.setHours(0, 0, 0, 0)

    if (type === 'departure') {
      // For departure date, only allow today or future dates
      const today = getToday()
      if (newDate >= today) {
        setDepartureDate(newDate)
        // If the new departure date makes return date invalid, update return date
        if (returnDate <= newDate) {
          const newReturnDate = new Date(newDate)
          newReturnDate.setDate(newReturnDate.getDate() + 1)
          setReturnDate(newReturnDate)
        }
      }
    } else {
      // For return date, only allow dates after departure date
      if (newDate > departureDate) {
        setReturnDate(newDate)
      }
    }
  }

  const handleTravelersChange = (newCount: number) => {
    // Ensure travelers count is between 1 and 10
    if (newCount >= 1 && newCount <= 10) {
      setTravelers(newCount)
    }
  }

  const handleFindInsurance = () => {
    // Check if all required fields are filled
    if (!selectedDepartureCountry || !selectedArrivalCountry) {
      alert('Please select both departure and arrival countries')
      return
    }

    // Validate dates
    const today = getToday()
    if (departureDate < today) {
      alert('Please select a departure date that is today or in the future')
      return
    }

    if (returnDate <= departureDate) {
      alert('Return date must be after departure date')
      return
    }

    // Validate travelers
    if (travelers < 1 || travelers > 10) {
      alert('Please select between 1 and 10 travelers')
      return
    }

    // Create query parameters from form data
    const queryParams = new URLSearchParams({
      from: selectedDepartureCountry.name,
      to: selectedArrivalCountry.name,
      fromCode: selectedDepartureCountry.code,
      toCode: selectedArrivalCountry.code,
      departure: formatDateForInput(departureDate),
      returnDate: formatDateForInput(returnDate),
      travelers: travelers.toString(),
      departureDisplay: formatDateForDisplay(departureDate),
      returnDisplay: formatDateForDisplay(returnDate),
    }).toString()

    // Navigate to InsuranceOffers page with search parameters
    router.push(`/insurance/insurance-offers?${queryParams}`)
  }

  const getMinDate = (type: 'departure' | 'return'): string => {
    if (type === 'departure') {
      return formatDateForInput(getToday())
    } else {
      return formatDateForInput(getMinReturnDate())
    }
  }

  // Check if form is ready to submit (both countries selected)
  const isFormReady = selectedDepartureCountry && selectedArrivalCountry

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        travelersRef.current &&
        !travelersRef.current.contains(event.target as Node)
      ) {
        setShowTravelersDropdown(false)
      }
      if (
        departureRef.current &&
        !departureRef.current.contains(event.target as Node)
      ) {
        setShowDepartureDropdown(false)
      }
      if (
        arrivalRef.current &&
        !arrivalRef.current.contains(event.target as Node)
      ) {
        setShowArrivalDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close all dropdowns when date picker opens
  useEffect(() => {
    if (showDatePicker) {
      setShowDepartureDropdown(false)
      setShowArrivalDropdown(false)
      setShowTravelersDropdown(false)
    }
  }, [showDatePicker])

  // Handle date picker confirmation
  const handleDatePickerConfirm = () => {
    setShowDatePicker(false)
  }

  // Handle date picker cancel
  const handleDatePickerCancel = () => {
    setShowDatePicker(false)
  }

  return (
    <div className="w-full max-w-7xl mx-auto sm:px-6 lg:px-8">
      {/* Main Form Section */}
      <div className="bg-white border-b-2 shadow-xl overflow-visible">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {/* Departure Country */}
          <div
            ref={departureRef}
            className="relative p-4 lg:p-8 overflow-visible"
          >
            <div className="mb-2">
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Departure country
              </span>
            </div>
            <div className="relative">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-purple-500 flex-shrink-0" />
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="From"
                    value={
                      departureQuery || selectedDepartureCountry?.name || ''
                    }
                    onChange={(e) => {
                      setDepartureQuery(e.target.value)
                      setShowDepartureDropdown(true)
                      if (!e.target.value) {
                        setSelectedDepartureCountry(null)
                      }
                    }}
                    onFocus={() => setShowDepartureDropdown(true)}
                    className="text-lg font-medium text-gray-800 bg-transparent border-none outline-none placeholder-gray-400 w-full"
                  />
                  {selectedDepartureCountry && (
                    <p className="text-2xl mt-1">
                      {selectedDepartureCountry.flag}
                    </p>
                  )}
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>

              {showDepartureDropdown &&
                filteredDepartureCountries.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-xl mt-2 max-h-64 overflow-auto z-[60]">
                    {filteredDepartureCountries.map((country) => (
                      <div
                        key={country.code}
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedDepartureCountry(country)
                          setDepartureQuery(country.name)
                          setShowDepartureDropdown(false)
                        }}
                        className="px-4 py-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors flex items-center gap-3"
                      >
                        <span className="text-2xl">{country.flag}</span>
                        <div className="font-medium text-gray-800">
                          {country.name}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
            </div>
          </div>

          {/* Arrival Country */}
          <div
            ref={arrivalRef}
            className="relative p-4 lg:p-8 overflow-visible"
          >
            <div className="mb-2">
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Arrival country
              </span>
            </div>
            <div className="relative">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-purple-500 flex-shrink-0" />
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="To"
                    value={arrivalQuery || selectedArrivalCountry?.name || ''}
                    onChange={(e) => {
                      setArrivalQuery(e.target.value)
                      setShowArrivalDropdown(true)
                      if (!e.target.value) {
                        setSelectedArrivalCountry(null)
                      }
                    }}
                    onFocus={() => setShowArrivalDropdown(true)}
                    className="text-lg font-medium text-gray-800 bg-transparent border-none outline-none placeholder-gray-400 w-full"
                  />
                  {selectedArrivalCountry && (
                    <p className="text-2xl mt-1">
                      {selectedArrivalCountry.flag}
                    </p>
                  )}
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>

              {showArrivalDropdown && filteredArrivalCountries.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-xl mt-2 max-h-64 overflow-auto z-[60]">
                  {filteredArrivalCountries.map((country) => (
                    <div
                      key={country.code}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedArrivalCountry(country)
                        setArrivalQuery(country.name)
                        setShowArrivalDropdown(false)
                      }}
                      className="px-4 py-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors flex items-center gap-3"
                    >
                      <span className="text-2xl">{country.flag}</span>
                      <div className="font-medium text-gray-800">
                        {country.name}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Dates Grid */}
          <div className="grid grid-cols-2 md:hidden w-full">
            {/* Departure Date */}
            <div className="p-6 lg:p-8">
              <div className="mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-700" />
                <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Departure date
                </span>
              </div>
              <div
                className="cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors"
                onClick={() => {
                  setDatePickerType('departure')
                  setShowDatePicker(true)
                }}
              >
                <div className="text-lg font-medium text-gray-600 mb-1">
                  {formatDate(departureDate).month}
                </div>
                <div className="text-sm text-gray-500 capitalize">
                  {formatDate(departureDate).weekday}
                </div>
              </div>
            </div>

            {/* Return Date */}
            <div className="p-6 border-l lg:p-8">
              <div className="mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-700" />
                <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Return date
                </span>
              </div>
              <div
                className="cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors"
                onClick={() => {
                  setDatePickerType('return')
                  setShowDatePicker(true)
                }}
              >
                <div className="text-lg font-medium text-gray-600 mb-1">
                  {formatDate(returnDate).month}
                </div>
                <div className="text-sm text-gray-500 capitalize">
                  {formatDate(returnDate).weekday}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Dates */}
          <div className="hidden md:block p-6 lg:p-8">
            <div className="mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-700" />
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Departure date
              </span>
            </div>
            <div
              className="cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors"
              onClick={() => {
                setDatePickerType('departure')
                setShowDatePicker(true)
              }}
            >
              <div className="text-lg font-medium text-gray-600 mb-1">
                {formatDate(departureDate).month}
              </div>
              <div className="text-sm text-gray-500 capitalize">
                {formatDate(departureDate).weekday}
              </div>
            </div>
          </div>

          <div className="hidden md:block p-6 border-l lg:p-8">
            <div className="mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-700" />
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Return date
              </span>
            </div>
            <div
              className="cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors"
              onClick={() => {
                setDatePickerType('return')
                setShowDatePicker(true)
              }}
            >
              <div className="text-lg font-medium text-gray-600 mb-1">
                {formatDate(returnDate).month}
              </div>
              <div className="text-sm text-gray-500 capitalize">
                {formatDate(returnDate).weekday}
              </div>
            </div>
          </div>

          {/* Travelers - Enhanced with quick selection options */}
          <div ref={travelersRef} className="relative p-4 lg:p-8">
            <div className="mb-2 flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-700" />
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Travelers
              </span>
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowTravelersDropdown(!showTravelersDropdown)
                }}
                className="flex items-center gap-2 w-full text-left hover:bg-gray-50 rounded-lg p-2 transition-colors"
              >
                <div className="flex-1">
                  <div className="text-lg font-medium text-gray-800">
                    {travelers} {travelers === 1 ? 'traveler' : 'travelers'}
                  </div>
                  <div className="text-sm text-gray-500">
                    Maximum 10 travelers
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    showTravelersDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showTravelersDropdown && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-xl mt-2 p-4 z-50 min-w-64">
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">
                        Travelers
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleTravelersChange(travelers - 1)
                          }}
                          disabled={travelers <= 1}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-medium text-lg">
                          {travelers}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleTravelersChange(travelers + 1)
                          }}
                          disabled={travelers >= 10}
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Quick selection buttons */}
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleTravelersChange(num)
                          }}
                          className={`p-2 rounded-lg border text-sm font-medium transition-colors ${
                            travelers === num
                              ? 'bg-purple-500 text-white border-purple-500'
                              : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>

                    <div className="text-xs text-gray-500 text-center">
                      Select between 1 and 10 travelers
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="bg-white p-4">
        <div className="flex flex-col sm:flex-row justify-center items-center sm:items-center gap-2">
          <button
            type="button"
            onClick={handleFindInsurance}
            disabled={!isFormReady}
            className={`w-full py-3 px-8 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-200 text-base shadow-lg hover:shadow-xl transform hover:scale-105 whitespace-nowrap ${
              isFormReady
                ? 'bg-purple-500 hover:bg-purple-600 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Find my insurance now
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>

      {/* Disclaimer Text */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-600 text-center">
          By clicking on "Find my insurance now", you agree to the{' '}
          <span className="underline cursor-pointer hover:text-gray-800">
            disclaimer
          </span>
        </p>
      </div>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70] p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800 capitalize">
                Select {datePickerType} Date
              </h3>
              <button
                type="button"
                onClick={handleDatePickerCancel}
                className="text-gray-400 hover:text-gray-600 text-2xl transition-colors"
              >
                ×
              </button>
            </div>
            <div className="mb-4">
              <input
                type="date"
                value={formatDateForInput(
                  datePickerType === 'departure' ? departureDate : returnDate
                )}
                onChange={(e) => {
                  handleDateChange(e.target.value, datePickerType)
                }}
                min={getMinDate(datePickerType)}
                className="w-full p-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="text-sm text-gray-600 mb-4">
              {datePickerType === 'departure'
                ? 'Select a departure date (today or future)'
                : `Select a return date (must be after ${formatDate(departureDate).month})`}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleDatePickerCancel}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDatePickerConfirm}
                className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default InsuranceForm
