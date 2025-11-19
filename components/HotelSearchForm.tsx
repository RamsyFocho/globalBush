import React, { useState, useEffect, useRef, useCallback } from 'react'
import DepartureAndReturnDateSelector from './Hero/DepartureAndReturnDateSelector'
import { useCurrency } from '@/context/CurrencyContext'
import { cn } from '@/lib/utils'
import {
  MdSearch,
  MdLocationOn,
  MdAdd,
  MdClose,
  MdEdit,
  MdPerson,
  MdChildCare,
} from 'react-icons/md'
import { addDays } from 'date-fns'
import { hotelService, type CitySuggestion } from '@/lib/api/hotel/hotel-service'

interface Occupancy {
  room_no: number
  adult: number
  child: number
  child_age: number[]
}

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(handler)
  }, [value, delay])
  return debouncedValue
}

const OccupancyModal: React.FC<{
  occupancy: Occupancy[]
  onSave: (occupancy: Occupancy[]) => void
  onClose: () => void
}> = ({ occupancy, onSave, onClose }) => {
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

  const updateRoom = (index: number, field: keyof Occupancy, value: any) => {
    setLocalOccupancy((prev) =>
      prev.map((room, i) => (i === index ? { ...room, [field]: value } : room))
    )
  }

  const addRoom = () => {
    setLocalOccupancy((prev) => [
      ...prev,
      { room_no: prev.length + 1, adult: 2, child: 0, child_age: [] },
    ])
  }

  const removeRoom = (index: number) => {
    if (localOccupancy.length > 1) {
      setLocalOccupancy((prev) =>
        prev
          .filter((_, i) => i !== index)
          .map((room, i) => ({ ...room, room_no: i + 1 }))
      )
    }
  }

  const updateChildAge = (
    roomIndex: number,
    childIndex: number,
    age: number
  ) => {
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
  }

  const handleSave = () => {
    onSave(localOccupancy)
    onClose()
  }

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
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    >
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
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
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value={0}>Under 1</option>
                        {Array.from({ length: 17 }, (_, i) => (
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
            className="w-full flex items-center justify-center gap-2 text-blue-600 hover:text-blue-800 py-2 border border-dashed border-blue-300 rounded-lg"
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
            className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}

const HotelSearchForm = ({ initialSearchData, onSearch }) => {
  const [time, setTime] = useState({
    departureDate: initialSearchData?.checkin
      ? new Date(initialSearchData.checkin)
      : new Date(),
    returnDate: initialSearchData?.checkout
      ? new Date(initialSearchData.checkout)
      : addDays(new Date(), 5),
  })

  const [destination, setDestination] = useState({
    city: initialSearchData?.city_name || '',
    country: initialSearchData?.country_name || '',
  })

  const [occupancy, setOccupancy] = useState<Occupancy[]>(
    initialSearchData?.occupancy || [
      { room_no: 1, adult: 2, child: 0, child_age: [] },
    ]
  )

  const { currency } = useCurrency()
  const [isMobile, setIsMobile] = useState(false)
  const [citySuggestions, setCitySuggestions] = useState<CitySuggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showOccupancyModal, setShowOccupancyModal] = useState(false)
  const [isLoadingCities, setIsLoadingCities] = useState(false)
  const suggestionsRef = useRef<HTMLDivElement>(null)
  const [cityInput, setCityInput] = useState(initialSearchData?.city_name || '')
  const debouncedCityInput = useDebounce(cityInput, 350)

  // removed currency/nationality options; currency comes from context

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)

    // removed nationality auto-detect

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

  useEffect(() => {
    const getCitySuggestions = async () => {
      if (debouncedCityInput.length > 1) {
        setIsLoadingCities(true)
        try {
          const requestSuggestion = await fetch('/api/hotels/cities/search', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ debouncedCityInput }),
          })
          const responseSuggestion = await requestSuggestion.json()
          setCitySuggestions(responseSuggestion.cities)
        } catch (e) {
          setCitySuggestions([])
          setShowSuggestions(false)
        } finally {
          setIsLoadingCities(false)
        }
      } else {
        setCitySuggestions([])
        setShowSuggestions(false)
      }
    }
    getCitySuggestions()
  }, [debouncedCityInput])

  const handleSearch = () => {
    const payload = {
      checkin: time.departureDate.toISOString().slice(0, 10),
      checkout: time.returnDate.toISOString().slice(0, 10),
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
    if (onSearch) {
      onSearch(payload)
    }
  }

  const handleTimeChange = (newTime: any) => {
    setTime(newTime)
  }

  const handleCityChange = (value: string) => {
    setCityInput(value)
    setDestination((prev) => ({
      ...prev,
      city: value,
    }))
    if (value.length > 1) {
      setShowSuggestions(true)
    }
  }

  const handleSuggestionClick = (suggestion: CitySuggestion) => {
    setDestination({
      city: suggestion.city_name,
      country: suggestion.country_name,
    })
    setCityInput(suggestion.city_name)
    setShowSuggestions(false)
  }

  const handleOccupancySave = (newOccupancy: Occupancy[]) => {
    setOccupancy(newOccupancy)
  }

  const totalAdults = occupancy.reduce((sum, room) => sum + room.adult, 0)
  const totalChildren = occupancy.reduce((sum, room) => sum + room.child, 0)

  if (isMobile) {
    return (
      <>
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Modify Your Search
            </h2>

            <div className="space-y-3">
              <div
                className="relative flex-1 min-w-[220px]"
                ref={suggestionsRef}
              >
                <MdLocationOn className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => handleCityChange(e.target.value)}
                  onFocus={() =>
                    cityInput.length > 1 && setShowSuggestions(true)
                  }
                  className={cn(
                    'w-full pl-10 pr-3 py-2 rounded-full border bg-white text-base min-w-[220px]',
                    'border-gray-300 outline-none text-gray-900'
                  )}
                  placeholder="Enter city name"
                  autoComplete="off"
                />

                {isLoadingCities && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
                    <div className="text-center text-gray-500">
                      Loading cities...
                    </div>
                  </div>
                )}

                {showSuggestions &&
                  citySuggestions.length > 0 &&
                  !isLoadingCities && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {citySuggestions.map((suggestion) => (
                        <div
                          key={suggestion.id}
                          className="px-4 py-3 cursor-pointer hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                          onMouseDown={() => handleSuggestionClick(suggestion)}
                        >
                          <div className="font-medium">
                            {suggestion.city_name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {suggestion.country_name}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  value={destination.country}
                  onChange={(e) =>
                    setDestination((prev) => ({
                      ...prev,
                      country: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white outline-none text-gray-900 text-lg "
                  placeholder="Enter country name"
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="pt-2">
              <DepartureAndReturnDateSelector
                borderStyle={false}
                calendarMode={'range'}
                value={time}
                onChange={handleTimeChange}
                isMobile={true}
                labels={{ departure: 'Check-in', return: 'Check-out' }}
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rooms & Guests
              </label>
              <button
                onClick={() => setShowOccupancyModal(true)}
                className="w-full p-3 border border-gray-300 rounded-lg text-left hover:bg-gray-50"
              >
                <div className="flex justify-between items-center">
                  <span>
                    {occupancy.length} Room{occupancy.length !== 1 ? 's' : ''}
                  </span>
                  <MdEdit className="text-gray-400" />
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {totalAdults} Adult{totalAdults !== 1 ? 's' : ''},{' '}
                  {totalChildren} Child{totalChildren !== 1 ? 'ren' : ''}
                </div>
              </button>
            </div>

            {/* Currency and nationality removed; currency is sourced from context */}

            <button
              onClick={handleSearch}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MdSearch className="text-xl" />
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
      </>
    )
  }

  return (
    <>
      <div
        className={`bg-white rounded-full max-w-6xl flex items-center h-[84px] border border-gray-200 shadow-sm`}
      >
        <div
          className="flex flex-1 flex-col justify-center max-w-lg px-5 border-r border-gray-200 h-full relative"
          ref={suggestionsRef}
        >
          <label className="text-gray-500 text-sm mb-1">Destination</label>
          <div className="flex gap-2">
            <div className="relative flex-1 min-w-[220px]">
              <MdLocationOn className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={cityInput}
                onChange={(e) => handleCityChange(e.target.value)}
                onFocus={() => cityInput.length > 1 && setShowSuggestions(true)}
                className={cn(
                  'w-full pl-10 pr-3 py-2 rounded-full border bg-white text-base min-w-[220px]',
                  'border-gray-300 outline-none text-gray-900'
                )}
                placeholder="Enter city name"
                autoComplete="off"
              />

              {isLoadingCities && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
                  <div className="text-center text-gray-500">
                    Loading cities...
                  </div>
                </div>
              )}

              {showSuggestions &&
                citySuggestions.length > 0 &&
                !isLoadingCities && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {citySuggestions.map((suggestion) => (
                      <div
                        key={suggestion.id}
                        className="px-4 py-3 cursor-pointer hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                        onMouseDown={() => handleSuggestionClick(suggestion)}
                      >
                        <div className="font-medium">
                          {suggestion.city_name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {suggestion.country_name}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
            </div>
            <input
              type="text"
              value={destination.country}
              onChange={(e) =>
                setDestination((prev) => ({ ...prev, country: e.target.value }))
              }
              className="flex-1 px-3 py-2 rounded-full border border-gray-300 bg-white outline-none text-gray-900 text-sm min-w-[150px]"
              placeholder="Country"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="border-r border-gray-200 h-full">
          <DepartureAndReturnDateSelector
            borderStyle={true}
            calendarMode={'range'}
            value={time}
            onChange={handleTimeChange}
            labels={{ departure: 'Check-in', return: 'Check-out' }}
          />
        </div>

        <div className="flex-1 max-w-sm px-4 border-r border-gray-200 h-full flex items-center">
          <div className="w-full">
            <label className="text-gray-500 text-sm mb-1 block">
              Rooms & Guests
            </label>
            <button
              onClick={() => setShowOccupancyModal(true)}
              className="flex items-center gap-2 text-left hover:text-blue-600 transition-colors"
            >
              <div>
                <span className="text-sm font-medium">
                  {occupancy.length} Room{occupancy.length !== 1 ? 's' : ''}
                </span>
                <div className="text-xs text-gray-600">
                  {totalAdults} Adult{totalAdults !== 1 ? 's' : ''},{' '}
                  {totalChildren} Child{totalChildren !== 1 ? 'ren' : ''}
                </div>
              </div>
              <MdEdit className="text-gray-400" size={16} />
            </button>
          </div>
        </div>

        {/* Currency/Nationality controls removed; currency comes from context */}

        <div
          className={`h-[68px] flex items-center bg-white pr-1 rounded-full`}
        >
          <button
            onClick={handleSearch}
            className="p-4 bg-yellow-500 hover:bg-yellow-600 rounded-full text-white transition-colors ml-2"
            aria-label="Search hotels"
          >
            <MdSearch className="size-6" />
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
    </>
  )
}

export default HotelSearchForm
