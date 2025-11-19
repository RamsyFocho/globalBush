'use client'

import React, { useState, useCallback, useEffect } from 'react'
import {
  Search,
  MapPin,
  Calendar,
  Users,
  ChevronDown,
  Loader2,
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useSightseeingStore } from '@/stores/sightseeingStore'
import { useCurrency } from '@/context/CurrencyContext'
import { useRouter } from 'next/navigation'
import { getCachedData, setCachedData } from '@/lib/db/indexedDB'
import { makeRequest } from '@/lib/react-query/api-clients'

interface City {
  code: string
  name: string
  country: string
  countryCode: string
}

interface Pax {
  adults: number
  children: number
  child_ages: number[]
}

type Destination = {
  id: number
  countryCode: string
  country?: string
  name?: string
  place?: string
  code?: string
  type?: string
}

function matchesQuery(item: Destination, q: string) {
  const s = q.trim().toLowerCase()
  if (!s) return false
  return (
    (item.name && item.name.toLowerCase().includes(s)) ||
    (item.country && item.country.toLowerCase().includes(s)) ||
    (item.countryCode && item.countryCode.toLowerCase().includes(s)) ||
    (item.code && item.code.toLowerCase().includes(s))
  )
}

interface HolidayFormProps {
  redirectPage?: boolean
}

