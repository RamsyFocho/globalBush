'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import {
  XCircle,
  AlertTriangle,
  Car,
  Calendar,
  MapPin,
  CreditCard,
  ArrowLeft,
  Loader2,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCarRentalBookingDetails, useCarRentalCancelMutation } from '@/lib/react-query/car-rentals.query'
import type { CarRentalBookingDetailsResponse } from '@/lib/types'

export default function CarRentalCancelPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const confirmationNumber = searchParams.get('confirmationNumber') || ''
  const referenceNum = searchParams.get('referenceNum')

  // Use React Query hook for fetching booking details
  const { 
    data: bookingInfo, 
    isLoading: loading, 
    error: fetchError,
    isError 
  } = useCarRentalBookingDetails(confirmationNumber, !!confirmationNumber)

  // Use React Query mutation for cancellation
  const cancelMutation = useCarRentalCancelMutation()

  const handleCancelBooking = async () => {
    if (!confirmationNumber) {
      toast.error('Missing confirmation number')
      return
    }

    try {
      const result = await cancelMutation.mutateAsync({
        confirmation_id: confirmationNumber,
      })
      
      if (result.error) {
        toast.error(result.error)
        return
      }
      
      toast.success(result.message || 'Booking cancelled successfully')
      setTimeout(() => {
        router.push('/car-rentals')
      }, 4000)
    } catch (err: any) {
      console.error('Cancel error:', err)
      toast.error(err.message || 'Cancellation failed. Please try again.')
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-purple-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading booking details...</p>
        </div>
      </div>
    )
  }

  // Error state (no booking data or fetch error)
  if (!confirmationNumber || isError || !bookingInfo) {
    const errorMessage = !confirmationNumber 
      ? 'Missing booking confirmation number.'
      : fetchError instanceof Error 
      ? fetchError.message 
      : 'Unable to load booking details. Please try again later.'

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Booking</h1>
          <p className="text-gray-600 mb-6">{errorMessage}</p>
          <Button onClick={() => router.push('/car-rentals')} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Car Rentals
          </Button>
        </Card>
      </div>
    )
  }

  const rental: CarRentalBookingDetailsResponse = bookingInfo

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-2xl p-8 text-center">
          <AlertTriangle className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Cancel Booking?</h1>
          <p className="text-red-100">
            You are about to cancel your car rental reservation
          </p>
        </div>

        <Card className="rounded-t-none shadow-2xl">
          {/* Booking Reference */}
          <div className="bg-purple-50 border-b border-purple-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center md:text-left">
              <div>
                <p className="text-purple-600 text-sm font-semibold">
                  Confirmation Number
                </p>
                <p className="text-xl font-bold text-gray-900">
                  {rental.confirmationNumber || confirmationNumber || 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-purple-600 text-sm font-semibold">Status</p>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800">
                  <Car className="h-4 w-4 mr-1" />
                  {rental.status || 'CONFIRMED'}
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-6">
            {/* Vehicle Details */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Car className="h-5 w-5 mr-2 text-purple-600" />
                Vehicle Details
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Vehicle:</span>
                  <span className="font-semibold text-gray-900">
                    {rental.rental?.vendor?.name || 'N/A'} {rental.rental?.carDetails?.carModel || ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-semibold text-gray-900">
                    Standard
                  </span>
                </div>
              </div>
            </div>

            {/* Rental Period */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-purple-600" />
                Rental Period
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Pickup:</span>
                  <span className="font-semibold text-gray-900">
                    {rental.rental?.pickup?.dateTime || 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dropoff:</span>
                  <span className="font-semibold text-gray-900">
                    {rental.rental?.dropoff?.dateTime || 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Locations */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-purple-600" />
                Locations
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Pickup:</span>
                  <span className="font-semibold text-gray-900">
                    {rental.rental?.pickup?.locationName || 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dropoff:</span>
                  <span className="font-semibold text-gray-900">
                    {rental.rental?.dropoff?.locationName || 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Summary */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <CreditCard className="h-5 w-5 mr-2 text-purple-600" />
                Price Summary
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="text-xl font-bold text-purple-600">
                    {rental.rental?.fee?.currencyCode || 'USD'} {rental.rental?.fee?.rateTotalAmount || 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Cancellation Warning */}
            <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
              <h3 className="font-semibold text-lg text-red-800 mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                Cancellation Policy
              </h3>
              <p className="text-red-700 mb-4">
                Cancellation fees may apply based on when you cancel. Please contact customer service for specific cancellation terms.
              </p>
              <p className="text-red-600 font-semibold">
                This action cannot be undone. Are you sure you want to cancel this booking?
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                onClick={() => router.push('/car-rentals')}
                variant="outline"
                className="flex-1"
                disabled={cancelMutation.isPending}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Keep Booking
              </Button>
              <Button
                onClick={handleCancelBooking}
                variant="destructive"
                className="flex-1"
                disabled={cancelMutation.isPending}
              >
                {cancelMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  <>
                    <XCircle className="mr-2 h-4 w-4" />
                    Yes, Cancel Booking
                  </>
                )}
              </Button>
            </div>

            {cancelMutation.isError && (
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg text-center">
                <p className="text-red-700">
                  {cancelMutation.error instanceof Error 
                    ? cancelMutation.error.message 
                    : 'Cancellation failed. Please try again.'}
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Help Section */}
        <div className="mt-6 text-center text-gray-600">
          <p className="text-sm">
            Need help? Contact us at{' '}
            <a
              href="mailto:support@globalbushtravel.com"
              className="text-purple-600 hover:underline"
            >
              support@globalbushtravel.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

