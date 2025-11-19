import { Plane } from 'lucide-react'
import { formatDate, formatTime } from './helperFunc'
import { useFlightSearch } from '@/context/FlightSearchContext'
import Image from 'next/image'

const FlightSegmentCard = ({
  segment,
  isReturn = false,
}: {
  segment: any
  isReturn?: boolean
}) => {
  const { getAirport, getAirline } = useFlightSearch()
  const { FlightSegment } = segment
  const { OperatingAirline } = FlightSegment
  return (
    <div className="bg-gray-50 rounded-xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div
            className={`w-10 h-10 rounded-full ${getAirline(
              OperatingAirline?.Code
            )} flex items-center justify-center text-white font-bold text-sm`}
          >
            {getAirline(OperatingAirline?.Code || 'BA')?.AirLineLogo ? (
              <Image
                src={
                  getAirline(OperatingAirline?.Code || 'BA')?.AirLineLogo || ''
                }
                alt="Airline logo"
                width={84}
                height={40}
                className="object-contain max-w-full max-h-full"
              />
            ) : null}
            {OperatingAirline?.Code}
          </div>
          <div>
            <p className="font-semibold text-gray-900">
              {OperatingAirline?.Name}
            </p>
            <p className="text-sm text-gray-600">
              Flight {FlightSegment.FlightNumber}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            {isReturn ? 'Return' : 'Outbound'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-left w-16 sm:w-20">
          <p className="text-xl font-bold text-gray-900">
            {formatTime(FlightSegment.DepartureDateTime)}
          </p>
          <p className="test-sm font-meduim line-clamp-1 max-w-20">
            {getAirport(FlightSegment?.DepartureAirportLocationCode)?.City}
          </p>
          <p className="text-sm text-gray-500">
            {formatDate(FlightSegment?.DepartureDateTime)}
          </p>
        </div>

        <div className="flex-1 mx-6 relative">
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <div className="flex-1 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-2"></div>
            <Plane className="w-4 h-4 text-purple-500" />
            <div className="flex-1 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 mx-2"></div>
            <div className="w-2 h-2 rounded-full bg-pink-500"></div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-1">
            {Math.round(FlightSegment?.JourneyDuration / 60)}h{' '}
            {FlightSegment?.JourneyDuration % 60}m
          </p>
        </div>

        <div className="text-right sm:w-16 w-20">
          <p className="text-xl font-bold text-gray-900">
            {formatTime(FlightSegment?.ArrivalDateTime)}
          </p>

          <p className="test-sm font-meduim line-clamp-1 max-w-20 text-right">
            {getAirport(FlightSegment?.ArrivalAirportLocationCode)?.City}
          </p>

          <p className="text-sm text-gray-500">
            {formatDate(FlightSegment?.ArrivalDateTime)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default FlightSegmentCard