const HolidayForm = ({ redirectPage = true }: HolidayFormProps) => {
  const [query, setQuery] = useState('')
  const [isLoadingSearch, setIsLoadingSearch] = useState(false)
  const { setSearchFilters, searchFilters } = useSightseeingStore()
  const [selectedCity, setSelectedCity] = useState<City>({
    code: searchFilters?.cities?.code || '',
    name: searchFilters?.cities?.name || '',
    country: searchFilters?.cities?.country || '',
    countryCode: searchFilters?.cities?.countryCode || '',
  })

  // Date utilities
  const getToday = () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return today
  }

  const getTomorrow = (fromDate?: Date) => {
    const baseDate = fromDate || getToday()
    const tomorrow = new Date(baseDate)
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow
  }

  // Initialize dates
  const [fromDate, setFromDate] = useState<Date>(() => {
    const today = getToday()
    return searchFilters?.from_date ? new Date(searchFilters.from_date) : today
  })

  const [toDate, setToDate] = useState<Date>(() => {
    const today = getToday()
    const tomorrow = getTomorrow(today)
    return searchFilters?.to_date ? new Date(searchFilters.to_date) : tomorrow
  })

  const [paxes, setPaxes] = useState<Pax>({
    adults: 1,
    children: 0,
    child_ages: [],
  })

  const { currency } = useCurrency()
  const router = useRouter()
  const [redirect, setRedirect] = useState(false)

  React.useEffect(() => {
    console.log('redirect page stats,', redirectPage, redirect, searchFilters)
    if (redirectPage) {
      if (redirect && searchFilters) {
        router.push('/packages/activity')
      }
    }
    setIsLoadingSearch(false)
  }, [searchFilters, router, redirect])

  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [showPaxDropdown, setShowPaxDropdown] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [datePickerType, setDatePickerType] = useState<'departure' | 'return'>('departure')
  const [dateErrors, setDateErrors] = useState<{
    departure?: string
    return?: string
  }>({})
  const [isManualInput, setIsManualInput] = useState(false)

  // Enhanced date validation
  const validateDate = (
    date: Date,
    type: 'departure' | 'return'
  ): string | null => {
    const today = getToday()

    if (isNaN(date.getTime())) {
      return 'Invalid date'
    }

    if (type === 'departure') {
      if (date < today) {
        return 'Departure date cannot be in the past'
      }
    } else {
      if (date < today) {
        return 'Return date cannot be in the past'
      }
      if (date <= fromDate) {
        return 'Return date must be after departure date'
      }
    }

    return null
  }

  // Validate all dates
  const validateAllDates = (): boolean => {
    const errors = {
      departure: validateDate(fromDate, 'departure'),
      return: validateDate(toDate, 'return'),
    }

    setDateErrors(errors)
    return !errors.departure && !errors.return
  }

  // Handle date changes with proper validation
  const handleDateChange = useCallback((newDate: Date, type: 'departure' | 'return') => {
    if (type === 'departure') {
      setFromDate(newDate)
      
      // If return date is now invalid (before or equal to new departure date), adjust it
      if (toDate <= newDate) {
        const newReturnDate = getTomorrow(newDate)
        setToDate(newReturnDate)
      }
    } else {
      setToDate(newDate)
    }
  }, [toDate, fromDate])

  // Handle manual date input
  const handleManualDateInput = useCallback(
    (value: string, type: 'departure' | 'return') => {
      setIsManualInput(true)

      if (!value) return

      const [year, month, day] = value.split('-').map(Number)
      const newDate = new Date(year, month - 1, day)
      newDate.setHours(0, 0, 0, 0)

      if (isNaN(newDate.getTime())) {
        setDateErrors((prev) => ({ ...prev, [type]: 'Invalid date format' }))
        return
      }

      handleDateChange(newDate, type)
    },
    [handleDateChange]
  )

  // Validate dates when they change
  useEffect(() => {
    validateAllDates()
  }, [fromDate, toDate])

  // Debounced validation for manual input
  useEffect(() => {
    if (isManualInput) {
      const timeoutId = setTimeout(() => {
        validateAllDates()
        setIsManualInput(false)
      }, 500)

      return () => clearTimeout(timeoutId)
    }
  }, [fromDate, toDate, isManualInput])

  // Date formatting helpers
  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, '0')
    const month = date.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })
    const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
    return { day, month, weekday }
  }

  const formatDateForInput = (date: Date) => {
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const getMinDate = (type: 'departure' | 'return') => {
    if (type === 'departure') {
      return formatDateForInput(getToday())
    } else {
      const minReturnDate = getTomorrow(fromDate)
      return formatDateForInput(minReturnDate)
    }
  }

  // Fetch cities data
  const {
    data: citiesData,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['cities'],
    queryFn: async () => {
      const cachedData = await getCachedData<City[]>('cities')
      if (cachedData) {
        return cachedData
      }

      const result = await makeRequest<City[]>(
        'POST',
        '/api/holidays/cities',
        {}
      )

      await setCachedData<City[]>('cities', result)
      return result
    },
    enabled: true,
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  })

  // Filtered cities
  const filteredCities = React.useMemo(() => {
    if (!citiesData) return []

    const q = query.trim().toLowerCase()
    if (!q) return citiesData

    const matchesQuery = (item: City) =>
      item.name.toLowerCase().includes(q) ||
      item.country.toLowerCase().includes(q) ||
      item.countryCode.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q)

    const results = citiesData.filter(matchesQuery)

    results.sort((a, b) => {
      const qa = q.toLowerCase()
      const score = (it: City) => {
        const n = it.name.toLowerCase()
        const c = it.country.toLowerCase()
        if (n.startsWith(qa)) return 0
        if (c.startsWith(qa)) return 1
        if (n.includes(qa)) return 2
        if (c.includes(qa)) return 3
        return 4
      }
      return score(a) - score(b)
    })

    return results
  }, [citiesData, query])

  const handleSearch = useCallback(() => {
    setIsLoadingSearch(true)
    
    if (!selectedCity || selectedCity.code.length < 1) {
      alert('Please select a destination city')
      setIsLoadingSearch(false)
      return
    }

    if (!validateAllDates()) {
      setIsLoadingSearch(false)
      return
    }

    console.log('Searching with:', {
      city: selectedCity,
      from_date: formatDateForInput(fromDate),
      to_date: formatDateForInput(toDate),
      paxes,
    })

    const filter = {
      cities: selectedCity,
      paxes: paxes,
      from_date: formatDateForInput(fromDate),
      to_date: formatDateForInput(toDate),
      currency: currency,
    }
    
    setSearchFilters(filter)
    setRedirect(true)
  }, [selectedCity, fromDate, toDate, paxes, currency, setSearchFilters])

  const totalPassengers = paxes.adults + paxes.children

  return (
    <div className="z-50 w-full max-w-7xl mx-auto sm:px-6 lg:px-8">
      {/* Main Form Section */}
      <div className="bg-white shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
          {/* Destination */}
          <div className="relative p-6 lg:p-8 overflow-visible">
            <div className="mb-2">
              <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                Destination
              </span>
            </div>
            <div className="relative">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Select City"
                    value={query || selectedCity?.name || ''}
                    onChange={(e) => {
                      setQuery(e.target.value)
                      setShowCityDropdown(true)
                      if (!citiesData) {
                        refetch()
                      }
                      if (!e.target.value) {
                        setSelectedCity(null)
                      }
                    }}
                    onFocus={() => {
                      setShowCityDropdown(true)
                      if (!citiesData) refetch()
                    }}
                    className="text-2xl lg:text-3xl font-bold text-gray-800 bg-transparent border-none outline-none placeholder-gray-800 w-full"
                  />
                  {selectedCity && (
                    <p className="text-sm text-gray-500 mt-1">
                      {selectedCity.country}
                    </p>
                  )}
                </div>
                <ChevronDown className="w-5 h-5 text-gray-400" />
              </div>

              {showCityDropdown && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-xl mt-2 max-h-64 overflow-auto z-[100]">
                  {isFetching ? (
                    <p className="italic text-gray-400 px-4 py-3">Loading...</p>
                  ) : filteredCities.length > 0 ? (
                    filteredCities.map((city: City) => (
                      <div
                        key={city.code}
                        onClick={() => {
                          setSelectedCity(city)
                          setQuery(city.name)
                          setShowCityDropdown(false)
                        }}
                        className="px-4 py-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
                      >
                        <div className="font-medium text-gray-800">
                          {city.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {city.country}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="italic text-gray-400 px-4 py-3">
                      No results found
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* DESKTOP VIEW - Dates */}
          <div className="hidden md:block p-6 lg:p-8 relative">
            <div className="mb-2 flex items-center gap-2">
              <Calendar
                className={`w-4 h-4 ${
                  dateErrors.departure ? 'text-red-500' : 'text-gray-600'
                }`}
              />
              <span
                className={`text-sm font-medium uppercase tracking-wide ${
                  dateErrors.departure ? 'text-red-500' : 'text-gray-600'
                }`}
              >
                Departure
              </span>
            </div>
            <div
              className="cursor-pointer group"
              onClick={() => {
                setDatePickerType('departure')
                setShowDatePicker(true)
              }}
            >
              <div
                className={`text-4xl lg:text-5xl font-bold ${
                  dateErrors.departure ? 'text-red-600' : 'text-gray-800'
                }`}
              >
                {formatDate(fromDate).day}
              </div>
              <div
                className={`text-sm mt-1 ${
                  dateErrors.departure ? 'text-red-500' : 'text-gray-600'
                }`}
              >
                {formatDate(fromDate).month}
              </div>
              <div
                className={`text-sm capitalize ${
                  dateErrors.departure ? 'text-red-500' : 'text-gray-500'
                }`}
              >
                {formatDate(fromDate).weekday}
              </div>
            </div>
            {dateErrors.departure && (
              <div className="absolute bottom-2 left-6 right-6">
                <div className="flex items-center gap-1 text-red-500 text-xs">
                  <span>{dateErrors.departure}</span>
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:block p-6 lg:p-8 relative">
            <div className="mb-2 flex items-center gap-2">
              <Calendar
                className={`w-4 h-4 ${
                  dateErrors.return ? 'text-red-500' : 'text-gray-600'
                }`}
              />
              <span
                className={`text-sm font-medium uppercase tracking-wide ${
                  dateErrors.return ? 'text-red-500' : 'text-gray-600'
                }`}
              >
                Return
              </span>
            </div>
            <div
              className="cursor-pointer group"
              onClick={() => {
                setDatePickerType('return')
                setShowDatePicker(true)
              }}
            >
              <div
                className={`text-4xl lg:text-5xl font-bold ${
                  dateErrors.return ? 'text-red-600' : 'text-gray-800'
                }`}
              >
                {formatDate(toDate).day}
              </div>
              <div
                className={`text-sm mt-1 ${
                  dateErrors.return ? 'text-red-500' : 'text-gray-600'
                }`}
              >
                {formatDate(toDate).month}
              </div>
              <div
                className={`text-sm capitalize ${
                  dateErrors.return ? 'text-red-500' : 'text-gray-500'
                }`}
              >
                {formatDate(toDate).weekday}
              </div>
            </div>
            {dateErrors.return && (
              <div className="absolute bottom-2 left-6 right-6">
                <div className="flex items-center gap-1 text-red-500 text-xs">
                  <span>{dateErrors.return}</span>
                </div>
              </div>
            )}
          </div>

          {/* MOBILE VIEW - Dates */}
          <div className="grid grid-cols-2 md:hidden w-full divide-x divide-gray-200">
            <div className="p-6 lg:p-8 relative">
              <div className="mb-2 flex items-center gap-2">
                <Calendar
                  className={`w-4 h-4 ${
                    dateErrors.departure ? 'text-red-500' : 'text-gray-600'
                  }`}
                />
                <span
                  className={`text-sm font-medium uppercase tracking-wide ${
                    dateErrors.departure ? 'text-red-500' : 'text-gray-600'
                  }`}
                >
                  Departure
                </span>
              </div>
              <div
                className="cursor-pointer group"
                onClick={() => {
                  setDatePickerType('departure')
                  setShowDatePicker(true)
                }}
              >
                <div
                  className={`text-4xl lg:text-5xl font-bold ${
                    dateErrors.departure ? 'text-red-600' : 'text-gray-800'
                  }`}
                >
                  {formatDate(fromDate).day}
                </div>
                <div
                  className={`text-sm mt-1 ${
                    dateErrors.departure ? 'text-red-500' : 'text-gray-600'
                  }`}
                >
                  {formatDate(fromDate).month}
                </div>
                <div
                  className={`text-sm capitalize ${
                    dateErrors.departure ? 'text-red-500' : 'text-gray-500'
                  }`}
                >
                  {formatDate(fromDate).weekday}
                </div>
              </div>
              {dateErrors.departure && (
                <div className="absolute bottom-2 left-6 right-6">
                  <div className="flex items-center gap-1 text-red-500 text-xs">
                    <span>{dateErrors.departure}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 lg:p-8 relative">
              <div className="mb-2 flex items-center gap-2">
                <Calendar
                  className={`w-4 h-4 ${
                    dateErrors.return ? 'text-red-500' : 'text-gray-600'
                  }`}
                />
                <span
                  className={`text-sm font-medium uppercase tracking-wide ${
                    dateErrors.return ? 'text-red-500' : 'text-gray-600'
                  }`}
                >
                  Return
                </span>
              </div>
              <div
                className="cursor-pointer group"
                onClick={() => {
                  setDatePickerType('return')
                  setShowDatePicker(true)
                }}
              >
                <div
                  className={`text-4xl lg:text-5xl font-bold ${
                    dateErrors.return ? 'text-red-600' : 'text-gray-800'
                  }`}
                >
                  {formatDate(toDate).day}
                </div>
                <div
                  className={`text-sm mt-1 ${
                    dateErrors.return ? 'text-red-500' : 'text-gray-600'
                  }`}
                >
                  {formatDate(toDate).month}
                </div>
                <div
                  className={`text-sm capitalize ${
                    dateErrors.return ? 'text-red-500' : 'text-gray-500'
                  }`}
                >
                  {formatDate(toDate).weekday}
                </div>
              </div>
              {dateErrors.return && (
                <div className="absolute bottom-2 left-6 right-6">
                  <div className="flex items-center gap-1 text-red-500 text-xs">
                    <span>{dateErrors.return}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Passengers Summary */}
          <div className="relative p-6 lg:p-8">
            <div
              onClick={() => setShowPaxDropdown(!showPaxDropdown)}
              className="cursor-pointer"
            >
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                  Travelers
                </span>
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gray-800">
                {totalPassengers}
              </div>
              <div className="text-sm text-gray-600">
                {paxes.adults} Adult{paxes.adults > 1 ? 's' : ''}
                {paxes.children > 0 && (
                  <>
                    {`, ${paxes.children} Child${paxes.children > 1 ? 'ren' : ''}`}
                    {paxes.child_ages?.length > 0 && (
                      <span className="ml-1 text-gray-400">
                        ({paxes.child_ages.join(', ')} yrs)
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>

            {showPaxDropdown && (
              <div className="absolute top-16 left-0 text-gray-600 bg-white rounded-lg shadow-xl p-4 min-w-64 z-50">
                <div className="space-y-4">
                  {/* Adults */}
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">Adults</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          if (paxes.adults > 1) {
                            setPaxes({
                              ...paxes,
                              adults: paxes.adults - 1,
                            })
                          }
                        }}
                        className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-medium ${
                          paxes.adults <= 1
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:bg-gray-50'
                        }`}
                        disabled={paxes.adults <= 1}
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">
                        {paxes.adults}
                      </span>
                      <button
                        onClick={() => {
                          const totalPassengers = paxes.adults + paxes.children
                          if (totalPassengers < 9) {
                            setPaxes({
                              ...paxes,
                              adults: paxes.adults + 1,
                            })
                          }
                        }}
                        className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-medium ${
                          totalPassengers >= 9
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:bg-gray-50'
                        }`}
                        disabled={totalPassengers >= 9}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">Children</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          if (paxes.children > 0) {
                            const newChildren = paxes.children - 1
                            setPaxes({
                              ...paxes,
                              children: newChildren,
                              child_ages: paxes.child_ages.slice(0, newChildren),
                            })
                          }
                        }}
                        className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-medium ${
                          paxes.children <= 0
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:bg-gray-50'
                        }`}
                        disabled={paxes.children <= 0}
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">
                        {paxes.children}
                      </span>
                      <button
                        onClick={() => {
                          const totalPassengers = paxes.adults + paxes.children
                          if (totalPassengers < 9) {
                            setPaxes({
                              ...paxes,
                              children: paxes.children + 1,
                              child_ages: [...(paxes.child_ages || []), 4],
                            })
                          }
                        }}
                        className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-medium ${
                          totalPassengers >= 9
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:bg-gray-50'
                        }`}
                        disabled={totalPassengers >= 9}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Child Ages */}
                  {paxes.children > 0 && (
                    <div className="mt-4">
                      <span className="block font-medium text-gray-700 mb-2">
                        Child Ages
                      </span>
                      <div className="space-y-2">
                        {(paxes.child_ages || []).map((age, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <span className="text-gray-600">
                              Child {i + 1}:
                            </span>
                            <input
                              type="number"
                              min="0"
                              max="17"
                              value={age}
                              onChange={(e) => {
                                const newAges = [...(paxes.child_ages || [])]
                                newAges[i] = Math.max(
                                  0,
                                  Math.min(17, parseInt(e.target.value) || 0)
                                )
                                setPaxes({ ...paxes, child_ages: newAges })
                              }}
                              className="w-16 p-1 border border-gray-300 rounded-md text-center"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Max passengers message */}
                  {totalPassengers >= 9 && (
                    <div className="text-xs text-amber-600 mt-2 text-center">
                      Maximum of 9 passengers allowed
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="bg-white border-t-2 p-3 sm:p-3">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <button
            onClick={handleSearch}
            disabled={
              isLoadingSearch ||
              !!dateErrors.departure ||
              !!dateErrors.return ||
              !selectedCity
            }
            className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-8 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-200 text-base shadow-lg hover:shadow-xl disabled:hover:shadow-lg"
          >
            {isLoadingSearch ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
            SEARCH ACTIVITIES
          </button>
        </div>
      </div>

      {/* Enhanced Date Picker Modal */}
      {showDatePicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70] p-4 text-gray-700">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-semibold text-gray-800 capitalize">
                Select {datePickerType} Date
              </h3>
              <button
                onClick={() => setShowDatePicker(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Date
                </label>
                <input
                  type="date"
                  value={formatDateForInput(
                    datePickerType === 'departure' ? fromDate : toDate
                  )}
                  onChange={(e) => {
                    handleManualDateInput(e.target.value, datePickerType)
                  }}
                  min={getMinDate(datePickerType)}
                  className="w-full p-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {dateErrors[datePickerType] && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                  <p className="text-red-700 text-sm">
                    {dateErrors[datePickerType]}
                  </p>
                </div>
              )}

              <div className="text-sm text-gray-600 mb-4 p-3 bg-gray-50 rounded-lg">
                {datePickerType === 'departure'
                  ? 'Select a date from today onwards. Return date will auto-adjust if needed.'
                  : `Select a date after ${formatDate(fromDate).month} ${formatDate(fromDate).day}`}
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t">
              <button
                onClick={() => setShowDatePicker(false)}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!dateErrors[datePickerType]) {
                    setShowDatePicker(false)
                  }
                }}
                disabled={!!dateErrors[datePickerType]}
                className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Click outside to close dropdowns */}
      {(showCityDropdown || showPaxDropdown) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowCityDropdown(false)
            setShowPaxDropdown(false)
          }}
        />
      )}
    </div>
  )
}

export default HolidayForm