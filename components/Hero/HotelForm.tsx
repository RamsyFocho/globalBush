'use client'
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  MdSearch,
  MdLocationOn,
  MdAdd,
  MdClose,
  MdCalendarToday,
  MdExpandMore,
  MdHotel,
  MdRefresh,
} from 'react-icons/md'
import { addDays, format } from 'date-fns'
import { useCurrency } from '@/context/CurrencyContext'
import { cityTrie, CitySuggestion } from '@/lib/utils/citySearch'
import { useGetHotelCities } from '@/lib/react-query/hotel.query'

interface Occupancy {
  room_no: number
  adult: number
  child: number
  child_age: number[]
}

// Convert names like "Yaoundé" to clean ASCII slugs like "yaounde"
function toSlug(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(handler)
  }, [value, delay])
  return debouncedValue
}

// Optimized OccupancyModal with React.memo
const OccupancyModal: React.FC<{
  occupancy: Occupancy[]
  onSave: (occupancy: Occupancy[]) => void
  onClose: () => void
}> = React.memo(({ occupancy, onSave, onClose }) => {
  const [localOccupancy, setLocalOccupancy] = useState<Occupancy[]>(occupancy)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const updateRoom = useCallback(
    (index: number, field: keyof Occupancy, value: any) => {
      setLocalOccupancy((prev) =>
        prev.map((room, i) =>
          i === index ? { ...room, [field]: value } : room
        )
      )
    },
    []
  )

  const addRoom = useCallback(() => {
    setLocalOccupancy((prev) => [
      ...prev,
      { room_no: prev.length + 1, adult: 2, child: 0, child_age: [] },
    ])
  }, [])

  const removeRoom = useCallback(
    (index: number) => {
      if (localOccupancy.length > 1) {
        setLocalOccupancy((prev) =>
          prev
            .filter((_, i) => i !== index)
            .map((room, i) => ({ ...room, room_no: i + 1 }))
        )
      }
    },
    [localOccupancy.length]
  )

  const updateChildAge = useCallback(
    (roomIndex: number, childIndex: number, age: number) => {
      setLocalOccupancy((prev) =>
        prev.map((room, i) => {
          if (i === roomIndex) {
            const newChildAge = [...room.child_age]
            newChildAge[childIndex] = age
            return { ...room, child_age: newChildAge }
          }
          return room
        })
      )
    },
    []
  )

  const handleSave = useCallback(() => {
    onSave(localOccupancy)
    onClose()
  }, [localOccupancy, onSave, onClose])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">Rooms & Guests</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close rooms and guests modal"
            title="Close"
          >
            <MdClose size={24} />
          </button>
        </div>

        <div className="space-y-4">
          {localOccupancy.map((room, roomIndex) => (
            <div
              key={roomIndex}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">Room {room.room_no}</span>
                {localOccupancy.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRoom(roomIndex)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Adults
                  </label>
                  <div className="relative">
                    <select
                      aria-label="Adults"
                      value={room.adult}
                      onChange={(e) =>
                        updateRoom(roomIndex, 'adult', parseInt(e.target.value))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Children
                  </label>
                  <select
                    aria-label="Children"
                    value={room.child}
                    onChange={(e) => {
                      const childrenCount = parseInt(e.target.value)
                      updateRoom(roomIndex, 'child', childrenCount)
                      updateRoom(
                        roomIndex,
                        'child_age',
                        Array(childrenCount).fill(0)
                      )
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700"
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {room.child > 0 && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Children's Ages
                  </label>
                  {Array.from({ length: room.child }, (_, childIndex) => (
                    <div key={childIndex} className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 min-w-[80px]">
                        Child {childIndex + 1}:
                      </span>
                      <select
                        aria-label={`Child ${childIndex + 1} age`}
                        value={room.child_age[childIndex] || 0}
                        onChange={(e) =>
                          updateChildAge(
                            roomIndex,
                            childIndex,
                            parseInt(e.target.value)
                          )
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700"
                      >
                        <option value={0}>Under 1</option>
                        {Array.from({ length: 12 }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1} years
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addRoom}
            className="w-full flex items-center justify-center gap-2 text-purple-600 hover:text-purple-800 py-2 border border-dashed border-purple-300 rounded-lg"
          >
            <MdAdd />
            <span>Add another room</span>
          </button>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
})

OccupancyModal.displayName = 'OccupancyModal'

// Optimized DatePickerModal with React.memo
const DatePickerModal: React.FC<{
  departureDate: Date
  returnDate: Date
  onSave: (departure: Date, returnDate: Date) => void
  onClose: () => void
}> = React.memo(({ departureDate, returnDate, onSave, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const [localDepartureDate, setLocalDepartureDate] = useState(departureDate)
  const [localReturnDate, setLocalReturnDate] = useState(returnDate)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const handleSave = useCallback(() => {
    onSave(localDepartureDate, localReturnDate)
    onClose()
  }, [localDepartureDate, localReturnDate, onSave, onClose])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div ref={modalRef} className="bg-white rounded-2xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">Select Dates</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close date picker"
            title="Close"
          >
            <MdClose size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Check-in
            </label>
            <input
              type="date"
              value={format(localDepartureDate, 'yyyy-MM-dd')}
              onChange={(e) => setLocalDepartureDate(new Date(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-lg text-gray-700"
              id="checkin-input"
              aria-label="Check-in date"
              placeholder="YYYY-MM-DD"
              min={format(new Date(), 'yyyy-MM-dd')}
            />
            <p className="text-xs text-gray-500 mt-1">
              {format(localDepartureDate, 'EEE, d MMM')}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Check-out
            </label>
            <input
              type="date"
              value={format(localReturnDate, 'yyyy-MM-dd')}
              onChange={(e) => setLocalReturnDate(new Date(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-lg text-gray-700"
              id="checkout-input"
              aria-label="Check-out date"
              placeholder="YYYY-MM-DD"
              min={format(addDays(localDepartureDate, 1), 'yyyy-MM-dd')}
            />
            <p className="text-xs text-gray-500 mt-1">
              {format(localReturnDate, 'EEE, d MMM')}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
})

DatePickerModal.displayName = 'DatePickerModal'

// Optimized DestinationModal with React.memo
const DestinationModal: React.FC<{
  value: string
  onChange: (val: string) => void
  suggestions: CitySuggestion[]
  isLoading: boolean
  onSelect: (s: CitySuggestion) => void
  onClose: () => void
}> = React.memo(
  ({ value, onChange, suggestions, isLoading, onSelect, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          modalRef.current &&
          !modalRef.current.contains(event.target as Node)
        ) {
          onClose()
        }
      }
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [onClose])

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div
          ref={modalRef}
          className="bg-white rounded-2xl p-6 w-full max-w-md"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">
              Choose Destination
            </h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
              aria-label="Close destination modal"
              title="Close"
            >
              <MdClose size={24} />
            </button>
          </div>
          <div className="relative">
            <MdLocationOn className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              autoFocus
              className="w-full pl-10 pr-3 py-3 rounded-lg border border-gray-300 bg-white outline-none text-gray-900"
              placeholder="Enter city or hotel name"
            />
          </div>
          {isLoading && (
            <div className="mt-3 text-center text-gray-500">
              Loading cities...
            </div>
          )}
          {!isLoading && suggestions.length > 0 && (
            <div className="mt-3 border border-gray-200 rounded-lg max-h-64 overflow-y-auto">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  onClick={() => onSelect(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b last:border-b-0"
                >
                  <div className="font-medium text-gray-900">
                    {suggestion.city_name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {suggestion.country_name}
                  </div>
                </button>
              ))}
            </div>
          )}
          {!isLoading && suggestions.length === 0 && value.length > 1 && (
            <div className="mt-3 border border-red-200 bg-red-50 text-red-700 rounded-lg p-3 text-sm">
              No cities found. Try a different spelling.
            </div>
          )}
        </div>
      </div>
    )
  }
)

DestinationModal.displayName = 'DestinationModal'

interface HotelFormProps {
  redirect?: boolean
  onSearch?: (payload: any) => void
}

const HotelForm: React.FC<HotelFormProps> = ({
  redirect = true,
  onSearch,
}: HotelFormProps) => {
  const hotelSearchData = useMemo(
    () =>
      typeof window !== 'undefined' && typeof localStorage !== 'undefined'
        ? JSON.parse(localStorage.getItem('hotelSearchData') || '{}')
        : {},
    []
  )

  const [departureDate, setDepartureDate] = useState<Date>(new Date())
  const [returnDate, setReturnDate] = useState<Date>(addDays(new Date(), 5))

  const [destination, setDestination] = useState({
    city: hotelSearchData?.city_name ?? 'Douala',
    country: hotelSearchData?.country_name ?? 'Cameroon',
  })

  const [occupancy, setOccupancy] = useState<Occupancy[]>([
    { room_no: 1, adult: 2, child: 0, child_age: [] },
  ])

  const { currency } = useCurrency()
  const [isMobile, setIsMobile] = useState(false)
  const [citySuggestions, setCitySuggestions] = useState<CitySuggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showOccupancyModal, setShowOccupancyModal] = useState(false)
  const [showDateModal, setShowDateModal] = useState(false)
  const [showDestinationModal, setShowDestinationModal] = useState(false)

  // Use our optimized hook
  const {
    data: citiesData,
    isLoading: isLoadingCities,
    error: citiesError,
  } = useGetHotelCities()

  // Build trie when cities are loaded
  const trieBuiltForRef = useRef<CitySuggestion[] | null>(null)
  useEffect(() => {
    const cityArray = citiesData?.cities ?? []
    if (cityArray.length > 0 && trieBuiltForRef.current !== cityArray) {
      console.log('Building...', cityArray)
      cityTrie.build(cityArray)
      trieBuiltForRef.current = cityArray
    }
  }, [citiesData])

  const allCities: CitySuggestion[] = citiesData?.cities ?? []

  const suggestionsRef = useRef<HTMLDivElement>(null)
  const [cityInput, setCityInput] = useState(
    hotelSearchData?.city_name ?? 'Douala'
  )
  // Debounced user input to reduce recomputations during typing
  const debouncedCityInput = useDebounce(cityInput, 200)
  const [countryInput, setCountryInput] = useState('')

  // Keep country input synced with destination
  useEffect(() => {
    setCountryInput(destination.country)
  }, [destination.country])

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)

    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('resize', checkMobile)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Optimized city search
  const getCitySuggestions = useCallback((query: string) => {
    if (!query.trim()) {
      return cityTrie.getTopCities(7)
    }
    return cityTrie.search(query, 50)
  }, [])

  // Update suggestions when input changes
  useEffect(() => {
    if (isLoadingCities) return
    const suggestions = getCitySuggestions(debouncedCityInput)
    setCitySuggestions(suggestions)
  }, [debouncedCityInput, getCitySuggestions, isLoadingCities])

  const [isLoadingSearch, setIsLoadingSearch] = useState(false)
  const router = useRouter()

  const handleSearch = useCallback(() => {
    setIsLoadingSearch(true)

    if (returnDate <= departureDate) {
      alert('Return date must be after departure date')
      setIsLoadingSearch(false)
      return
    }

    const payload = {
      checkin: format(departureDate, 'yyyy-MM-dd'),
      checkout: format(returnDate, 'yyyy-MM-dd'),
      city_name: destination.city,
      country_name: destination.country,
      occupancy: occupancy.map((room) => ({
        room_no: room.room_no,
        adult: room.adult,
        child: room.child,
        child_age: room.child_age,
      })),
      requiredCurrency: currency,
    }

    localStorage.setItem('hotelSearchData', JSON.stringify(payload))

    if (redirect) {
      router.push(
        `/hotels/${toSlug(destination.city)}?country=${encodeURIComponent(destination.country)}`
      )
    } else if (onSearch) {
      onSearch(payload)
      setIsLoadingSearch(false)
    }
  }, [
    departureDate,
    returnDate,
    destination,
    occupancy,
    currency,
    redirect,
    router,
    onSearch,
  ])

  const handleCityChange = useCallback((value: string) => {
    setCityInput(value)
    setDestination((prev) => ({ ...prev, city: value }))

    if (value.length > 1) {
      setShowSuggestions(true)
    }
  }, [])

  const handleSuggestionClick = useCallback((suggestion: CitySuggestion) => {
    setDestination({
      city: suggestion.city_name,
      country: suggestion.country_name,
    })
    setCityInput(suggestion.city_name)
    setCountryInput(suggestion.country_name)
    setShowSuggestions(false)
  }, [])

  const handleOccupancySave = useCallback((newOccupancy: Occupancy[]) => {
    setOccupancy(newOccupancy)
  }, [])

  const handleDateSave = useCallback((departure: Date, returnDate: Date) => {
    setDepartureDate(departure)
    setReturnDate(returnDate)
  }, [])

  // Calculate totals for display
  const totalAdults = useMemo(
    () => occupancy.reduce((sum, room) => sum + room.adult, 0),
    [occupancy]
  )

  const totalChildren = useMemo(
    () => occupancy.reduce((sum, room) => sum + room.child, 0),
    [occupancy]
  )

  // Seed modal suggestions on open when input is empty
  useEffect(() => {
    if (showDestinationModal && cityInput.trim().length === 0) {
      const topCities = cityTrie.getTopCities(7)
      setCitySuggestions(topCities)
    }
  }, [showDestinationModal, cityInput])

  // Mobile layout
  if (isMobile) {
    return (
      <>
        <div className="bg-white p-2 shadow-lg border border-gray-100">
          {/* <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <MdHotel className="mr-2 text-purple-600" />
            Find Your Perfect Stay
          </h2> */}

          <div className="space-y-4">
            {/* Destination */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination
              </label>
              <button
                onClick={() => setShowDestinationModal(true)}
                className="w-full p-3 border border-gray-300 rounded-lg text-left hover:bg-gray-50 flex justify-between items-center"
              >
                <div className="flex items-center gap-2 text-gray-900">
                  <MdLocationOn className="text-gray-400" />
                  <span className="truncate">
                    {cityInput || 'Enter city or hotel name'}
                  </span>
                </div>
                <MdExpandMore className="text-gray-400" />
              </button>
            </div>

            {/* Dates */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dates
              </label>
              <button
                onClick={() => setShowDateModal(true)}
                className="w-full p-4 border border-gray-300 rounded-xl text-left hover:bg-gray-50 flex justify-between items-center"
              >
                <div>
                  <div className="text-base md:text-lg font-medium text-gray-900">
                    {format(departureDate, 'MMM d')} -{' '}
                    {format(returnDate, 'MMM d')}
                  </div>
                  <div className="text-xs text-gray-500">
                    {Math.ceil(
                      (returnDate.getTime() - departureDate.getTime()) /
                        (1000 * 60 * 60 * 24)
                    )}{' '}
                    nights
                  </div>
                </div>
                <MdCalendarToday className="text-gray-400" />
              </button>
            </div>

            {/* Occupancy (Rooms & Guests) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Guests & Rooms
              </label>
              <button
                onClick={() => setShowOccupancyModal(true)}
                className="w-full p-4 border border-gray-300 rounded-xl text-left hover:bg-gray-50 flex justify-between items-center"
              >
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {totalAdults} Adult{totalAdults !== 1 ? 's' : ''},{' '}
                    {totalChildren} Child{totalChildren !== 1 ? 'ren' : ''}
                  </div>
                  <div className="text-xs text-gray-500">
                    {occupancy.length} Room{occupancy.length !== 1 ? 's' : ''}
                  </div>
                </div>
                <MdExpandMore className="text-gray-400" />
              </button>
            </div>

            {/* Country */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <input
                type="text"
                disabled
                value={countryInput}
                onChange={(e) => {
                  setCountryInput(e.target.value)
                  setDestination((prev) => ({
                    ...prev,
                    country: e.target.value,
                  }))
                }}
                className="w-full p-4 border border-gray-300 rounded-xl text-left text-base text-gray-700"
                placeholder="Enter country"
              />
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              disabled={isLoadingSearch}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              {isLoadingSearch ? (
                <MdRefresh className="animate-spin text-xl" />
              ) : (
                <MdSearch className="text-xl" />
              )}
              <span>Search Hotels</span>
            </button>
          </div>
        </div>

        {showOccupancyModal && (
          <OccupancyModal
            occupancy={occupancy}
            onSave={handleOccupancySave}
            onClose={() => setShowOccupancyModal(false)}
          />
        )}

        {showDateModal && (
          <DatePickerModal
            departureDate={departureDate}
            returnDate={returnDate}
            onSave={handleDateSave}
            onClose={() => setShowDateModal(false)}
          />
        )}

        {showDestinationModal && (
          <DestinationModal
            value={cityInput}
            onChange={handleCityChange}
            suggestions={citySuggestions}
            isLoading={isLoadingCities}
            onSelect={(s) => {
              handleSuggestionClick(s)
              setShowDestinationModal(false)
            }}
            onClose={() => setShowDestinationModal(false)}
          />
        )}
      </>
    )
  }

  // Desktop layout
  return (
    <>
      <div className="bg-white relative shadow-lg w-full max-w-7xl mx-auto">
        {/* Content */}
        <div className="space-y-6 p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            {/* Destination */}
            <div className="lg:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination
              </label>
              <div className="relative" ref={suggestionsRef}>
                <MdLocationOn className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => handleCityChange(e.target.value)}
                  onFocus={() => {
                    const trimmed = cityInput.trim()
                    if (trimmed.length > 1) {
                      setShowSuggestions(true)
                    } else if (allCities.length > 0) {
                      const topCities = cityTrie.getTopCities(7)
                      setCitySuggestions(topCities)
                      setShowSuggestions(true)
                    }
                  }}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 bg-white outline-none text-gray-900 text-base"
                  placeholder="Enter city only..."
                  autoComplete="off"
                  required
                />

                {isLoadingCities && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
                    <div className="text-center text-gray-500">
                      Loading cities...
                    </div>
                  </div>
                )}

                {showSuggestions &&
                  !isLoadingCities &&
                  (citySuggestions.length > 0 ? (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {citySuggestions.map((suggestion) => (
                        <div
                          key={suggestion.id}
                          className="px-4 py-3 cursor-pointer hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                          onMouseDown={() => handleSuggestionClick(suggestion)}
                        >
                          <div className="font-medium text-gray-900">
                            {suggestion.city_name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {suggestion.country_name}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    cityInput.length > 1 && (
                      <div className="absolute z-10 w-full mt-1 bg-red-50 border border-red-200 rounded-lg shadow-lg p-3 text-sm text-red-700">
                        No cities found for "{cityInput}". Try another spelling.
                      </div>
                    )
                  ))}
              </div>
            </div>

            {/* Dates */}
            <div className="lg:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-in / Check-out
              </label>
              <button
                onClick={() => setShowDateModal(true)}
                className="w-full p-4 border border-gray-300 rounded-xl text-left hover:bg-gray-50 flex justify-between items-center"
              >
                <div>
                  <div className="text-base font-medium text-gray-900">
                    {format(departureDate, 'MMM d')} -{' '}
                    {format(returnDate, 'MMM d')}
                  </div>
                  <div className="text-xs text-gray-500">
                    {Math.ceil(
                      (returnDate.getTime() - departureDate.getTime()) /
                        (1000 * 60 * 60 * 24)
                    )}{' '}
                    nights
                  </div>
                </div>
                <MdCalendarToday className="text-gray-400" />
              </button>
            </div>

            {/* Country */}
            <div className="lg:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <input
                type="text"
                disabled
                value={countryInput}
                onChange={(e) => {
                  setCountryInput(e.target.value)
                  setDestination((prev) => ({
                    ...prev,
                    country: e.target.value,
                  }))
                }}
                className="w-full p-4 border border-gray-300 rounded-xl text-left text-gray-700"
                placeholder="Enter country"
              />
            </div>

            {/* Occupancy */}
            <button
              onClick={() => setShowOccupancyModal(true)}
              className="text-gray-700 border-2 lg:col-span-3 bg-white/10 hover:bg-white/20 px-4 py-3 rounded-xl font-medium flex items-center gap-2"
            >
              <span>
                {totalAdults} Adult{totalAdults !== 1 ? 's' : ''},{' '}
                {totalChildren} Child{totalChildren !== 1 ? 'ren' : ''} •{' '}
                {occupancy.length} Room
                {occupancy.length !== 1 ? 's' : ''}
              </span>
              <MdExpandMore className="opacity-80" />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-5 bg-white border-t-2">
          <button
            onClick={handleSearch}
            disabled={isLoadingSearch}
            className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-purple-400 text-white py-4 px-8 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-200 text-lg uppercase shadow-lg"
          >
            {isLoadingSearch ? (
              <MdRefresh className="animate-spin text-xl" />
            ) : (
              <MdSearch className="text-xl" />
            )}
            <span>Search Hotels</span>
          </button>
        </div>
      </div>

      {showOccupancyModal && (
        <OccupancyModal
          occupancy={occupancy}
          onSave={handleOccupancySave}
          onClose={() => setShowOccupancyModal(false)}
        />
      )}

      {showDateModal && (
        <DatePickerModal
          departureDate={departureDate}
          returnDate={returnDate}
          onSave={handleDateSave}
          onClose={() => setShowDateModal(false)}
        />
      )}

      {showDestinationModal && (
        <DestinationModal
          value={cityInput}
          onChange={handleCityChange}
          suggestions={citySuggestions}
          isLoading={isLoadingCities}
          onSelect={(s) => {
            handleSuggestionClick(s)
            setShowDestinationModal(false)
          }}
          onClose={() => setShowDestinationModal(false)}
        />
      )}
    </>
  )
}

export default React.memo(HotelForm)
