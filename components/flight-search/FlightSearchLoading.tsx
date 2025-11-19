// components/flight-search/FlightSearchLoading.tsx
'use client'

import { useFlightSearchStore } from '@/stores/flight-search-store'
import {
  Info,
  ArrowRight,
  Calendar,
  Clock,
  RefreshCw,
  MapPin,
  PlaneTakeoff,
  PlaneLanding,
  Plane,
  Luggage,
} from 'lucide-react'

export default function FlightSearchLoading({ title }: { title?: string }) {
  const { segments } = useFlightSearchStore()

  const formatDate = (dateString: Date | string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  const formatTime = (dateString: Date | string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  }

  return (
    <div className="space-y-6 py-8 w-full">
      {/* Header */}
      <div className="text-center">
        <p className="font-bold text-xl text-gray-800 mb-2 flex items-center justify-center gap-2">
          <PlaneTakeoff className="w-6 h-6 text-primary animate-pulse" />
          {title || 'Searching for flights...'}
        </p>
        <p className="text-sm text-gray-600">Finding the best options for your journey</p>
      </div>

      {/* Enhanced loading animation */}
      <div className="flex justify-center">
        <div className="relative">
          <div className="absolute top-1/2 left-1/2  p-2 transform -translate-x-1/2 -translate-y-1/2">
            <RefreshCw className="animate-spin w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Flight Segments Information */}
      {segments && segments.length > 0 && (
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            Your Journey
          </h3>

          <div className="space-y-6">
            {segments.map((segment, index) => (
              <div key={index} className="space-y-4">
                {/* Outbound Flight */}
                <div className="bg-white rounded-lg p-4 border border-blue-100">
                  <div className="flex items-center justify-between">
                    {/* Departure */}
                    <div className="flex items-center gap-2.5">
                      <div className="bg-white rounded-full p-2 shadow-sm border">
                        <PlaneTakeoff className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-lg line-clamp-1">
                          {segment?.from?.City} ({segment?.from?.AirportCode})
                        </div>
                        <div className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="line-clamp-1">
                            {segment?.from?.AirportName}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="mx-4">
                      <ArrowRight className="w-6 h-6" />
                    </div>

                    {/* Arrival */}
                    <div className="flex items-center justify-end gap-3">
                      <div className="bg-white rounded-full p-2 shadow-sm border">
                        <PlaneLanding className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-lg line-clamp-1">
                          {segment?.to?.City} ({segment?.to?.AirportCode})
                        </div>
                        <div className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="line-clamp-1">
                            {segment?.to?.AirportName}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Date and Time Information */}
                  <div className="mt-4 pt-4 border-t border-blue-200 grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-1">
                        <Calendar className="w-4 h-4" />
                        Departure
                      </div>
                      <div className="font-semibold text-gray-900">
                        {formatDate(segment?.departureDate)}
                      </div>
                    </div>

                    {segment?.returnDate && (
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-1">
                          <Calendar className="w-4 h-4" />
                          Return
                        </div>
                        <div className="font-semibold text-gray-900">
                          {formatDate(segment?.returnDate)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Updated Loading skeleton to match FlightMain */}
      <div className="space-y-4 max-w-4xl mx-auto">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="animate-pulse bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm"
          >
            {/* Header with route and badges skeleton */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 pb-2 gap-2 sm:gap-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                  <ArrowRight className="h-4 w-4 flex-shrink-0 text-gray-300" />
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1 text-gray-300" />
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-6 bg-gray-200 rounded w-24"></div>
                <div className="h-6 bg-gray-200 rounded w-20"></div>
              </div>
            </div>

            {/* Main flight info row skeleton */}
            <div className="px-3 sm:px-4 pb-3 sm:pb-4">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 sm:gap-0">
                {/* Airline logo and info skeleton */}
                <div className="flex items-center w-full sm:w-auto">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 mr-3 bg-gray-200 rounded-full flex-shrink-0"></div>
                  <div className="min-w-0 flex-1 sm:flex-none space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>

                {/* Flight times and route skeleton */}
                <div className="flex items-center justify-between w-full sm:flex-1 sm:justify-center">
                  {/* Departure time skeleton */}
                  <div className="text-center min-w-[70px] sm:min-w-24 space-y-2">
                    <div className="h-6 bg-gray-200 rounded w-12 mx-auto"></div>
                    <div className="h-4 bg-gray-200 rounded w-8 mx-auto"></div>
                    <div className="h-3 bg-gray-200 rounded w-16 mx-auto hidden xs:block"></div>
                  </div>

                  {/* Duration and stops skeleton */}
                  <div className="flex-1 mx-2 sm:mx-4 max-w-[120px] sm:max-w-none">
                    <div className="relative">
                      <div className="border-t-2 border-gray-200"></div>
                      <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 bg-gray-200 w-2 h-2 rounded-full"></div>
                    </div>
                    <div className="text-center mt-2 space-y-1">
                      <div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div>
                      <div className="h-3 bg-gray-200 rounded w-12 mx-auto"></div>
                    </div>
                  </div>

                  {/* Arrival time skeleton */}
                  <div className="text-center min-w-[70px] sm:min-w-24 space-y-2">
                    <div className="h-6 bg-gray-200 rounded w-12 mx-auto"></div>
                    <div className="h-4 bg-gray-200 rounded w-8 mx-auto"></div>
                    <div className="h-3 bg-gray-200 rounded w-16 mx-auto hidden xs:block"></div>
                  </div>
                </div>
              </div>

              {/* Bottom row with price and expand button skeleton */}
              <div className="flex items-center justify-between mt-3 sm:mt-4 pt-3 border-t border-gray-100">
                <div className="space-y-2">
                  <div className="h-7 bg-gray-200 rounded w-20"></div>
                  <div className="h-3 bg-gray-200 rounded w-24"></div>
                </div>
                <div className="h-8 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
