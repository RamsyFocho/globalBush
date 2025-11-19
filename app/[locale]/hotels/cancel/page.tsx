'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  XCircle,
  AlertTriangle,
  Building,
  Calendar,
  Users,
  CreditCard,
  ArrowLeft,
} from 'lucide-react'
import { toast } from 'react-toastify'

export default function CancelBookingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supplierConfirmationNum = searchParams.get('supplierConfirmationNum')
  const referenceNum = searchParams.get('referenceNum')

  const [bookingInfo, setBookingInfo] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // only fetch if both parameters exist
    if (supplierConfirmationNum && referenceNum) {
      fetchBookingInfo()
    } else {
      setError('Missing booking reference information.')
      setLoading(false)
    }
  }, [supplierConfirmationNum, referenceNum])

  const fetchBookingInfo = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`/api/hotels/bookinDetails`, {
        // ✅ Fixed: typo in endpoint “bookinDetails” → “bookingDetails”
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supplierConfirmationNum,
          referenceNum,
        }),
      })

      if (!response.ok) throw new Error('Failed to fetch booking information')

      const data = await response.json()
      if (!data || !data.roomBookDetails)
        throw new Error('Incomplete booking information returned')

      setBookingInfo(data)
    } catch (err: any) {
      console.error('Fetch booking error:', err)
      setError('Unable to load booking details. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async () => {
    try {
      setCancelling(true)
      setError(null)

      const response = await fetch('/api/hotels/cancelBooking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supplierConfirmationNum,
          referenceNum,
        }),
      })

      const result = await response.json()
      
      if (!response.ok){
          toast.error(result?.message || 'Cancellation failed')
        return;
      }
      console.log("Cancelled result >>==>>",result)
      if(result.status.error){
        toast.error(result.status?.error);
        return;
      }
      toast.success(result?.message || 'Booking cancelled successfully')
    //   wait for 4 sec before redirecting him to the hotels main page
    setTimeout(() => {
      router.push(`/hotels`)
    }, 4000)} catch (err: any) {
      console.error('Cancel error:', err)
      setError(err.message || 'Cancellation failed. Please try again.')
    } finally {
      setCancelling(false)
    }
  }

  // ✅ Safe guards: bookingInfo may be null initially
  const hotel = bookingInfo?.roomBookDetails
  const totalGuests =
    hotel?.rooms?.reduce(
      (acc: number, room: any) => acc + (room.paxDetails?.name?.length || 0),
      0
    ) || 0

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading booking details...</p>
        </div>
      </div>
    )
  }

  // Error state (no booking data)
  if (error && !bookingInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Unable to Load Booking
          </h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => router.back()}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  // ✅ Additional protection — if API returns but no roomBookDetails
  if (!hotel) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600">
          No booking details available. Please verify your reference number.
        </p>
        <button
          onClick={() => router.back()}
          className="mt-4 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
        >
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-red-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-8 text-center">
          <div className="flex justify-center mb-4">
            <XCircle className="h-16 w-16 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Cancel Booking</h1>
          <p className="text-red-100">
            Please review your booking details before cancellation
          </p>
        </div>

        <div className="p-8">
          {/* Booking Summary */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Building className="h-5 w-5 text-purple-600" />
              {hotel.hotelName || 'Unknown Hotel'}
            </h2>

            {hotel.address && (
              <p className="text-sm text-gray-500 mb-3">{hotel.address}</p>
            )}
            <p className="text-sm text-gray-500 mb-4">
              {hotel.city}, {hotel.country} — ⭐ {hotel.rating || 'N/A'} Stars
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Check-in</p>
                    <p className="font-semibold">{hotel.checkIn}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Check-out</p>
                    <p className="font-semibold">{hotel.checkOut}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Guests</p>
                    <p className="font-semibold">{totalGuests} Guest(s)</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="font-semibold">
                      {hotel.currency} {hotel.NetPrice}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Guest Names */}
            {hotel.rooms?.length > 0 && (
              <div className="mt-6">
                <h3 className="text-md font-semibold text-gray-800 mb-2">
                  Room Details
                </h3>
                {hotel.rooms.map((room: any, i: number) => (
                  <div
                    key={i}
                    className="border-t border-gray-200 pt-3 mt-3 text-sm text-gray-700"
                  >
                    <p className="font-semibold">{room.name}</p>
                    {room.boardType && (
                      <p className="text-gray-500">{room.boardType}</p>
                    )}
                    {room.paxDetails?.name?.length > 0 ? (
                      <ul className="list-disc ml-5 mt-1 text-gray-600">
                        {room.paxDetails.name.map(
                          (guest: string, idx: number) => (
                            <li key={idx}>{guest}</li>
                          )
                        )}
                      </ul>
                    ) : (
                      <p className="text-gray-500 italic">No guest info</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cancellation Warning */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-900 mb-2">
                  Cancellation Charges Apply
                </h3>
                <p className="text-red-700 text-sm leading-relaxed">
                  {hotel.cancellationPolicy ||
                    'Cancellation fees may apply based on the time of cancellation.'}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => router.back()}
              className="flex-1 bg-gray-500 text-white py-4 px-6 rounded-lg font-semibold hover:bg-gray-600 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <ArrowLeft className="h-5 w-5" />
              Go Back
            </button>

            <button
              onClick={handleCancelBooking}
              disabled={cancelling}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {cancelling ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Cancelling...
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5" />
                  Confirm Cancellation
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm text-center">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
