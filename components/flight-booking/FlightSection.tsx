import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Plane,
  Clock,
  MapPin,
} from 'lucide-react'
import FlightSegment from './FlightSegment'
import { useFlightBooking } from '@/context/FlightBookingContext'
import Image from 'next/image'
import { useState } from 'react'
import { cabinClassMap } from '@/lib/utils'

const FlightSection = ({
  flightSegments,
  title,
}: {
  flightSegments: any
  title?: string
}) => {
  const [expandSection, setExpandSection] = useState(false)
  const { getAirlineLogo, getAirport } = useFlightBooking()

  const totalStops = flightSegments?.TotalStops || 0
  const flights = flightSegments?.OriginDestinationOption || []
  const firstFlight = flights[0]?.FlightSegment
  const lastFlight = flights[flights.length - 1]?.FlightSegment

  // Calculate total duration
  const calculateTotalDuration = () => {
    if (!firstFlight || !lastFlight) return ''

    const departureTime = new Date(firstFlight.DepartureDateTime)
    const arrivalTime = new Date(lastFlight.ArrivalDateTime)
    const durationMs = arrivalTime.getTime() - departureTime.getTime()

    const hours = Math.floor(durationMs / (1000 * 60 * 60))
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60))

    return `${hours}h ${minutes}m`
  }

  const firstOutboundAirlineCode = firstFlight?.OperatingAirline?.Code
  const firstOutboundAirlineName = firstFlight?.OperatingAirline?.Name
  const firstOutboundAirlineLogo = getAirlineLogo(firstOutboundAirlineCode)

  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
      <div
        className="flex items-start sm:items-center justify-between p-3 sm:p-4 cursor-pointer"
        onClick={() => setExpandSection((prev) => !prev)}
      >
        <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
          {/* Airline Logo */}
          <div className="flex-shrink-0">
            {firstOutboundAirlineLogo ? (
              <Image
                src={firstOutboundAirlineLogo}
                alt={firstOutboundAirlineName || 'Airline'}
                width={48}
                height={48}
                className="rounded-full object-contain w-10 h-10 sm:w-12 sm:h-12"
              />
            ) : (
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <Plane className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
              </div>
            )}
          </div>

          {/* Flight Information */}
          <div className="flex-1 min-w-0">
            {/* Airline and Flight Number */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2">
              <h2 className="text-sm font-semibold text-gray-900 truncate">
                {firstOutboundAirlineName}
              </h2>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded hidden sm:inline-block">
                {firstFlight?.OperatingAirline?.FlightNumber ||
                  firstFlight?.FlightNumber}
              </span>
            </div>

            {/* Route and Cities */}
            <div className="flex items-center gap-2 mb-2">
              {/* Departure */}
              <div className="text-center min-w-[50px]">
                <div className="text-lg sm:text-xl font-bold text-gray-900">
                  {firstFlight?.DepartureAirportLocationCode}
                </div>
                <div className="text-xs text-gray-600 truncate hidden xs:block">
                  {getAirport(firstFlight?.DepartureAirportLocationCode)?.City}
                </div>
              </div>

              {/* Duration Arrow */}
              <div className="flex flex-col items-center mx-1 sm:mx-2 flex-shrink-0">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                <span className="text-xs text-gray-500 mt-1 whitespace-nowrap">
                  {calculateTotalDuration()}
                </span>
              </div>

              {/* Arrival */}
              <div className="text-center min-w-[50px]">
                <div className="text-lg sm:text-xl font-bold text-gray-900">
                  {lastFlight?.ArrivalAirportLocationCode}
                </div>
                <div className="text-xs text-gray-600 truncate hidden xs:block">
                  {getAirport(lastFlight?.ArrivalAirportLocationCode)?.City}
                </div>
              </div>
            </div>

            {/* Flight Details */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-600">
              {/* Time */}
              <div className="flex items-center">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
                <span className="whitespace-nowrap">
                  {firstFlight &&
                    new Date(firstFlight.DepartureDateTime).toLocaleTimeString(
                      [],
                      {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: false,
                      }
                    )}
                </span>
              </div>

              <span className="text-gray-400 hidden sm:inline">•</span>

              {/* Date */}
              <span className="whitespace-nowrap">
                {formatDate(firstFlight?.DepartureDateTime)}
              </span>

              <span className="text-gray-400 hidden sm:inline">•</span>

              {/* Stops */}
              <span className="whitespace-nowrap">
                {totalStops === 0
                  ? 'Nonstop'
                  : `${totalStops} Stop${totalStops > 1 ? 's' : ''}`}
              </span>

              <span className="text-gray-400 hidden sm:inline">•</span>

              {/* Class */}
              <span className="whitespace-nowrap hidden sm:inline">
                {firstFlight && cabinClassMap(firstFlight.CabinClassCode)}
              </span>

              {/* Mobile-only flight number */}
              <span className="sm:hidden text-gray-500 bg-gray-100 px-2 py-0.5 rounded text-xs">
                {firstFlight?.OperatingAirline?.FlightNumber ||
                  firstFlight?.FlightNumber}
              </span>
            </div>
          </div>
        </div>

        {/* Booking Class and Expand Button */}
        <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 flex-shrink-0 ml-2">
          <div className="text-right hidden sm:block">
            <span className="text-sm text-primary block whitespace-nowrap">
              {firstFlight?.ResBookDesigCode || 'N/A'}
            </span>
            <span className="text-xs text-gray-500 block mt-1">
              Booking Class
            </span>
          </div>
          {expandSection ? (
            <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
          )}
        </div>
      </div>

      {/* Expanded Section */}
      {expandSection && (
        <div className="px-3 sm:px-4 pb-3 sm:pb-4 border-t border-gray-100">
          <div className="pt-3 sm:pt-4">
            <h3 className="text-sm sm:text-md font-semibold text-gray-800 mb-3 flex items-center">
              <Plane className="w-4 h-4 mr-2" />
              Flight Details
            </h3>

            {flights.map((segment: any, index: number) => (
              <div key={index}>
                <FlightSegment segment={segment} />
                {index < flights.length - 1 && (
                  <div className="my-3 sm:my-4 px-4 sm:px-6 py-2 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center text-xs sm:text-sm text-blue-700">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                      <span className="break-words">
                        Layover at{' '}
                        {segment.FlightSegment.ArrivalAirportLocationCode} •
                        Duration:{' '}
                        {segment.StopQuantityInfo?.Duration
                          ? `${Math.floor(
                              parseInt(segment.StopQuantityInfo.Duration) / 60
                            )}h ${
                              parseInt(segment.StopQuantityInfo.Duration) % 60
                            }m`
                          : 'N/A'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Summary */}
            <div className="mt-3 sm:mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-xs sm:text-sm text-gray-700 space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Total Journey Time:</span>
                  <span className="font-semibold">
                    {calculateTotalDuration()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Seats Available:</span>
                  <span className="font-semibold">
                    {flights[0]?.SeatsRemaining?.Number || 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Booking Class:</span>
                  <span className="font-semibold text-primary">
                    {firstFlight?.ResBookDesigCode || 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FlightSection
