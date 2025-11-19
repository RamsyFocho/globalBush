// app/trip/[id]/page.tsx
'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  FaUser,
  FaPlane,
  FaDollarSign,
  FaExclamationTriangle,
  FaTicketAlt,
  FaInfoCircle,
} from 'react-icons/fa'
import MomoPaymentModal from '@/components/momo-payment-modal'
import OrderTicketButton from '@/components/trip-details/OrderTicketBtn'
import {
  useGetFlightAirlines,
  useGetFlightAirports,
} from '@/lib/react-query/flights.query'
import FlightSegment from '@/components/trip-details/FlightSegment'
import PassengerCard from '@/components/trip-details/PassengerCard'
import RouteHeader from '@/components/trip-details/RouteHeader'
import { useGetTripDetailsMutation } from '@/lib/react-query/flights.query'
import {
  getStatusColor,
  formatFrancs,
  getPassengerIcon,
} from '@/components/trip-details//utils'
import { toast } from 'react-toastify'
import { useParams } from 'next/navigation'

interface TripDetails {
  ItineraryInfo: any
  BookingStatus: string
  UniqueID: string
  Origin: string
  Destination: string
  TicketStatus: string
}

interface PageProps {
  id: string
}

const Page = () => {
  const params = useParams<{ id: string }>()
  const id = params?.id

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [tripDetails, setTripDetails] = useState<TripDetails | null>(null)
  const {
    data: airlines = [],
    isLoading: airlinesLoading,
    error: airlinesError,
  } = useGetFlightAirlines()
  const {
    data: airports = [],
    isLoading: airportsLoading,
    error: airportsError,
  } = useGetFlightAirports()
  // const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const orderTicketButtonRef = useRef<any>(null)

  const tripDetailsMutation = useGetTripDetailsMutation()

  useEffect(() => {
    const run = async () => {
      try {
        const data = await tripDetailsMutation.mutateAsync(id)
        setTripDetails(data)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to load trip details')
      }
    }
    run()
  }, [id])

  // trip details now fetched via React Query mutation

  const handlePaymentInitiated = () => {
    setIsModalOpen(true)
  }
  const handlePaymentSubmit = async (paymentData: any) => {
    try {
      console.log(paymentData)
      console.log('🔷 Step 1: Payment Data Received:', paymentData)

      // Close the modal first
      setIsModalOpen(false)

      // Show processing toast
      toast.info('Processing payment and ordering ticket...', {
        position: 'top-right',
        autoClose: false,
      })

      console.log('🔷 Step 2: Calling Payment API...')
      // checking the provider and send to the right one
      let paymentResponse
      if (paymentData.paymentProvider === 'mtn') {
        // Process payment through API
        paymentResponse = await fetch('/api/momo/mtn/payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...paymentData,
            tripId: tripDetails?.UniqueID,
          }),
        })
      } else {
        // Process payment through API
        paymentResponse = await fetch('/api/momo/orange/payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...paymentData,
            tripId: tripDetails?.UniqueID,
          }),
        })
      }

      const paymentResult = await paymentResponse.json()
      console.log('🔷 Step 3: Payment API Response:', paymentResult)

      if (!paymentResult.success) {
        throw new Error(paymentResult.error || 'Payment processing failed')
      }

      console.log(
        '✅ Payment successful! Transaction ID:',
        paymentResult.transactionId
      )

      // If payment is successful, proceed with ticket order
      if (orderTicketButtonRef.current && tripDetails) {
        console.log('🔷 Step 4: Proceeding with ticket order...')
        const ticketData = {
          ...paymentData,
          transactionId: paymentResult.transactionId,
        }

        await orderTicketButtonRef.current.processTicketOrder(ticketData)
        console.log('✅ Ticket ordered successfully!')

        // Success toast will be shown from OrderTicketButton
      }
    } catch (error) {
      console.error('❌ Payment and order process failed:', error)
      toast.dismiss() // Dismiss the processing toast
      toast.error(
        error instanceof Error
          ? error.message
          : 'Payment failed. Please try again.',
        {
          position: 'top-right',
          autoClose: 5000,
        }
      )
    }
  }

  const queriesLoading = airlinesLoading || airportsLoading
  if (tripDetailsMutation.isPending || queriesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-purple-200">
          <div className="flex flex-col items-center text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Loading Trip Details
            </h2>
            <p className="text-gray-600">
              Please wait while we fetch your trip information...
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (error || airlinesError || airportsError || !tripDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-md border border-purple-200">
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <FaExclamationTriangle className="w-7 h-7 sm:w-8 sm:h-8 text-red-500" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Unable to Load Trip
            </h2>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              {error ||
                "We couldn't retrieve the trip details. Please try again later."}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-primary hover:bg-purple-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors duration-200 w-full sm:w-auto"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  const {
    ItineraryInfo,
    BookingStatus,
    UniqueID,
    Origin,
    Destination,
    TicketStatus,
  } = tripDetails
  console.log('ItineraryInfo =>>', ItineraryInfo)

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-6 sm:py-8 px-3 sm:px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6 sm:mb-8 border border-purple-200">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6 mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <FaTicketAlt className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                      Trip Details
                    </h1>
                    <p className="text-gray-600 mt-1 text-sm sm:text-base">
                      Booking ID: {UniqueID}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-2 sm:gap-3">
                <span
                  className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-semibold border text-sm sm:text-base ${getStatusColor(
                    BookingStatus
                  )}`}
                >
                  <div className="w-2 h-2 bg-current rounded-full"></div>
                  {BookingStatus}
                </span>
                <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 sm:gap-2">
                  <FaInfoCircle className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                  Ticket: {TicketStatus || 'Not Issued'}
                </p>
              </div>
            </div>

            <RouteHeader
              origin={Origin}
              destination={Destination}
              airports={airports}
            />

            {/* Order Ticket Button */}
            <div className="mb-6 sm:mb-8 max-w-full sm:max-w-xs w-full mx-auto mt-5">
              <OrderTicketButton
                tripId={UniqueID}
                itineraryInfo={ItineraryInfo}
                onPaymentInitiated={handlePaymentInitiated}
                ref={orderTicketButtonRef}
              />
            </div>
          </div>

          {/* Rest of your components remain the same */}
          {/* Passengers */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6 sm:mb-8 border border-purple-200">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FaUser className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Passengers
              </h2>
            </div>

            <div className="grid gap-4">
              {ItineraryInfo.CustomerInfos.map((customer: any, idx: number) => (
                <PassengerCard key={idx} passenger={customer} index={idx} />
              ))}
            </div>
          </div>

          {/* Flight Details */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6 sm:mb-8 border border-purple-200">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FaPlane className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Flight Itinerary
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {ItineraryInfo.ReservationItems.map((item: any, idx: number) => (
                <FlightSegment
                  key={idx}
                  flight={item.ReservationItem}
                  airlines={airlines}
                  airports={airports}
                  index={idx}
                />
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6 sm:mb-8 border border-purple-200">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FaDollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Pricing Breakdown
              </h2>
            </div>

            <div className="space-y-4 mb-4 sm:mb-6">
              {ItineraryInfo.TripDetailsPTC_FareBreakdowns.map(
                (breakdown: any, idx: number) => {
                  const fare = breakdown.TripDetailsPTC_FareBreakdown
                  const passengerType =
                    fare.PassengerTypeQuantity.Code === 'ADT'
                      ? 'Adult'
                      : fare.PassengerTypeQuantity.Code === 'CHD'
                        ? 'Child'
                        : 'Infant'

                  return (
                    <div
                      key={idx}
                      className="border border-purple-200 rounded-xl p-4 sm:p-6 hover:border-purple-300 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          {getPassengerIcon(fare.PassengerTypeQuantity.Code)}
                        </div>
                        <p className="font-semibold text-base sm:text-lg text-gray-900">
                          {passengerType} ×{' '}
                          {fare.PassengerTypeQuantity.Quantity}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                        <div className="flex justify-between py-2 border-b border-gray-100">
                          <span className="text-gray-600">Base Fare:</span>
                          <span className="font-semibold text-gray-900">
                            {formatFrancs(
                              fare.TripDetailsPassengerFare.EquiFare.Amount
                            )}{' '}
                            FCFA
                          </span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-100">
                          <span className="text-gray-600">Tax:</span>
                          <span className="font-semibold text-gray-900">
                            {formatFrancs(
                              fare.TripDetailsPassengerFare.Tax.Amount
                            )}{' '}
                            FCFA
                          </span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-100">
                          <span className="text-gray-600">Service Tax:</span>
                          <span className="font-semibold text-gray-900">
                            {formatFrancs(
                              fare.TripDetailsPassengerFare.ServiceTax.Amount
                            )}{' '}
                            FCFA
                          </span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-100">
                          <span className="text-gray-600">Total:</span>
                          <span className="font-bold text-primary">
                            {formatFrancs(
                              fare.TripDetailsPassengerFare.TotalFare.Amount
                            )}{' '}
                            FCFA
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                }
              )}
            </div>

            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t-2 border-purple-300 bg-purple-50 rounded-xl p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                <span className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2 sm:gap-3">
                  <FaDollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  Total Amount
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-primary">
                  {formatFrancs(
                    ItineraryInfo.ItineraryPricing.TotalFare.Amount
                  )}{' '}
                  FCFA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MomoPaymentModal
        price={ItineraryInfo.ItineraryPricing.TotalFare.Amount}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handlePaymentSubmit}
        customerName={
          ItineraryInfo.CustomerInfos[0].CustomerInfo.PassengerFirstName || 'jj'
        }
        customerEmail={
          ItineraryInfo.CustomerInfos[0].CustomerInfo.EmailAddress || 'email'
        }
      />
    </>
  )
}

export default Page
