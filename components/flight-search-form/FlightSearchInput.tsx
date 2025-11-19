// components/FlightSearchInput.tsx
import { useState, useMemo, useEffect, useRef } from 'react'
import {
  Plane,
  MapPin,
  Building2,
  SearchX,
  ChevronDown,
  Loader2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { AirportType } from '@/lib/travelopro/flight-module/types'

interface FlightSearchInputProps {
  value: AirportType | null
  onSelect: (airport: AirportType | null) => void
  label: string
  placeholder?: string
  className?: string
  airports: AirportType[]
  isLoading?: boolean
}

const FlightSearchInput: React.FC<FlightSearchInputProps> = ({
  value,
  onSelect,
  label,
  placeholder = 'City, airport or place',
  className,
  airports,
  isLoading,
}) => {
  const [query, setQuery] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedAirport, setSelectedAirport] = useState<AirportType | null>(
    value
  )
  const [isMobile, setIsMobile] = useState(false)

  const wrapperRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Sync with parent value
  useEffect(() => {
    setSelectedAirport(value)
    setQuery(value ? value.City : '')
  }, [value])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close dropdown on Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowDropdown(false)
    }
    if (showDropdown) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [showDropdown])

  const handleSelect = (airport: AirportType) => {
    setSelectedAirport(airport)
    setQuery(airport.City)
    onSelect(airport)
    setShowDropdown(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value
    setQuery(newQuery)
  }

  const filteredAirports = useMemo<AirportType[]>(() => {
    if (isLoading) return []

    const q = query.toLowerCase().trim()
    if (!q || q.length < 2) return airports.slice(0, 20)

    return airports
      .filter(
        (airport: AirportType) =>
          airport.AirportCode.toLowerCase().includes(q) ||
          airport.AirportName.toLowerCase().includes(q) ||
          airport.City.toLowerCase().includes(q) ||
          airport.Country.toLowerCase().includes(q)
      )
      .slice(0, 20)
  }, [query, airports, isLoading])

  const handleButtonClick = () => {
    setShowDropdown((prev) => !prev)
    if (!showDropdown && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }

  return (
    <div
      ref={wrapperRef}
      className={cn('relative h-full w-full p-3 sm:p-5 bg-white', className)}
    >
      {/* Label */}
      <label className="block text-gray-600 text-xs sm:text-sm font-medium">
        {label}
      </label>

      {/* Button that shows current selection */}
      <button
        type="button"
        onClick={handleButtonClick}
        className={
          'w-full flex flex-col items-center text-left transition-all duration-200'
        }
        aria-expanded={showDropdown}
        aria-busy={isLoading}
      >
        <div className="w-full">
          {selectedAirport ? (
            <>
              <h2 className="line-clamp-1 text-lg md:text-2xl font-black text-gray-900">
                {selectedAirport.City}, {selectedAirport.Country}
              </h2>
              <h3 className="text-sm text-gray-500 line-clamp-1">
                {selectedAirport.AirportName} ({selectedAirport.AirportCode})
              </h3>
            </>
          ) : (
            <h2 className="text-left text-3xl font-black line-clamp-1">
              Select City
            </h2>
          )}
        </div>

        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
          {isLoading ? (
            <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
          ) : (
            <ChevronDown
              className={cn(
                'w-4 h-4 text-gray-500 transition-transform',
                showDropdown && 'rotate-180'
              )}
            />
          )}
        </div>
      </button>

      {/* Dropdown with search input inside */}
      {showDropdown && (
        <div
          className={cn(
            'absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-[999] max-h-96 overflow-y-auto',
            isMobile ? 'w-full' : 'w-80 lg:w-96'
          )}
        >
          {/* Search box at top */}
          <div className="sticky top-0 left-0 w-full px-3 py-2 border-b bg-white border-gray-100">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={handleInputChange}
                autoComplete="off"
                className="w-full outline-none text-sm sm:text-base pr-8"
                autoFocus
              />
              {isLoading && (
                <Loader2 className="absolute animate-spin right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 " />
              )}
            </div>
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center p-6 text-gray-500">
              <Loader2 className="w-6 h-6 text-blue-500 animate-spin mb-2" />
              <p className="text-sm font-medium">Loading airports...</p>
            </div>
          ) : filteredAirports.length > 0 ? (
            filteredAirports.map((airport) => (
              <div
                key={airport.AirportCode}
                className="flex items-start gap-3 px-3 sm:px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0"
                onClick={() => handleSelect(airport)}
                role="option"
                tabIndex={0}
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Plane className="w-4 h-4 text-blue-600" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-semibold text-gray-900 text-sm sm:text-base">
                      {airport.City}
                    </span>
                    <span className="text-sm font-mono text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                      {airport.AirportCode}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 line-clamp-1">
                    <Building2 className="w-3 h-3" />
                    {airport.AirportName}
                  </p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {airport.Country}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center gap-3 px-4 py-6 text-gray-500">
              <SearchX className="w-5 h-5 text-red-400 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">No airports found</p>
                <p className="text-xs mt-1">
                  Try searching by city name or airport code
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default FlightSearchInput
