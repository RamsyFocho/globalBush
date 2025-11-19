import { useCurrency } from '@/context/CurrencyContext'
import { useFlightSearch } from '@/context/FlightSearchContext'
import React, { useState, useMemo, useEffect } from 'react'
import Image from 'next/image'
import FlightSegmentCard from './FlightSegmentCard'
import { cabinClassMap, formatCurrency } from '@/lib/utils'
import { Luggage, Plane, X } from 'lucide-react'

const FlightDetailsSidebar = ({
  expandedFlight,
  setExpandedFlight,
  onBookNow,
}: {
  expandedFlight: string | null
  setExpandedFlight: (value: null) => void
  onBookNow: (flightDetails: {
    flightCode: string
    route: string
    departureDate: string
    cabinClass: string
    passengers: number
  }) => void
}) => {
  const { currency } = useCurrency()
  const { getAirline, getAirport, flights } = useFlightSearch()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (expandedFlight) {
      setIsVisible(true)
    }
  }, [expandedFlight])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => setExpandedFlight(null), 300) // wait for animation
  }
  // Memoize flight data to avoid unnecessary re-computations
  const flightData = useMemo(() => {
    const flight = flights.find(
      (fl) =>
        fl?.FareItinerary?.AirItineraryFareInfo?.FareSourceCode ===
        expandedFlight
    )

    if (!flight) return null

    const itinerary = flight.FareItinerary
    const fareInfo = itinerary.AirItineraryFareInfo
    const fare = fareInfo.ItinTotalFares.TotalFare
    const isRefundable = fareInfo.IsRefundable === 'Yes'
    const originDestinationOptions = itinerary.OriginDestinationOptions || []
    const outboundSegments =
      originDestinationOptions[0]?.OriginDestinationOption || []
    const returnSegments = originDestinationOptions[1]?.OriginDestinationOption
    const firstOutbound = outboundSegments[0]?.FlightSegment
    const journeyType = flight?.DirectionInd
    const validatingAirlineCode = itinerary.ValidatingAirlineCode
    const validatingAirlineLogo = getAirline(validatingAirlineCode)?.AirLineLogo
    const validatingAirlineName =
      outboundSegments.find(
        (seg: any) =>
          seg.FlightSegment.MarketingAirlineCode === validatingAirlineCode
      )?.FlightSegment.MarketingAirlineName ||
      firstOutbound?.MarketingAirlineName
    const fareBreakdown = fareInfo.FareBreakdown?.[0]
    const cabinClass = cabinClassMap(firstOutbound?.CabinClassCode)

    // Process baggage information
    const checkedBags = fareBreakdown?.Baggage?.[0] || 'Not specified'
    const handBags = fareBreakdown?.CabinBaggage?.[0] || 'Not specified'

    // Extract route from origin and destination airports
    const firstSegment = firstOutbound
    const lastOutboundSegment = outboundSegments[outboundSegments.length - 1]?.FlightSegment
    const originAirport = firstSegment?.DepartureAirportLocationCode
    const destinationAirport = lastOutboundSegment?.ArrivalAirportLocationCode
    const route = returnSegments && returnSegments.length > 0
      ? `${originAirport} → ${destinationAirport} → ${originAirport}`
      : `${originAirport} → ${destinationAirport}`

    // Extract departure date (ISO 8601 format)
    const departureDate = firstSegment?.DepartureDateTime
      ? new Date(firstSegment.DepartureDateTime).toISOString()
      : ''

    // Extract passenger count from fare breakdown
    const passengers = fareBreakdown?.PassengerTypeQuantity?.Quantity || 1

    return {
      flight,
      itinerary,
      fareInfo,
      fare,
      isRefundable,
      outboundSegments,
      returnSegments,
      firstOutbound,
      journeyType,
      validatingAirlineCode,
      validatingAirlineLogo,
      validatingAirlineName,
      fareBreakdown,
      cabinClass,
      checkedBags,
      handBags,
      route,
      departureDate,
      passengers,
    }
  }, [expandedFlight, flights, getAirline, getAirport])

  if (!flightData) return null
  // console.log(flightData)
  const {
    itinerary,
    fareInfo,
    fare,
    isRefundable,
    outboundSegments,
    returnSegments,
    journeyType,
    validatingAirlineLogo,
    validatingAirlineName,
    fareBreakdown,
    cabinClass,
    checkedBags,
    handBags,
    route,
    departureDate,
    passengers,
  } = flightData

  if (!outboundSegments.length) {
    return (
      <div className="bg-white rounded-xl border border-red-200 p-6">
        <p className="text-red-600">Invalid flight data - no segments found</p>
      </div>
    )
  }

  // Calculate tax total
  const taxTotal =
    fareBreakdown?.PassengerFare?.Taxes?.reduce(
      (sum: number, tax: any) => sum + parseFloat(tax?.Amount || 0),
      0
    ) || 0

  return (
    <>
      {expandedFlight && (
        <div
          className={`fixed top-0 left-0 right-0 bottom-0 z-50 flex overflow-auto justify-end transition-opacity duration-300 ${
            isVisible ? 'bg-black bg-opacity-50' : 'bg-transparent opacity-0'
          }`}
        >
          <div
            className={`relative w-full max-w-lg overflow-auto h-full bg-white shadow-2xl transform transition-transform duration-300 ${
              isVisible ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            {/* ... rest of your sidebar */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center z-10">
              <h2 className="text-xl font-bold text-gray-900">
                Flight Details
              </h2>
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Close flight details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Header info in sidebar */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {validatingAirlineLogo ? (
                      <div className="w-12 h-12 relative flex items-center justify-center bg-white rounded-full p-2 shadow-sm">
                        <Image
                          src={validatingAirlineLogo}
                          alt={validatingAirlineName || 'Airline logo'}
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <Plane className="w-5 h-5 text-gray-500" />
                      </div>
                    )}
                    <div>
                      <div className="font-semibold text-gray-900">
                        {validatingAirlineName || 'Unknown Airline'}
                      </div>
                      <div className="text-sm text-gray-500">{cabinClass}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap mb-4">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                    {fareInfo.FareType}
                  </span>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      isRefundable
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {isRefundable ? 'Refundable' : 'Non Refundable'}
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${itinerary.TicketType?"bg-teal-100 text-teal-700":"bg-red-100 text-red-700"}`}>
                    {itinerary.TicketType?itinerary.TicketType:"No Ticket"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(fare.Amount, currency)}
                  </p>
                </div>
              </div>

              {/* Baggage info */}
              <div className="bg-white rounded-xl p-4 border">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  Baggage Information
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Luggage className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        Hand Luggage
                      </div>
                      <div className="text-xs text-gray-600">{handBags}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Luggage className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        Checked Bags
                      </div>
                      <div className="text-xs text-gray-600">{checkedBags}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outbound Flights */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">
                  {journeyType === 'Return' ? 'Outbound Flights' : 'Flights'}
                </h4>
                {outboundSegments.map((segment: any, segIdx: number) => (
                  <FlightSegmentCard
                    key={`outbound-${segIdx}`}
                    segment={segment}
                  />
                ))}
              </div>

              {/* Return Flights */}
              {returnSegments && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">
                    Return Flights
                  </h4>
                  {returnSegments.map((segment: any, segIdx: number) => (
                    <FlightSegmentCard
                      key={`return-${segIdx}`}
                      segment={segment}
                      isReturn={true}
                    />
                  ))}
                </div>
              )}

              {/* Fare Breakdown */}
              <div className="bg-white rounded-xl p-4 border">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  Fare Breakdown
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Base Fare</span>
                    <span className="font-medium">
                      {formatCurrency(
                        parseFloat(
                          fareBreakdown?.PassengerFare?.BaseFare?.Amount || 0
                        ),
                        currency
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Equivalent Fare</span>
                    <span className="font-medium">
                      {formatCurrency(
                        fareBreakdown?.PassengerFare?.EquivFare?.Amount || 0,
                        currency
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Service Tax</span>
                    <span className="font-medium">
                      {formatCurrency(
                        fareBreakdown?.PassengerFare?.ServiceTax?.Amount || 0,
                        currency
                      )}
                    </span>
                  </div>

                  {fareBreakdown?.PassengerFare?.Surcharges && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Surcharges</span>
                      <span className="font-medium">
                        {formatCurrency(
                          fareBreakdown?.PassengerFare?.Surcharges?.Amount || 0,
                          currency
                        )}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-gray-600">Taxes & Fees</span>
                    <span className="font-medium">
                      {formatCurrency(taxTotal, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fare Type</span>
                    <span className="font-medium">
                      {itinerary.AirItineraryFareInfo.FareType}
                    </span>
                  </div>

                  <div className="flex justify-between font-bold text-base pt-3 border-t border-gray-200">
                    <span>Total</span>
                    <span>
                      {formatCurrency(
                        fareBreakdown?.PassengerFare?.TotalFare?.Amount || 0,
                        currency
                      )}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-gray-100 space-y-2 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Passengers</span>
                      <span>
                        {fareBreakdown?.PassengerTypeQuantity?.Quantity || 1}{' '}
                        {fareBreakdown?.PassengerTypeQuantity?.Code || 'ADT'}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Refundable</span>
                      <span>{isRefundable ? 'Yes' : 'No'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed bottom book button */}
            <div className=" bg-white border-t border-gray-200 p-4">
              <button
                onClick={() => {
                  const flightCode = itinerary.AirItineraryFareInfo.FareSourceCode
                  onBookNow({
                    flightCode,
                    route,
                    departureDate,
                    cabinClass,
                    passengers,
                  })
                }}
                className="w-full bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default FlightDetailsSidebar
