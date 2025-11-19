// FlightBookingSideBar.tsx
import { useFlightBooking } from '@/context/FlightBookingContext'
import { cabinClassMap, formatCurrency } from '@/lib/utils'
import {
  Plane,
  ShoppingCart,
  Info,
  Luggage,
  Users,
  Tag,
  MapPin,
} from 'lucide-react'
import React from 'react'

interface FlightBookingSideBarProps {
  fareInfo: any
  flightType: string
  originDestinationOptions: any[]
}

const passengerTypeMap = (code: string) => {
  const typeMap: Record<string, string> = {
    ADT: 'Adult',
    CHD: 'Child',
    INF: 'Infant',
    CNN: 'Child',
    INS: 'Infant with Seat',
  }
  return typeMap[code] || code
}

const FlightBookingSideBar = ({
  fareInfo,
  flightType,
  originDestinationOptions,
}: FlightBookingSideBarProps) => {
  const itinTotalFares = fareInfo?.ItinTotalFares
  const fareBreakdowns = fareInfo?.FareBreakdown || []
  const isRefundable = fareInfo?.IsRefundable === 'Yes'
  const { getAirport } = useFlightBooking()
  console.log(flightType)

  // Get route information
  const outboundFlights = originDestinationOptions?.[0]?.OriginDestinationOption
  const firstOutboundFlights = outboundFlights?.[0]?.FlightSegment
  const lastOutboundFlights =
    outboundFlights?.[outboundFlights?.length - 1]?.FlightSegment

  const cabinClass = firstOutboundFlights?.CabinClassCode
  const returnFlights = originDestinationOptions?.[1]?.OriginDestinationOption

  const firstReturnFlight = returnFlights?.[0]?.FlightSegment
  const lastReturnFlight =
    returnFlights?.[returnFlights?.length - 1]?.FlightSegment

  const outboundRoute = outboundFlights
    ? `${
        getAirport(firstOutboundFlights.DepartureAirportLocationCode)?.City ||
        firstOutboundFlights.DepartureAirportLocationCode
      } to ${
        getAirport(lastOutboundFlights.ArrivalAirportLocationCode)?.City ||
        lastOutboundFlights.ArrivalAirportLocationCode
      }`
    : ''

  const returnRoute = returnFlights
    ? `${
        getAirport(firstReturnFlight?.DepartureAirportLocationCode)?.City ||
        firstReturnFlight?.DepartureAirportLocationCode
      } to ${
        getAirport(lastReturnFlight?.ArrivalAirportLocationCode)?.City ||
        lastReturnFlight?.ArrivalAirportLocationCode
      }`
    : ''

  // Calculate total passengers
  const totalPassengers = fareBreakdowns.reduce(
    (total: number, breakdown: any) => {
      return total + (breakdown.PassengerTypeQuantity?.Quantity || 0)
    },
    0
  )

  // Get flight segments for baggage mapping
  const getFlightSegments = () => {
    const segments: any[] = []

    // Outbound segments
    if (outboundFlights) {
      outboundFlights.forEach((option: any, index: number) => {
        const flight = option.FlightSegment
        segments.push({
          departure: flight.DepartureAirportLocationCode,
          arrival: flight.ArrivalAirportLocationCode,
          flightNumber: flight.FlightNumber,
          segmentType: 'outbound',
          segmentIndex: index,
        })
      })
    }

    // Return segments
    const returnOptions = originDestinationOptions?.[1]?.OriginDestinationOption
    if (returnOptions) {
      returnOptions.forEach((option: any, index: number) => {
        const flight = option.FlightSegment
        segments.push({
          departure: flight.DepartureAirportLocationCode,
          arrival: flight.ArrivalAirportLocationCode,
          flightNumber: flight.FlightNumber,
          segmentType: 'return',
          segmentIndex: index,
        })
      })
    }

    return segments
  }

  const flightSegments = getFlightSegments()

  // Get precise baggage information mapped to segments
  const getSegmentBaggageInfo = () => {
    if (!fareBreakdowns.length || !flightSegments.length) return null

    const segmentBaggage: any[] = []

    // For each fare breakdown (usually one per passenger type)
    fareBreakdowns.slice(0, 1).forEach((breakdown: any) => {
      const baggageAllowances = breakdown.Baggage || []
      const cabinBaggageAllowances = breakdown.CabinBaggage || []

      // Map baggage allowances to flight segments
      flightSegments.forEach((segment, index) => {
        const baggage =
          baggageAllowances[index] || baggageAllowances[0] || 'Check fare rules'
        const cabinBaggage =
          cabinBaggageAllowances[index] ||
          cabinBaggageAllowances[0] ||
          'Included'

        segmentBaggage.push({
          ...segment,
          baggage,
          cabinBaggage,
          passengerType: passengerTypeMap(
            breakdown.PassengerTypeQuantity?.Code
          ),
        })
      })
    })

    return segmentBaggage
  }

  const segmentBaggageInfo = getSegmentBaggageInfo()

  // Get unique baggage summary for quick overview
  const getBaggageSummary = () => {
    if (!segmentBaggageInfo) return null

    const uniqueBaggage = [...new Set(segmentBaggageInfo.map((s) => s.baggage))]
    const uniqueCabinBaggage = [
      ...new Set(segmentBaggageInfo.map((s) => s.cabinBaggage)),
    ]

    return {
      checked: uniqueBaggage,
      cabin: uniqueCabinBaggage,
    }
  }

  const baggageSummary = getBaggageSummary()

  return (
    <div className="w-full lg:col-span-1">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-4">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Booking Summary
          </h3>

          {/* Flight Routes */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Plane className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">
                  {outboundRoute || 'Outbound Flight'}
                </div>
                <div className="text-xs text-gray-500">
                  {cabinClassMap(cabinClass)} • {flightType}
                  {outboundFlights && outboundFlights.length > 1 && (
                    <span> • {outboundFlights.length} segment(s)</span>
                  )}
                </div>
              </div>
            </div>

            {flightType === 'Return' && returnFlights && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <Plane className="w-4 h-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{returnRoute}</div>
                  <div className="text-xs text-gray-600">
                    {cabinClassMap(returnFlights?.CabinClassCode)} •{' '}
                    {flightType}
                    {returnFlights?.length > 1 && (
                      <span> • {returnFlights.length} segment(s)</span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Passenger Summary */}
          {totalPassengers > 0 && (
            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-sm text-blue-800">
                  {totalPassengers} Passenger
                  {totalPassengers > 1 ? 's' : ''}
                </span>
              </div>
              <div className="mt-2 space-y-1">
                {fareBreakdowns.map((breakdown: any, index: number) => (
                  <div
                    key={index}
                    className="flex justify-between text-xs text-blue-700"
                  >
                    <span>
                      {breakdown.PassengerTypeQuantity?.Quantity}{' '}
                      {passengerTypeMap(breakdown.PassengerTypeQuantity?.Code)}
                    </span>
                    <span>
                      {formatCurrency(
                        parseFloat(
                          breakdown?.PassengerFare?.TotalFare?.Amount || '0'
                        ),
                        breakdown?.PassengerFare?.TotalFare?.CurrencyCode ||
                          'XAF'
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fare Details */}
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3 flex items-center">
              <Tag className="w-4 h-4 mr-2" />
              Fare Breakdown
            </h4>

            <div className="space-y-3 text-sm">
              {/* Base Fare */}
              {itinTotalFares?.BaseFare && (
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span>Base Fare</span>
                  <span className="font-medium">
                    {formatCurrency(
                      parseFloat(itinTotalFares.BaseFare.Amount),
                      itinTotalFares.BaseFare.CurrencyCode
                    )}
                  </span>
                </div>
              )}

              {/* Taxes Breakdown */}
              {fareBreakdowns[0]?.PassengerFare?.Taxes?.map(
                (tax: any, index: number) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-2"
                  >
                    <span className="text-gray-600">
                      {tax.TaxCode === 'YQTax'
                        ? 'Fuel Surcharge (YQ)'
                        : tax.TaxCode === 'YR'
                          ? 'Security Fee (YR)'
                          : tax.TaxCode === 'OtherTaxes'
                            ? 'Other Taxes'
                            : tax.TaxCode}
                    </span>
                    <span
                      className={
                        parseFloat(tax.Amount) < 0
                          ? 'text-green-600'
                          : 'text-gray-900'
                      }
                    >
                      {parseFloat(tax.Amount) < 0 ? '-' : ''}
                      {formatCurrency(
                        Math.abs(parseFloat(tax.Amount)),
                        tax.CurrencyCode
                      )}
                    </span>
                  </div>
                )
              )}

              {/* Total Tax */}
              {itinTotalFares?.TotalTax && (
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded border-t">
                  <span className="font-medium">Total Taxes & Fees</span>
                  <span className="font-medium">
                    {formatCurrency(
                      parseFloat(itinTotalFares.TotalTax.Amount),
                      itinTotalFares.TotalTax.CurrencyCode
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* Total Fare */}
            {itinTotalFares?.TotalFare && (
              <div className="border-t mt-4 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total Amount</span>
                  <span className="text-xl font-bold text-primary">
                    {formatCurrency(
                      parseFloat(itinTotalFares.TotalFare.Amount),
                      itinTotalFares.TotalFare.CurrencyCode
                    )}
                  </span>
                </div>
              </div>
            )}

            {/* Fare Type and Refundability */}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-start">
                <Info className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">
                    {fareInfo?.FareType || 'Standard'} Fare
                  </p>
                  <p
                    className={isRefundable ? 'text-green-600' : 'text-red-600'}
                  >
                    {isRefundable ? '✓ Refundable' : '✗ Non-refundable'}
                  </p>
                </div>
              </div>
            </div>

            {/* Baggage Information */}
            {segmentBaggageInfo && (
              <div className="mt-4">
                <div className="flex items-center mb-3">
                  <Luggage className="w-4 h-4 text-green-600 mr-2" />
                  <h5 className="font-semibold text-green-900 text-sm">
                    Baggage Allowance
                  </h5>
                </div>

                {/* Quick Summary */}
                {baggageSummary && (
                  <div className="mb-3 p-3 bg-green-50 rounded-lg border border-green-100">
                    <div className="text-xs text-green-800">
                      <div className="font-medium mb-1">Summary:</div>
                      <div>Checked: {baggageSummary.checked.join(', ')}</div>
                      <div>Cabin: {baggageSummary.cabin.join(', ')}</div>
                    </div>
                  </div>
                )}

                {/* Detailed Segment Information */}
                <div className="space-y-2">
                  {segmentBaggageInfo.map((segment, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-gray-50 rounded border text-xs"
                    >
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <span className="font-medium">
                          {segment.departure} → {segment.arrival}
                        </span>
                        {segment.flightNumber && (
                          <span className="text-gray-500">
                            Flight {segment.flightNumber}
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-green-700">
                          {segment.baggage}
                        </div>
                        <div className="text-gray-600">
                          {segment.cabinBaggage}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlightBookingSideBar
