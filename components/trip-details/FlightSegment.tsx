// components/trip/FlightSegment.tsx
import { AirlineType, AirportType } from '@/lib/travelopro/flight-module/types'
import { format } from 'date-fns'
import { Ticket, Users } from 'lucide-react'
import { FaPlane, FaClock, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'

interface FlightSegmentProps {
  flight: any
  airlines: AirlineType[]
  airports: AirportType[]
  index: number
}

const FlightSegment = ({
  flight,
  airlines,
  airports,
  index,
}: FlightSegmentProps) => {
  const airline = airlines.find(
    (a) => a.AirLineCode === flight.MarketingAirlineCode
  )
  const departureAirport = airports.find(
    (a) => a.AirportCode === flight.DepartureAirportLocationCode
  )
  const arrivalAirport = airports.find(
    (a) => a.AirportCode === flight.ArrivalAirportLocationCode
  )

  // console.log(flight)

  return (
    <div className="border border-purple-200 rounded-xl p-4 sm:p-6 hover:border-purple-300 transition-colors duration-200">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 sm:mb-6 gap-4">
        {/* Airline Logo & Info */}
        <div className="flex items-center gap-3 sm:gap-4">
          {airline?.AirLineLogo ? (
            <img
              src={airline.AirLineLogo}
              alt={airline.AirLineName}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain"
            />
          ) : (
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FaPlane className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
          )}
          <div>
            <p className="text-lg sm:text-xl font-bold text-gray-900">
              {airline?.AirLineName || flight.MarketingAirlineCode}{' '}
              {flight.FlightNumber}
            </p>
            <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 sm:gap-2 mt-1">
              <Ticket className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              PNR: {flight.AirlinePNR}
            </p>
          </div>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 sm:gap-4 bg-purple-50 rounded-lg px-3 sm:px-4 py-1.5 sm:py-2">
          <FaClock className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
          <div>
            <p className="text-xs sm:text-sm text-gray-600">Duration</p>
            <p className="font-semibold text-purple-700 text-sm sm:text-base">
              {Math.floor(flight.JourneyDuration / 60)}h{' '}
              {flight.JourneyDuration % 60}m
            </p>
          </div>
        </div>
      </div>

      {/* Departure & Arrival */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4">
        {/* Departure */}
        <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <FaMapMarkerAlt className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-600">
              Departure
            </p>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-primary mb-1 sm:mb-2">
            {flight.DepartureAirportLocationCode}
          </p>
          {departureAirport && (
            <p className="text-xs sm:text-sm text-gray-600 mb-2">
              {departureAirport.AirportName}, {departureAirport.City}
            </p>
          )}
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-gray-700 flex items-center gap-1 sm:gap-2">
              <FaCalendarAlt className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              {format(
                new Date(flight.DepartureDateTime),
                'EEEE, MMMM dd, yyyy'
              )}
            </p>
            <p className="text-gray-700 flex items-center gap-1 sm:gap-2">
              <FaClock className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              {format(new Date(flight.DepartureDateTime), 'hh:mm a')}
            </p>
          </div>
        </div>

        {/* Arrival */}
        <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <FaMapMarkerAlt className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-600">
              Arrival
            </p>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-primary mb-1 sm:mb-2">
            {flight.ArrivalAirportLocationCode}
          </p>
          {arrivalAirport && (
            <p className="text-xs sm:text-sm text-gray-600 mb-2">
              {arrivalAirport.AirportName}, {arrivalAirport.City}
            </p>
          )}
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="text-gray-700 flex items-center gap-1 sm:gap-2">
              <FaCalendarAlt className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              {format(new Date(flight.ArrivalDateTime), 'EEEE, MMMM dd, yyyy')}
            </p>
            <p className="text-gray-700 flex items-center gap-1 sm:gap-2">
              <FaClock className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              {format(new Date(flight.ArrivalDateTime), 'hh:mm a')}
            </p>
          </div>
        </div>
      </div>

      {/* Extra Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-purple-200">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-50 rounded-lg flex items-center justify-center">
            <span className="text-[10px] sm:text-xs font-bold text-blue-600">
              C
            </span>
          </div>
          <div>
            <p className="text-[10px] sm:text-xs text-gray-600">Class</p>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">
              {flight.CabinClassText || 'Economy'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-50 rounded-lg flex items-center justify-center">
            <FaPlane className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs text-gray-600">Aircraft</p>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">
              {flight.AirEquipmentType}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-orange-50 rounded-lg flex items-center justify-center">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-orange-600" />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs text-gray-600">Passengers</p>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">
              {flight.NumberInParty}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlightSegment
