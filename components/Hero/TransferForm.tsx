'use client'

import React, { useEffect, useState, useRef } from 'react'
import {
  Search,
  MapPin,
  Calendar,
  Clock,
  Users,
  ArrowRightLeft,
  Plane,
  Home,
  ChevronDown,
} from 'lucide-react'
import { toast } from 'react-toastify'
import AutoSuggestInput from '../transfers/AutoSuggestInput'
/** Destination shape as returned by /api/transfers/destinations */
export type Destination = {
  id: number | string
  longitude: string
  latitude: string
  country: string
  city: string
  place: string
  locationCode: string
  type: string // "AP" or "AC" (per your doc)
}

/**
 * TransferSearchForm
 *
 * - Requires user to SELECT origin & destination suggestions (no auto-resolve).
 * - Shows only fields required by the selected origin/destination types.
 * - Submits a minimal payload (no credentials). Server will inject user_id/user_password/access/ip_address.
 */
export default function TransferForm() {
  // free text fields (typing)
  const [pickupText, setPickupText] = useState('')
  const [dropoffText, setDropoffText] = useState('')

  // selected suggestions (must click)
  const [selectedPickup, setSelectedPickup] = useState<Destination | null>(null)
  const [selectedDropoff, setSelectedDropoff] = useState<Destination | null>(
    null
  )

  // suggestion lists
  const [pickupSuggestions, setPickupSuggestions] = useState<Destination[]>([])
  const [dropoffSuggestions, setDropoffSuggestions] = useState<Destination[]>(
    []
  )

  // search basics
  const [journeyType, setJourneyType] = useState<'OneWay' | 'Return'>('OneWay')
  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)
  const [searchCurrency, setSearchCurrency] = useState('USD')
  const [sorting, setSorting] = useState<string | undefined>(undefined)

  // date/time fields (conditionally shown)
  const [arrivalDate, setArrivalDate] = useState('')
  const [arrivalTime, setArrivalTime] = useState('')
  const [departureDate, setDepartureDate] = useState('')
  const [departureTime, setDepartureTime] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [pickupTime, setPickupTime] = useState('')
  const [returnPickupDate, setReturnPickupDate] = useState('')
  const [returnPickupTime, setReturnPickupTime] = useState('')

  // UI helpers / debouncing
  const debounceTimer = useRef<NodeJS.Timeout | null>(null)
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false)
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false)

  // helper: require explicit selection before submitting
  const requiresSelection = (dest: Destination | null, text: string) => {
    return dest === null || dest.place !== text
  }

  // Determine visibility of fields based on selected types
  const pickupType = selectedPickup?.type ?? null
  const dropoffType = selectedDropoff?.type ?? null

  // If any side is airport -> airport-related fields mandatory for certain combos
  const isAirportCombo = () =>
    (pickupType === 'AP' && dropoffType === 'AP') ||
    (pickupType === 'AP' && dropoffType === 'AC') ||
    (pickupType === 'AC' && dropoffType === 'AP')

  // If both AC -> use pickup_date/time (accommodation pickup)
  const isACtoAC = () => pickupType === 'AC' && dropoffType === 'AC'

  // show return pickup fields only for Return journey and when both AC or when necessary
  const showReturnPickup = () =>
    journeyType === 'Return' && (isACtoAC() || true)

  // Fetch suggestions (uses POST /api/transfers/destinations)
  const fetchSuggestions = async (
    query: string,
    type: 'pickup' | 'dropoff'
  ) => {
    if (!query || query.length < 2) {
      type === 'pickup' ? setPickupSuggestions([]) : setDropoffSuggestions([])
      return
    }

    try {
      const res = await fetch('/api/transfers/destinations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination: query }),
      })

      const data = await res.json()
      // we expect an array of destination objects (as provided)
      const list = Array.isArray(data?.destinations)
        ? data.destinations
        : (data ?? [])

      if (type === 'pickup') {
        setPickupSuggestions(list)
        setShowPickupSuggestions(true)
      } else {
        setDropoffSuggestions(list)
        setShowDropoffSuggestions(true)
      }
    } catch (err) {
      toast.error('Failed to load suggestions')
    }
  }

  // Debounced handlers
  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      if (!selectedPickup || selectedPickup.place !== pickupText) {
        fetchSuggestions(pickupText, 'pickup')
      }
    }, 250)
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pickupText])

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      if (!selectedDropoff || selectedDropoff.place !== dropoffText) {
        fetchSuggestions(dropoffText, 'dropoff')
      }
    }, 250)
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dropoffText])

  // Clear selected suggestion if user edits the text after selection
  useEffect(() => {
    if (selectedPickup && pickupText !== selectedPickup.place)
      setSelectedPickup(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pickupText])
  useEffect(() => {
    if (selectedDropoff && dropoffText !== selectedDropoff.place)
      setSelectedDropoff(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dropoffText])

  // When user clicks a suggestion, set selected and clear suggestions
  const handleSelectSuggestion = (
    s: Destination,
    mode: 'pickup' | 'dropoff'
  ) => {
    if (mode === 'pickup') {
      setSelectedPickup(s)
      setPickupText(s.place)
      setPickupSuggestions([])
      setShowPickupSuggestions(false)
    } else {
      setSelectedDropoff(s)
      setDropoffText(s.place)
      setDropoffSuggestions([])
      setShowDropoffSuggestions(false)
    }
  }

  // Build minimal client payload — server will inject credentials and ip_address
  const buildPayload = () => {
    if (!selectedPickup || !selectedDropoff) return null

    const payload: Record<string, any> = {
      // search meta
      search_currency: searchCurrency,
      journey_type: journeyType,
      adults: String(adults),
      children: String(children),
      infants: String(infants),
      sorting: sorting ?? undefined,
      // locations (provider expects pickup_location and dropoff_location codes)
      pickup_location: selectedPickup.locationCode,
      dropoff_location: selectedDropoff.locationCode,
      // geo coordinates (comma separated)
      pickup_location_code: `${selectedPickup.latitude},${selectedPickup.longitude}`,
      pickup_location_type: selectedPickup.type,
      dropoff_location_code: `${selectedDropoff.latitude},${selectedDropoff.longitude}`,
      dropoff_location_type: selectedDropoff.type,
    }

    // airport combos: arrival/departure date/time required (per doc)
    if (isAirportCombo()) {
      if (arrivalDate) payload.arrival_date = arrivalDate
      if (arrivalTime) payload.arrival_time = arrivalTime
      if (departureDate) payload.departure_date = departureDate
      if (departureTime) payload.departure_time = departureTime
    }

    // accommodation-accommodation combos: pickup_date/pickup_time required
    if (isACtoAC()) {
      if (pickupDate) payload.pickup_date = pickupDate
      if (pickupTime) payload.pickup_time = pickupTime
      if (journeyType === 'Return' && returnPickupDate)
        payload.return_pickup_date = returnPickupDate
      if (journeyType === 'Return' && returnPickupTime)
        payload.return_pickup_time = returnPickupTime
    }

    return payload
  }

  // Submit handler — ensure explicit selection and required fields present
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // require explicit picks
    if (!selectedPickup) {
      toast.error('Please select a pickup location from the suggestions.')
      return
    }
    if (!selectedDropoff) {
      toast.error('Please select a dropoff location from the suggestions.')
      return
    }

    // required date/time checks based on combination
    if (isAirportCombo()) {
      if (!arrivalDate || !arrivalTime) {
        toast.error('Arrival date and time are required for airport transfers.')
        return
      }
      if (!departureDate || !departureTime) {
        toast.error(
          'Departure date and time are required for airport transfers.'
        )
        return
      }
    } else if (isACtoAC()) {
      if (!pickupDate || !pickupTime) {
        toast.error(
          'Pickup date and time are required for accommodation transfers.'
        )
        return
      }
      if (
        journeyType === 'Return' &&
        (!returnPickupDate || !returnPickupTime)
      ) {
        toast.error('Return pickup date/time required for return journeys.')
        return
      }
    }

    const payload = buildPayload()
    if (!payload) {
      toast.error('Unable to build search payload.')
      return
    }

    try {
      const res = await fetch('/api/transfers/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Search failed')
      } else {
        toast.success('Search completed')
        // handle results: navigate, set context, or show results
        console.log('search results', data)
      }
    } catch (err) {
      toast.error('Search failed')
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 p-4 md:p-6 text-white">
          <h2 className="text-xl md:text-2xl font-bold mb-2">
            Book Your Transfer
          </h2>
          <p className="text-blue-100">
            Find the perfect transfer for your journey
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            {/* Journey type */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <ArrowRightLeft className="mr-2 h-4 w-4" />
                Journey Type
              </label>
              <div className="relative">
                <select
                  value={journeyType}
                  onChange={(e) => setJourneyType(e.target.value as any)}
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                >
                  <option value="OneWay">One Way</option>
                  <option value="Return">Return</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              </div>
            </div>

            {/* Passengers */}
            <div className="lg:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Users className="mr-2 h-4 w-4" />
                Passengers
              </label>
              <div className="grid grid-cols-3 gap-2">
                <div className="relative">
                  <input
                    type="number"
                    min={1}
                    value={adults}
                    onChange={(e) =>
                      setAdults(Math.max(1, parseInt(e.target.value || '1')))
                    }
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <span className="absolute top-2.5 right-3 text-xs text-gray-500">
                    Adults
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={children}
                    onChange={(e) =>
                      setChildren(Math.max(0, parseInt(e.target.value || '0')))
                    }
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <span className="absolute top-2.5 right-3 text-xs text-gray-500">
                    Children
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={infants}
                    onChange={(e) =>
                      setInfants(Math.max(0, parseInt(e.target.value || '0')))
                    }
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <span className="absolute top-2.5 right-3 text-xs text-gray-500">
                    Infants
                  </span>
                </div>
              </div>
            </div>

            {/* Origin */}
            <div className="lg:col-span-4 relative">
              {/* <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <MapPin className="mr-2 h-4 w-4" />
                Pickup Location
              </label> */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={pickupText}
                  onChange={(e) => setPickupText(e.target.value)}
                  onFocus={() => setShowPickupSuggestions(true)}
                  placeholder="Select City / Hotel / Airport"
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {showPickupSuggestions && pickupSuggestions.length > 0 && (
                  <ul className="absolute z-30 left-0 right-0 bg-white border border-gray-200 mt-1 rounded-lg shadow-lg max-h-56 overflow-auto">
                    {pickupSuggestions.map((s) => (
                      <li
                        key={s.id}
                        className="p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        onClick={() => handleSelectSuggestion(s, 'pickup')}
                      >
                        <div className="flex items-start">
                          {s.type === 'AP' ? (
                            <Plane className="h-5 w-5 text-blue-500 mt-0.5 mr-2" />
                          ) : (
                            <Home className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          )}
                          <div>
                            <div className="font-medium text-gray-900">
                              {s.place}
                            </div>
                            <div className="text-xs text-gray-500">
                              {s.city}, {s.country}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Destination */}
            <div className="lg:col-span-4 relative">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <MapPin className="mr-2 h-4 w-4" />
                Dropoff Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={dropoffText}
                  onChange={(e) => setDropoffText(e.target.value)}
                  onFocus={() => setShowDropoffSuggestions(true)}
                  placeholder="Select City / Hotel / Airport"
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {showDropoffSuggestions && dropoffSuggestions.length > 0 && (
                  <ul className="absolute z-30 left-0 right-0 bg-white border border-gray-200 mt-1 rounded-lg shadow-lg max-h-56 overflow-auto">
                    {dropoffSuggestions.map((s) => (
                      <li
                        key={s.id}
                        className="p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        onClick={() => handleSelectSuggestion(s, 'dropoff')}
                      >
                        <div className="flex items-start">
                          {s.type === 'AP' ? (
                            <Plane className="h-5 w-5 text-blue-500 mt-0.5 mr-2" />
                          ) : (
                            <Home className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          )}
                          <div>
                            <div className="font-medium text-gray-900">
                              {s.place}
                            </div>
                            <div className="text-xs text-gray-500">
                              {s.city}, {s.country}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Date/Time fields - reveal based on selected types */}
            {isAirportCombo() && (
              <>
                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    Arrival Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="date"
                      value={arrivalDate}
                      onChange={(e) => setArrivalDate(e.target.value)}
                      min={
                        departureDate
                          ? new Date(departureDate).toISOString().split('T')[0]
                          : new Date().toISOString().split('T')[0]
                      }
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    Arrival Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="time"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    Departure Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    Departure Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="time"
                      value={departureTime}
                      onChange={(e) => setDepartureTime(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </>
            )}

            {isACtoAC() && (
              <>
                <div className="lg:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    Pickup Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    Pickup Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="time"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                {showReturnPickup() && journeyType === 'Return' && (
                  <>
                    <div className="lg:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                        <Calendar className="mr-2 h-4 w-4" />
                        Return Pickup Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                          type="date"
                          value={returnPickupDate}
                          onChange={(e) => setReturnPickupDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                    <div className="lg:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                        <Clock className="mr-2 h-4 w-4" />
                        Return Pickup Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                          type="time"
                          value={returnPickupTime}
                          onChange={(e) => setReturnPickupTime(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* Search button */}
            <div className="lg:col-span-2 mt-2">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-lg font-semibold flex items-center justify-center transition-colors shadow-md"
              >
                <Search className="mr-2 h-5 w-5" />
                <span className="hidden md:inline">Search</span>
                <span className="md:hidden">Search Transfers</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
