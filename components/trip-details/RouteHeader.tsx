// components/trip/RouteHeader.tsx
import { AirportType } from '@/lib/travelopro/flight-module/types'
import { FaPlane } from 'react-icons/fa'

interface RouteHeaderProps {
  origin: string
  destination: string
  airports: AirportType[]
}

const RouteHeader = ({ origin, destination, airports }: RouteHeaderProps) => {
  const originAirport = airports.find((a) => a.AirportCode === origin)
  const destinationAirport = airports.find((a) => a.AirportCode === destination)

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 bg-gray-50 rounded-xl p-4 sm:p-6 border border-purple-200">
      {/* Origin */}
      <div className="text-center">
        <p className="text-xl sm:text-2xl font-bold">{origin}</p>
        {originAirport && (
          <p className="text-xs sm:text-sm text-gray-700 mt-1">
            {originAirport.City}, {originAirport.Country}
          </p>
        )}
        <p className="text-xs text-gray-500 mt-1">Departure</p>
      </div>

      {/* Plane + Dots */}
      <div className="flex items-center gap-2 sm:gap-3 text-primary my-3 sm:my-0">
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"></div>
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"></div>
        <FaPlane className="w-5 h-5 sm:w-6 sm:h-6 transform rotate-45" />
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"></div>
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"></div>
      </div>

      {/* Destination */}
      <div className="text-center">
        <p className="text-xl sm:text-2xl font-bold">{destination}</p>
        {destinationAirport && (
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            {destinationAirport.City}, {destinationAirport.Country}
          </p>
        )}
        <p className="text-xs text-gray-400 mt-1">Destination</p>
      </div>
    </div>
  )
}

export default RouteHeader
