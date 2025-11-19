// components/FlightFormSegment.tsx
import React from 'react'
import { MdClose } from 'react-icons/md'
import { FaArrowRightArrowLeft } from 'react-icons/fa6'
import { useFlightSearchStore } from '@/stores/flight-search-store'
import FlightSearchInput from './FlightSearchInput'
import FlightDateSelector from './FlightDateSelector'
import { addDays } from 'date-fns'
import {formatDateToYYYYMMDD} from './FlightSearchForm';
import { AirportType } from '@/lib/travelopro/flight-module/types'

interface FlightFormSegmentProps {
  segmentIndex: number
  airports: AirportType[]
  airportsLoading?: boolean
}

const FlightFormSegment: React.FC<FlightFormSegmentProps> = ({
  segmentIndex,
  airports,
  airportsLoading,
}) => {
  const {
    segments,
    journeyType,
    updateSegment,
    swapSegmentLocations,
    removeSegment,
  } = useFlightSearchStore()

  const segment = segments[segmentIndex]
  const segmentsLength = segments.length

  if (!segment) return null

  // Calculate the minimum date for this segment based on previous segments
  const getMinDepartureDate = () => {
    if (segmentIndex === 0) {
      // First segment - can be today or any future date
      return new Date()
    }

    // For subsequent segments, minimum date is the day after previous segment's departure
    const previousSegment = segments[segmentIndex - 1]
    if (previousSegment?.departureDate) {
      return addDays(previousSegment.departureDate, 1)
    }

    return new Date()
  }

  // Handle departure date change - update subsequent segments if needed
  const handleDepartureDateChange = (date: Date) => {
    // formatDt
    updateSegment(segmentIndex, { departureDate: date })
    console.log('Departure Date==>>', date)

    // If this change affects subsequent segments, update them too
    if (segmentIndex < segmentsLength - 1) {
      const nextSegment = segments[segmentIndex + 1]
      if (nextSegment?.departureDate && nextSegment.departureDate <= date) {
        // Auto-adjust next segment to be at least one day after this segment
        const minNextDate = addDays(date, 1)
        updateSegment(segmentIndex + 1, { departureDate: minNextDate })
      }
    }
  }

  // Handle return date change with validation
  const handleReturnDateChange = (date: Date) => {
    console.log('Return Date==>>', date)

    updateSegment(segmentIndex, { returnDate: date })
  }
  // const formatDateToYYYYMMDD = (dateString: Date | string) => {
  //   const date = new Date(dateString)
  //   const year = date.getFullYear()
  //   const month = String(date.getMonth() + 1).padStart(2, '0') // Months are 0-indexed
  //   const day = String(date.getDate()).padStart(2, '0')
  //   return `${year}-${month}-${day}`
  // }
  // Get the appropriate return date value
  const getReturnDateValue = () => {
    
    // always return it into a yy-mm-dd format in order to avoid witch craft
    let rDate;
    let dDate;
    // format the date to easily check conditions
    if (segment.returnDate) {
      rDate = formatDateToYYYYMMDD(segment.returnDate);
    }
    if (segment.departureDate) {
      dDate = formatDateToYYYYMMDD(segment.departureDate);
    }
    console.log('segment.returnDate ==>>', segment.returnDate)
    console.log('segment.departureDate ==>>', segment.departureDate)
    console.log(
      'checking validity ==>>',
      rDate > dDate
    )
    if (segment.returnDate && rDate > dDate) {
      return segment.returnDate
    }

    // Only provide a default if no return date is set
    return addDays(segment.departureDate, 2)
  }

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-3">
      {/* Segment Header for Multi-City */}
      {journeyType === 'Circle' && segmentsLength > 1 && (
        <div className="md:col-span-2 flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-700">
            Segment {segmentIndex + 1}
          </h3>
          {segmentIndex > 0 && (
            <div className="text-xs text-gray-500">
              {segmentIndex === 1 ? 'Then' : `After Segment ${segmentIndex}`}
            </div>
          )}
        </div>
      )}

      {/* Origin & Destination */}
      <div className="relative grid md:grid-cols-2 gap-3">
        <FlightSearchInput
          value={segment.from}
          onSelect={(airport) => updateSegment(segmentIndex, { from: airport })}
          label={segmentIndex === 0 ? 'From' : `From ${segmentIndex + 1}`}
          placeholder="City or airport"
          className="border rounded-lg"
          airports={airports}
          isLoading={!!airportsLoading}
        />

        {/* Swap Button */}
        <div className="flex justify-center absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <button
            type="button"
            onClick={() => swapSegmentLocations(segmentIndex)}
            className="p-1.5 text-yellow-400 bg-white border border-yellow-400 rounded-full hover:bg-yellow-400 hover:text-white transition-all duration-200 shadow-sm"
            aria-label="Swap locations"
          >
            <FaArrowRightArrowLeft className="w-3 h-3" />
          </button>
        </div>

        <FlightSearchInput
          value={segment.to}
          onSelect={(airport) => updateSegment(segmentIndex, { to: airport })}
          label={
            segmentIndex === segmentsLength - 1
              ? 'To'
              : `To ${segmentIndex + 1}`
          }
          placeholder="City or airport"
          className="border rounded-lg"
          airports={airports}
          isLoading={!!airportsLoading}
        />
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-3">
        {/* Departure Date */}
        <FlightDateSelector
          value={segment.departureDate}
          onSelect={handleDepartureDateChange}
          label={
            journeyType === 'Circle' && segmentsLength > 1
              ? `Depart ${segmentIndex + 1}`
              : segmentIndex === 0
                ? 'Depart'
                : `Depart ${segmentIndex + 1}`
          }
          className="border rounded-lg"
          minDate={getMinDepartureDate()}
        />

        {/* Return Date (only for Return journey type and first segment) */}
        {journeyType === 'Return' && segmentIndex === 0 && (
          <FlightDateSelector
            value={getReturnDateValue()}
            onSelect={handleReturnDateChange}
            label="Return"
            className="border rounded-lg"
            isReturn={true}
            departDate={segment.departureDate}
          />
        )}

        {/* Next Segment Departure for Multi-City */}
        {journeyType === 'Circle' && segmentIndex < segmentsLength - 1 && (
          <div className="text-xs text-gray-500 flex items-center justify-center">
            Then continue to next segment
          </div>
        )}
      </div>

      {/* Date validation message */}
      {journeyType === 'Circle' && segmentIndex > 0 && (
        <div className="md:col-span-2 text-xs text-gray-500">
          Departure must be after{' '}
          {segmentIndex === 1 ? 'first flight' : `segment ${segmentIndex}`}
        </div>
      )}

      {/* Remove Button for segments that can be removed */}
      {(journeyType === 'Circle' && segmentIndex >= 2) ||
      (journeyType === 'Return' && segmentIndex > 0) ||
      (segmentsLength > 1 && segmentIndex > 0) ? (
        <button
          type="button"
          onClick={() => removeSegment(segmentIndex)}
          className="absolute -top-2 -right-2 z-40 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full transition-all duration-200 bg-white border border-red-200 shadow-sm"
          aria-label={`Remove segment ${segmentIndex + 1}`}
        >
          <MdClose className="w-3 h-3" />
        </button>
      ) : null}
    </div>
  )
}

export default FlightFormSegment
