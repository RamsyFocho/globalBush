// app/cancel-booking/[id]/page.tsx
'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiXCircle,
  FiArrowLeft,
  FiClock,
  FiDollarSign,
  FiInfo,
  FiLoader,
} from 'react-icons/fi'
import { MdFlight, MdCancel } from 'react-icons/md'

// Local cancel function
async function cancelBooking({ bookingId }: { bookingId: string }) {
  try {
    const response = await fetch(
      `/api/travelopro/ticket-cancellation/${bookingId}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error cancelling booking:', error)
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message:
          error instanceof Error ? error.message : 'Network error occurred',
      },
    }
  }
}

export default function CancelBookingPage() {
  const params = useParams()
  const bookingId = params.id as string

  const [isLoading, setIsLoading] = useState(false)
  const [cancellationResult, setCancellationResult] = useState<{
    success?: boolean
    message?: string
  } | null>(null)

  const handleCancelBooking = async () => {
    if (
      !confirm(
        'Are you sure you want to cancel this booking? This action cannot be undone and cancellation fees may apply.'
      )
    ) {
      return
    }

    setIsLoading(true)

    try {
      const result = await cancelBooking({ bookingId })

      if (result.success) {
        setCancellationResult({
          success: true,
          message:
            'Your booking has been successfully cancelled. A confirmation email will be sent shortly.',
        })
      } else {
        setCancellationResult({
          success: false,
          message:
            result.error?.message ||
            'Failed to cancel booking. Please try again or contact support.',
        })
      }
    } catch (error) {
      setCancellationResult({
        success: false,
        message:
          'An error occurred while cancelling your booking. Please try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
            <MdCancel className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Cancel Flight Booking
          </h1>
          <p className="text-gray-600">
            Booking Reference:{' '}
            <span className="font-mono font-semibold text-blue-600">
              {bookingId}
            </span>
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {cancellationResult ? (
            /* Result State */
            <div className="p-8 text-center">
              <div
                className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
                  cancellationResult.success ? 'bg-green-100' : 'bg-red-100'
                }`}
              >
                {cancellationResult.success ? (
                  <FiCheckCircle className="w-10 h-10 text-green-600" />
                ) : (
                  <FiXCircle className="w-10 h-10 text-red-600" />
                )}
              </div>

              <h2
                className={`text-2xl font-bold mb-4 ${
                  cancellationResult.success ? 'text-green-800' : 'text-red-800'
                }`}
              >
                {cancellationResult.success
                  ? 'Booking Cancelled'
                  : 'Cancellation Failed'}
              </h2>

              <p className="text-gray-700 mb-8 leading-relaxed">
                {cancellationResult.message}
              </p>

              <div className="space-y-4">
                {cancellationResult.success && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-center space-x-2 text-blue-800">
                      <FiInfo className="w-5 h-5" />
                      <span className="text-sm font-medium">
                        Refund will be processed within 7-10 business days
                      </span>
                    </div>
                  </div>
                )}

                <a
                  href="/"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
                >
                  <FiArrowLeft className="w-5 h-5 mr-2" />
                  Return to Homepage
                </a>
              </div>
            </div>
          ) : (
            /* Cancellation Form State */
            <div className="p-8">
              {/* Warning Section */}
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-8">
                <div className="flex items-start space-x-3">
                  <FiAlertTriangle className="w-6 h-6 text-orange-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-orange-800 mb-2">
                      Important Cancellation Notice
                    </h3>
                    <ul className="space-y-2 text-orange-700">
                      <li className="flex items-center space-x-2">
                        <FiDollarSign className="w-4 h-4" />
                        <span>
                          Cancellation fees may apply based on your fare
                          conditions
                        </span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <FiXCircle className="w-4 h-4" />
                        <span>This action cannot be undone once confirmed</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <FiClock className="w-4 h-4" />
                        <span>Refunds processed within 7-10 business days</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Flight Info Card */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <div className="flex items-center space-x-3 mb-4">
                  <MdFlight className="w-6 h-6 text-blue-600" />
                  <h4 className="text-lg font-semibold text-gray-900">
                    Flight Details
                  </h4>
                </div>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Booking Reference:</span>
                    <span className="font-mono font-semibold">{bookingId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className="font-semibold text-green-600">
                      Confirmed
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cancellation Policy:</span>
                    <span className="font-semibold text-orange-600">
                      Standard Fare
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={handleCancelBooking}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-lg font-semibold rounded-xl text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:from-red-400 disabled:to-red-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-md"
                >
                  {isLoading ? (
                    <>
                      <FiLoader className="w-6 h-6 mr-3 animate-spin" />
                      Processing Cancellation...
                    </>
                  ) : (
                    <>
                      <MdCancel className="w-6 h-6 mr-3" />
                      Confirm Cancellation
                    </>
                  )}
                </button>

                <a
                  href="/"
                  className="w-full flex items-center justify-center px-6 py-4 border border-gray-300 text-lg font-semibold rounded-xl text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                >
                  <FiArrowLeft className="w-5 h-5 mr-3" />
                  Keep My Booking
                </a>
              </div>

              {/* Help Text */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  Need help?{' '}
                  <a
                    href="mailto:support@yourairline.com"
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Contact our support team
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Additional Info */}
        {!cancellationResult && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-3">
                <FiClock className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">24/7 Support</h4>
              <p className="text-sm text-gray-600">
                We're here to help anytime
              </p>
            </div>

            <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
                <FiDollarSign className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">
                Quick Refunds
              </h4>
              <p className="text-sm text-gray-600">
                Processed within 7-10 days
              </p>
            </div>

            <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-3">
                <FiInfo className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">
                No Hidden Fees
              </h4>
              <p className="text-sm text-gray-600">
                Transparent cancellation policy
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
