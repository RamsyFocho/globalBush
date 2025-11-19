'use client'
import { useSearchParams } from 'next/navigation'
import { BookingForm } from '@/components/transfers/booking-form'
import { Breadcrumb } from '@/components/breadcrumb'
import {
  StructuredData,
  organizationSchema,
} from '@/components/structured-data'

export default function BookingPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id') || ''
  const product = JSON.parse(localStorage.getItem('transfersProduct'))
  const searchData = JSON.parse(localStorage.getItem('transferSearchPayload'))
  // console.log(searchData);
  if (!sessionId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <Breadcrumb className="mb-6" />
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Invalid Booking Request
            </h1>
            <p className="text-gray-600 mb-6">
              Missing required parameters. Please start a new search.
            </p>
            <button
              onClick={() => (window.location.href = '/')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Back to Search
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <StructuredData data={organizationSchema} />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="w-full ">
          <Breadcrumb className="mb-6" />

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Complete Your Booking
              </h1>
              <p className="text-blue-100">
                Fill in your details to confirm your transfer
              </p>
            </div>

            <BookingForm
              sessionId={sessionId}
              productData={product}
              searchData={searchData}
            />
          </div>
        </div>
      </div>
    </>
  )
}
