import {
  ChevronDown,
  ChevronUp,
  Luggage,
  Plane,
  Heart,
  X,
  Clock,
  Calendar,
  MapPin,
  ArrowRight,
} from 'lucide-react'
import React, { useState } from 'react'
import { calculateTotalDuration, formatDate, formatTime } from './helperFunc'
import FlightSegmentCard from './FlightSegmentCard'
import { cabinClassMap, cn, formatCurrency } from '../../lib/utils'
import { useCurrency } from '@/context/CurrencyContext'
import { useFlightSearch } from '@/context/FlightSearchContext'
import Image from 'next/image'

const FlightMain = ({
  flight,
  id,
  expandedFlight,
  setExpandedFlight,
}: {
  flight: any
  id: string
  expandedFlight: string | null
  setExpandedFlight: (value: string | null) => void
}) => {
  const { currency } = useCurrency()
  const { getAirline, getAirport } = useFlightSearch()
  const itinerary = flight.FareItinerary
  const fareInfo = itinerary.AirItineraryFareInfo
  const fare = fareInfo.ItinTotalFares.TotalFare
  const isRefundable = fareInfo.IsRefundable === 'Yes'

  // Get all origin-destination options
  const originDestinationOptions = itinerary.OriginDestinationOptions || []

  // Segments
  const outboundSegments =
    originDestinationOptions[0]?.OriginDestinationOption || []
  const returnSegments = originDestinationOptions[1]?.OriginDestinationOption
  // console.log('returnSegments ===>>', returnSegments)
  if (!outboundSegments.length) {
    return (
      <div className="bg-white rounded-xl border border-red-200 p-4 sm:p-6">
        <p className="text-red-600 text-sm sm:text-base">
          Invalid flight data - no segments found
        </p>
      </div>
    )
  }

  const firstOutbound = outboundSegments[0].FlightSegment
  const lastOutbound =
    outboundSegments[outboundSegments.length - 1].FlightSegment

  // Airline info
  const firstOutboundAirlineCode = firstOutbound?.OperatingAirline?.Code
  const firstOutboundAirlineLogo = getAirline(
    firstOutboundAirlineCode
  )?.AirLineLogo
  const firstOutboundAirlineName = firstOutbound?.OperatingAirline?.Name

  // Return
  const firstReturn = returnSegments?.[0].FlightSegment
  const lastReturn = returnSegments?.[returnSegments.length - 1].FlightSegment

  const firstReturnAirlineCode = firstReturn?.OperatingAirline?.Code
  const firstReturnAirlineLogo = getAirline(firstReturnAirlineCode)?.AirLineLogo
  const firstReturnAirlineName = firstReturn?.OperatingAirline?.Name

  // Baggage info from fare breakdown
  const cabinClass = cabinClassMap(firstOutbound?.CabinClassCode)

  // Check if flight arrives next day
  const arrivalDate = new Date(lastOutbound.ArrivalDateTime)
  const departureDate = new Date(firstOutbound.DepartureDateTime)
  const arrivesNextDay = arrivalDate.getDate() !== departureDate.getDate()

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4 shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Header with route, date and refundable badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 pb-2 gap-2 sm:gap-0">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1 sm:gap-2">
            <p className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-1 max-w-[80px] sm:max-w-20">
              {getAirport(firstOutbound.DepartureAirportLocationCode)?.City}
            </p>
            <ArrowRight className="h-4 w-4 flex-shrink-0" />
            <p className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-1 max-w-[80px] sm:max-w-20">
              {getAirport(lastOutbound.ArrivalAirportLocationCode)?.City}
            </p>
          </div>
          <div className="flex items-center text-xs sm:text-sm text-gray-500">
            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
            <span>{formatDate(firstOutbound.DepartureDateTime)}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {arrivesNextDay && (
            <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-medium whitespace-nowrap">
              ARRIVES NEXT DAY
            </span>
          )}
          <span
            className={cn(
              'px-2 sm:px-3 py-1 rounded text-xs leading-none font-medium whitespace-nowrap',
              isRefundable
                ? 'bg-blue-100 text-blue-700'
                : 'bg-red-100 text-red-600'
            )}
          >
            {isRefundable ? 'REFUNDABLE' : 'NON-REFUNDABLE'}
          </span>
        </div>
      </div>

      {/* Main flight info row */}
      <div className="px-3 sm:px-4 pb-3 sm:pb-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 sm:gap-0">
          {/* Airline logo and info */}
          <div className="flex items-center w-full sm:w-auto">
            {firstOutboundAirlineLogo ? (
              <div className="w-8 h-8 sm:w-10 sm:h-10 mr-3 relative flex-shrink-0">
                <Image
                  src={firstOutboundAirlineLogo}
                  alt={firstOutboundAirlineName || 'Airline logo'}
                  width={40}
                  height={40}
                  className="object-contain rounded-full"
                />
              </div>
            ) : (
              <div className="w-8 h-8 sm:w-10 sm:h-10 mr-3 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
            )}
            <div className="min-w-0 flex-1 sm:flex-none">
              <div className="font-medium text-gray-900 text-sm truncate">
                {firstOutboundAirlineName}
              </div>
              <div className="text-xs text-gray-500 truncate">
                {firstOutboundAirlineCode}-{firstOutbound.FlightNumber}
              </div>
              <div className="text-xs text-gray-500 truncate">{cabinClass}</div>
            </div>
          </div>

          {/* Flight times and route */}
          <div className="w-full flex flex-col  gap-3 items-center justify-center">

            <div className="flex items-center justify-between w-full sm:flex-1 sm:justify-center">
              {/* Departure */}
              <div className="text-center min-w-[70px] sm:min-w-24">
                <div className="text-lg sm:text-xl font-bold text-gray-900">
                  {formatTime(firstOutbound.DepartureDateTime)}
                </div>
                <div className="text-sm font-medium text-gray-700">
                  {firstOutbound.DepartureAirportLocationCode} - {formatDate(firstOutbound.DepartureDateTime)}
                </div>
                <div className="text-xs text-gray-500 line-clamp-1 hidden xs:block">
                  {
                    getAirport(firstOutbound?.DepartureAirportLocationCode)
                      ?.AirportName
                  }
                </div>
              </div>

              {/* Duration and stops */}
              <div className="flex-1 mx-2 sm:mx-4 max-w-[120px] sm:max-w-none ">
                <div className="relative mt-4">
                  <div className="border-t-2 border-gray-300"></div>
                  <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 bg-gray-300 w-2 h-2 rounded-full"></div>
                </div>
                <div className="text-center mt-2">
                  <div className="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">
                    {calculateTotalDuration(outboundSegments)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {outboundSegments.length - 1 === 0
                      ? 'Nonstop'
                      : `${outboundSegments.length - 1} stop${
                          outboundSegments.length - 1 > 1 ? 's' : ''
                        }`}
                  </div>
                </div>
              </div>

              {/* Arrival */}
              <div className="text-center min-w-[70px] sm:min-w-24">
                <div className="text-lg sm:text-xl font-bold text-gray-900">
                  {formatTime(lastOutbound.ArrivalDateTime)}
                </div>
                <div className="text-sm font-medium text-gray-700">
                  {lastOutbound.ArrivalAirportLocationCode} - {formatDate(lastOutbound.ArrivalDateTime)}
                </div>
                <div className="text-xs text-gray-500 line-clamp-1 hidden xs:block">
                  {
                    getAirport(lastOutbound.ArrivalAirportLocationCode)
                      ?.AirportName
                  }
                </div>
              </div>
            </div>

            {/* Flight times and route(RETURN if there's) */}
            {returnSegments && (
              <div className="flex items-center justify-between w-full sm:flex-1 sm:justify-center">
                {/* Departure */}
                <div className="text-center min-w-[70px] sm:min-w-24">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">
                    {formatTime(firstReturn.DepartureDateTime)}
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    {firstReturn.DepartureAirportLocationCode} - {formatDate(firstReturn.DepartureDateTime)}
                  </div>
                  <div className="text-xs text-gray-500 line-clamp-1 hidden xs:block">
                    {
                      getAirport(firstReturn?.DepartureAirportLocationCode)
                        ?.AirportName
                    }
                  </div>
                </div>

                {/* Duration and stops */}
                <div className="flex-1 mx-2 sm:mx-4 max-w-[120px] sm:max-w-none">
                  <div className="relative mt-4">
                    <div className="border-t-2 border-gray-300"></div>
                    <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 bg-gray-300 w-2 h-2 rounded-full"></div>
                  </div>
                  <div className="text-center mt-2">
                    <div className="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">
                      {calculateTotalDuration(returnSegments)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {returnSegments.length - 1 === 0
                        ? 'Nonstop'
                        : `${returnSegments.length - 1} stop${
                            returnSegments.length - 1 > 1 ? 's' : ''
                          }`}
                    </div>
                  </div>
                </div>

                {/* Arrival */}
                <div className="text-center min-w-[70px] sm:min-w-24">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">
                    {formatTime(lastReturn.ArrivalDateTime)}
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    {lastReturn.ArrivalAirportLocationCode} - {formatDate(lastReturn.DepartureDateTime)}
                  </div>
                  <div className="text-xs text-gray-500 line-clamp-1 hidden xs:block">
                    {
                      getAirport(lastReturn.ArrivalAirportLocationCode)
                        ?.AirportName
                    }
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Bottom row with price and expand button */}
        <div className="flex items-center justify-between mt-3 sm:mt-4 pt-3 border-t border-gray-100">
          <div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">
              {formatCurrency(fare.Amount, currency)}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">
              Total round trip price
            </div>
          </div>

          <button
            onClick={() => setExpandedFlight(expandedFlight === id ? null : id)}
            className="flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            {expandedFlight === id ? (
              <>
                <span className="hidden sm:inline">Hide details</span>
                <span className="sm:hidden">Hide</span>
                <ChevronUp className="ml-1 h-4 w-4" />
              </>
            ) : (
              <>
                <span className="hidden sm:inline">Flight details</span>
                <span className="sm:hidden">Details</span>
                <ChevronDown className="ml-1 h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default FlightMain
