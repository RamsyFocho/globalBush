import { cabinClassMap } from '@/lib/utils'
import { Clock, Plane, MapPin, User, Building2 } from 'lucide-react'
import { getAirlineLogo } from '../flight-search/helperFunc'
import { useFlightBooking } from '@/context/FlightBookingContext'
import Image from 'next/image'
import { useState } from 'react'

const FlightSegment = ({ segment }: { segment: any }) => {
  const { getAirlineLogo } = useFlightBooking()
  const [logoError, setLogoError] = useState(false)

  // Function to format time from ISO string
  const formatTime = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  }

  // Function to format duration
  const formatDuration = (minutes: string) => {
    const mins = parseInt(minutes)
    const hours = Math.floor(mins / 60)
    const remainingMins = mins % 60
    return `${hours}h ${remainingMins}m`
  }

  const flightData = segment.FlightSegment
  const airlineLogo = getAirlineLogo(flightData?.OperatingAirline?.Code)

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4 mb-3 shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Header with airline and flight number */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-0 mb-3 sm:mb-4">
        <div className="flex items-center gap-3">
          {/* Airline Logo with Fallback */}
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-200">
            {airlineLogo && !logoError ? (
              <Image
                src={airlineLogo}
                alt={flightData?.OperatingAirline?.Name}
                fill
                className="object-contain rounded-lg"
                onError={() => setLogoError(true)}
              />
            ) : (
              <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
              {flightData?.OperatingAirline?.Name}
            </h3>
            <p className="text-xs sm:text-sm text-[#a855f7] font-medium truncate">
              Flight {flightData?.OperatingAirline?.Code}{' '}
              {flightData.FlightNumber}
            </p>
          </div>
        </div>
        <div className="text-right sm:text-left">
          <span className="inline-block bg-[#a855f7]/10 text-[#a855f7] text-xs px-2 py-1 rounded-full font-medium border border-[#a855f7]/20">
            {cabinClassMap(flightData.CabinClassCode)}
          </span>
          <p className="text-xs text-gray-500 mt-1">
            {segment.SeatsRemaining?.Number} seats left
          </p>
        </div>
      </div>

      {/* Flight route and timing */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        {/* Departure */}
        <div className="text-center min-w-[60px] sm:min-w-[80px]">
          <div className="text-lg sm:text-xl font-bold text-gray-900">
            {formatTime(flightData.DepartureDateTime)}
          </div>
          <div className="text-xs sm:text-sm font-medium text-[#a855f7]">
            {flightData.DepartureAirportLocationCode}
          </div>
        </div>

        {/* Duration and stops */}
        <div className="flex flex-col items-center mx-2 flex-1 max-w-[120px] sm:max-w-[40%]">
          <div className="flex items-center w-full mb-1">
            <div className="h-0.5 bg-gray-300 flex-1"></div>
            <Plane className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 mx-1 transform rotate-45 flex-shrink-0" />
            <div className="h-0.5 bg-gray-300 flex-1"></div>
          </div>
          <div className="text-xs text-[#a855f7] font-medium whitespace-nowrap">
            {formatDuration(flightData.JourneyDuration)}
          </div>
          <div className="text-xs text-gray-400 mt-1 whitespace-nowrap">
            {segment.StopQuantity === 0
              ? 'Nonstop'
              : `${segment.StopQuantity} stop${
                  segment.StopQuantity > 1 ? 's' : ''
                }`}
          </div>
        </div>

        {/* Arrival */}
        <div className="text-center min-w-[60px] sm:min-w-[80px]">
          <div className="text-lg sm:text-xl font-bold text-gray-900">
            {formatTime(flightData.ArrivalDateTime)}
          </div>
          <div className="text-xs sm:text-sm font-medium text-[#a855f7]">
            {flightData.ArrivalAirportLocationCode}
          </div>
        </div>
      </div>

      {/* Additional flight details */}
      <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 text-xs border-t border-gray-100 pt-3">
        <div className="flex items-center text-gray-600">
          <Clock className="w-3 h-3 text-[#a855f7] mr-2 flex-shrink-0" />
          <span className="truncate">
            Duration: {formatDuration(flightData.JourneyDuration)}
          </span>
        </div>

        <div className="flex items-center text-gray-600">
          <MapPin className="w-3 h-3 text-[#a855f7] mr-2 flex-shrink-0" />
          <span className="truncate">
            Aircraft: {flightData.OperatingAirline?.Equipment || 'N/A'}
          </span>
        </div>

        {/* Optional: Add operating airline on larger screens */}
        <div className="xs:col-span-2 sm:hidden flex items-center text-gray-600">
          <User className="w-3 h-3 text-[#a855f7] mr-2 flex-shrink-0" />
          <span className="truncate">
            Operated by: {flightData.OperatingAirline?.Name}
          </span>
        </div>
      </div>

      {/* E-ticket indicator */}
      {flightData.Eticket && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="inline-flex items-center bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
            E-Ticket Available
          </span>
        </div>
      )}
    </div>
  )
}

export default FlightSegment
