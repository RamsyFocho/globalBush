'use client'
import { CarRentalSearchResponse } from '@/lib/types'
import { CheckCircle, Car, Clock, MapPin } from 'lucide-react'

interface SuccessStateProps {
  data: CarRentalSearchResponse
  searchParams?: {
    pickupLocation?: string | null
    dropoffLocation?: string | null
    pickupDate?: string | null
    dropoffDate?: string | null
    pickupTime?: string | null
    dropoffTime?: string | null
  }
}

export function CarRentalsSearchSuccessBanner({
  data,
  searchParams,
}: SuccessStateProps) {
  const totalCars = data.count
  const hasResults = totalCars > 0

  if (!hasResults) return null

  return (
    <div className="max-w-6xl mx-auto p-4 my-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-green-800 mb-1">
              Search Completed Successfully
            </h3>
            <p className="text-sm text-green-700 mb-2">
              Found {totalCars} car rental{totalCars !== 1 ? 's' : ''} matching
              your criteria
            </p>

            {searchParams && (
              <div className="flex flex-wrap gap-4 text-xs text-green-600">
                {searchParams.pickupLocation && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>Pickup: {searchParams.pickupLocation}</span>
                  </div>
                )}
                {searchParams.pickupDate && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{searchParams.pickupDate}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function CarRentalsSearchSummary({
  data,
  searchParams,
}: SuccessStateProps) {
  const totalCars = data.count
  const hasResults = totalCars > 0

  if (!hasResults) return null

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <div className="flex items-center gap-3">
        <Car className="h-5 w-5 text-blue-600" />
        <div>
          <h3 className="text-sm font-medium text-blue-800">
            {totalCars} Car Rental{totalCars !== 1 ? 's' : ''} Available
          </h3>
          <p className="text-xs text-blue-600 mt-1">
            {searchParams?.pickupLocation &&
              searchParams?.dropoffLocation &&
              `From ${searchParams.pickupLocation} to ${searchParams.dropoffLocation}`}
          </p>
        </div>
      </div>
    </div>
  )
}

export function CarRentalsBookingSuccessState({
  bookingReference,
}: {
  bookingReference: string
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6 p-8">
      <div className="text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Booking Confirmed!
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          Your car rental has been successfully booked. You'll receive a
          confirmation email shortly.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4 w-full max-w-md">
        <div className="text-center">
          <p className="text-sm font-medium text-green-800 mb-1">
            Booking Reference
          </p>
          <p className="text-lg font-mono text-green-900">{bookingReference}</p>
        </div>
      </div>

      <div className="text-sm text-gray-500 text-center">
        <p>
          Keep this reference number for your records and present it at pickup.
        </p>
      </div>
    </div>
  )
}
