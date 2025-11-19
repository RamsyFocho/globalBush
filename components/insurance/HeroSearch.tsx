'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  Globe,
  Shield,
  Clock,
  FileCheck,
  Heart,
  MapPin,
  Calendar,
  Users,
  ChevronDown,
} from 'lucide-react'
import Image from 'next/image'
import { Countries } from '@/lib/utils/countries'

const HeroSearch = () => {
  const router = useRouter()

  // Get today's date in YYYY-MM-DD format
  const getToday = () => new Date().toISOString().split('T')[0]

  // State for search form
  const [form, setForm] = useState({
    from: '',
    to: '',
    departure: '',
    returnDate: '',
    travellers: 1,
  })

  // State for UI controls
  const [minReturnDate, setMinReturnDate] = useState(getToday())
  const [showFromDropdown, setShowFromDropdown] = useState(false)
  const [showToDropdown, setShowToDropdown] = useState(false)
  const [filteredFromCountries, setFilteredFromCountries] = useState(Countries)
  const [filteredToCountries, setFilteredToCountries] = useState(Countries)
  const [dateError, setDateError] = useState<string>('')

  // Refs for dropdown close handling
  const fromDropdownRef = useRef<HTMLDivElement>(null)
  const toDropdownRef = useRef<HTMLDivElement>(null)

  // Handle form updates
  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => {
      const newForm = { ...prev, [name]: value }

      // Clear date error when user makes changes
      if (dateError && (name === 'departure' || name === 'returnDate')) {
        setDateError('')
      }

      return newForm
    })
  }

  // Handle country selection
  const handleCountrySelect = (countryName: string, field: 'from' | 'to') => {
    setForm((prev) => ({ ...prev, [field]: countryName }))
    if (field === 'from') {
      setShowFromDropdown(false)
    } else {
      setShowToDropdown(false)
    }
  }

  // Validate dates
  const validateDates = (): boolean => {
    if (!form.departure || !form.returnDate) return true

    const departureDate = new Date(form.departure)
    const returnDate = new Date(form.returnDate)

    if (returnDate < departureDate) {
      setDateError('Return date must be after departure date')
      return false
    }

    setDateError('')
    return true
  }

  // Form submission
  const submit = (e: React.FormEvent) => {
    e.preventDefault()

    // Enhanced validation
    if (!form.from || !form.to || !form.departure || !form.returnDate) {
      alert('Please fill in all required fields')
      return
    }

    // Date validation
    const departureDate = new Date(form.departure)
    const returnDate = new Date(form.returnDate)
    const today = new Date(getToday())

    if (departureDate < today) {
      alert('Departure date cannot be in the past')
      return
    }

    if (!validateDates()) {
      return // Don't submit if dates are invalid
    }

    // Create query parameters
    const queryParams = new URLSearchParams({
      from: form.from,
      to: form.to,
      departure: form.departure,
      returnDate: form.returnDate,
      travellers: form.travellers.toString(),
    }).toString()

    router.push(`/insurance/insurance-offers?${queryParams}`)
  }

  // Update minReturnDate when departure date changes
  useEffect(() => {
    if (form.departure) {
      setMinReturnDate(form.departure)

      // Validate dates when departure changes
      validateDates()
    } else {
      setMinReturnDate(getToday())
    }
  }, [form.departure])

  // Validate when return date changes
  useEffect(() => {
    if (form.returnDate && form.departure) {
      validateDates()
    }
  }, [form.returnDate])

  // Filter countries based on input
  useEffect(() => {
    const filtered = Countries.filter((country) =>
      country.name.toLowerCase().includes(form.from.toLowerCase())
    )
    setFilteredFromCountries(filtered)
  }, [form.from])

  useEffect(() => {
    const filtered = Countries.filter((country) =>
      country.name.toLowerCase().includes(form.to.toLowerCase())
    )
    setFilteredToCountries(filtered)
  }, [form.to])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        fromDropdownRef.current &&
        !fromDropdownRef.current.contains(event.target as Node)
      ) {
        setShowFromDropdown(false)
      }
      if (
        toDropdownRef.current &&
        !toDropdownRef.current.contains(event.target as Node)
      ) {
        setShowToDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg bg-white my-2 md:my-16 border-2">
      {/* Top banner image / hero image mimic */}
      <div className="h-auto sm:h-56 lg:h-64 bg-[linear-gradient(90deg,#eef6ff_0%,#ffffff_60%)] flex items-center px-4 sm:px-6 py-2 md:py-6 sm:py-0 mb-2">
        <div className="flex-1 mb-4 sm:mb-8 md:mb-0">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 max-w-2xl">
            Secure Your Journey: Worldwide Insurance for Every Traveler
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl">
            Fast, trusted travel insurance. Instant certificates and 24/7
            support.
          </p>

          {/* Features Grid - Mobile optimized */}
          <div className="mt-4 mb-8 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-y-1 max-w-md">
            <div className="flex items-center text-sm text-slate-800">
              <Clock className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
              24/7 assistance
            </div>
            <div className="flex items-center text-sm text-slate-800">
              <Shield className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
              Refund in case of visa refusal
            </div>
            <div className="flex items-center text-sm text-slate-800">
              <FileCheck className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
              Instant insurance certificate
            </div>
            <div className="flex items-center text-sm text-slate-800">
              <Heart className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
              International healthcare network
            </div>
          </div>
        </div>

        {/* Decorative circle with image placeholder - Hidden on mobile */}
        <div
          className="hidden md:block relative w-40 h-40 rounded-full bg-gradient-to-tr from-sky-200 to-indigo-100 shadow-md ml-auto overflow-hidden"
          aria-hidden="true"
        >
          <Image
            src="/og-image.png"
            alt="Decorative Insurance image"
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>
      </div>

      {/* Search form - card overlapping hero */}
      <form onSubmit={submit} className="px-4 sm:px-6 pb-6 -mt-8 sm:-mt-12">
        <div className="bg-white rounded-xl shadow-md p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-end">
          {/* Departure Country */}
          <div className="md:col-span-3 relative" ref={fromDropdownRef}>
            <label
              htmlFor="from"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Departure country *
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="from"
                name="from"
                value={form.from}
                onChange={update}
                onFocus={() => setShowFromDropdown(true)}
                required
                placeholder="Select departure country"
                className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
              />
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>
            {showFromDropdown && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                {filteredFromCountries.map((country) => (
                  <div
                    key={country.code}
                    className="px-4 py-2 hover:bg-slate-50 cursor-pointer text-sm"
                    onMouseDown={() =>
                      handleCountrySelect(country.name, 'from')
                    }
                  >
                    {country.name}
                  </div>
                ))}
                {filteredFromCountries.length === 0 && (
                  <div className="px-4 py-2 text-sm text-slate-500">
                    No countries found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Arrival Country */}
          <div className="md:col-span-3 relative" ref={toDropdownRef}>
            <label
              htmlFor="to"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Arrival country *
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="to"
                name="to"
                value={form.to}
                onChange={update}
                onFocus={() => setShowToDropdown(true)}
                required
                placeholder="Select arrival country"
                className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
              />
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>
            {showToDropdown && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                {filteredToCountries.map((country) => (
                  <div
                    key={country.code}
                    className="px-4 py-2 hover:bg-slate-50 cursor-pointer text-sm"
                    onMouseDown={() => handleCountrySelect(country.name, 'to')}
                  >
                    {country.name}
                  </div>
                ))}
                {filteredToCountries.length === 0 && (
                  <div className="px-4 py-2 text-sm text-slate-500">
                    No countries found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Desktop Date Fields */}
          <div className="hidden md:flex md:col-span-4 gap-4">
            {/* Departure Date */}
            <div className="flex-1 relative">
              <label
                htmlFor="departure"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Departure date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="departure"
                  name="departure"
                  value={form.departure}
                  onChange={update}
                  type="date"
                  min={getToday()}
                  required
                  className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                />
              </div>
            </div>

            {/* Return Date */}
            <div className="flex-1 relative">
              <label
                htmlFor="returnDate"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Return date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="returnDate"
                  name="returnDate"
                  value={form.returnDate}
                  onChange={update}
                  type="date"
                  min={minReturnDate}
                  required
                  className={`w-full border rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent ${
                    dateError ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Mobile Date Fields */}
          <div className="grid grid-cols-2 gap-3 md:hidden">
            <div className="relative">
              <label
                htmlFor="departure-mobile"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Departure *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="departure-mobile"
                  name="departure"
                  value={form.departure}
                  onChange={update}
                  type="date"
                  min={getToday()}
                  required
                  className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent"
                />
              </div>
            </div>

            <div className="relative">
              <label
                htmlFor="returnDate-mobile"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Return *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="returnDate-mobile"
                  name="returnDate"
                  value={form.returnDate}
                  onChange={update}
                  type="date"
                  min={minReturnDate}
                  required
                  className={`w-full border rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent ${
                    dateError ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Travellers */}
          <div className="md:col-span-2 relative">
            <label
              htmlFor="travellers"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Travellers
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                id="travellers"
                name="travellers"
                value={form.travellers}
                onChange={update}
                className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent appearance-none bg-white"
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} {i === 0 ? 'traveller' : 'travellers'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date Error Message */}
          {dateError && (
            <div className="md:col-span-12 -mt-2">
              <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2 flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                {dateError}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="md:col-span-12 mt-2 sm:mt-4">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!!dateError}
            >
              <Shield className="w-4 h-4" />
              Find my insurance now
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default HeroSearch
