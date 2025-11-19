// components/FlightSearchForm.tsx
'use client'

import React, { useEffect, useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { MdSearch } from 'react-icons/md'
import { cn } from '@/lib/utils'
import { useFlightSearchStore } from '@/stores/flight-search-store'
import FlightFormSegment from './FlightFormSegment'
import PassengerSelector from './PassengerSelector'
import { JourneyType } from '@/lib/travelopro/flight-module/types'
// import { getAirports } from '@/lib/travelopro/flight-module/client'
import { useRouter } from 'next/navigation'
import { useGetFlightAirports } from '@/lib/react-query/flights.query'

const flightTabs = [
  { value: 'Return', label: 'Return' },
  { value: 'OneWay', label: 'One Way' },
  // { value: 'Circle', label: 'Multi City' },
]
export const formatDateToYYYYMMDD = (dateString: Date | string) => {
  const date = new Date(dateString)
  console.log("date =>",date)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0') // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const FlightSearchForm = () => {
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  const flightStore = useFlightSearchStore()
  const {
    journeyType,
    segments,
    setJourneyType,
    addSegment,
    validateSearch,
    cabin,
  } = flightStore


  // console.log("Flight Store Log", flightStore)

  const isValidSearch = validateSearch()

  // Load airports via React Query
  const { data: airportsQueryData, isLoading: isAirportsLoading, error: airportsError } =
    useGetFlightAirports()
  console.log("Airport Data ===>>",airportsQueryData);
  const handleSearch = async () => {
    if (!validateSearch()) {
      alert('Please select origin and destination for all flight segments.')
      return
    }
    console.log("FLight search data ==>>",segments);
    console.log("FLight search data dDate ==>>",segments[0].departureDate);
    console.log("FLight search data rDate ==>>",segments[0].returnDate);
    segments.map((segment:any,index:number) => {
      segment.departureDate = formatDateToYYYYMMDD(segment.departureDate)
      segment.returnDate = formatDateToYYYYMMDD(segment.returnDate)
    })
    console.log("Final segment =>", segments);

    // no global loading state; navigation handles transition

    try {
      const originDestinationInfo = segments.map((segment: any, index: number) => {
        const departureDate = segment.departureDate 
        // const departureDate =
        //   segment.departureDate instanceof Date
        //     ? segment.departureDate
        //     : new Date(segment.departureDate)

        const returnDate = segment.returnDate
        // const returnDate = segment.returnDate
        //   ? segment.returnDate instanceof Date
        //     ? segment.returnDate
        //     : new Date(segment.returnDate)
        //   : undefined

        return {
          departureDate: departureDate,
          // departureDate: departureDate.toISOString().split('T')[0],
          airportOriginCode: segment.from!.AirportCode,
          airportDestinationCode: segment.to!.AirportCode,
          ...(journeyType === 'Return' &&
            index === 0 &&
            returnDate && {
              returnDate: returnDate,
            }),
            // returnDate && {
            //   returnDate: returnDate.toISOString().split('T')[0],
            // }),
        }
      })

      const searchParams = new URLSearchParams({
        journeyType,
        OriginDestinationInfo: JSON.stringify(originDestinationInfo),
        class: cabin.class,
        adults: cabin.passengers.adults.toString(),
        childs: cabin.passengers.children.toString(),
        infants: cabin.passengers.infants.toString(),
        airlineCode: '',
      })
      console.log("Search params >>=>> ",searchParams);
      router.push(`/flights?${searchParams.toString()}`)
    } catch (error) {
      console.error('Search error:', error)
    }
  }

  // Ensure consistent hydration
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Resolve airports list to use
  const resolvedAirports = airportsQueryData || []
  useEffect(() => {
    if (airportsError) {
      console.error('Airport fetch error:', airportsError)
    }
  }, [airportsError,airportsQueryData])

  // Calculate disabled state consistently
  const isButtonDisabled = !isClient || !isValidSearch

  return (
    <div className="bg-white relative shadow-lg lg:rounded-lg">
      {/* Flight Type Radio Buttons */}
      <div className="flex md:hidden border-b">
        {flightTabs.map((tab) => (
          <label
            key={tab.value}
            className={cn(
              'flex-1 py-3 px-4 text-center cursor-pointer transition-all duration-200 border-b-2',
              journeyType === tab.value
                ? 'border-primary text-primary font-semibold bg-primary/5'
                : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            )}
          >
            <input
              type="radio"
              name="journeyType"
              value={tab.value}
              checked={journeyType === tab.value}
              onChange={(e) => setJourneyType(e.target.value as any)}
              className="sr-only lg:not-sr-only"
            />
            {tab.label}
          </label>
        ))}
      </div>

      {/* Compact Passenger & Class Selector */}
      <div className="flex justify-center md:justify-between p-4 border-b">
        {/* Desktop Custom Radio Buttons */}
        <div className="hidden md:flex items-center gap-x-6">
          {flightTabs.map((tab) => (
            <label
              key={tab.value}
              className={cn(
                'flex items-center gap-2 cursor-pointer transition-all duration-200 px-1.5 py-0.5 rounded-full group',
                journeyType === tab.value
                  ? 'bg-primary text-white font-semibold shadow-sm'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              )}
            >
              {/* Custom Radio Button */}
              <div
                className={cn(
                  'w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200',
                  journeyType === tab.value
                    ? 'border-white bg-white'
                    : 'border-gray-400 group-hover:border-primary bg-white'
                )}
              >
                {journeyType === tab.value && (
                  <div className="w-2 h-2 rounded-full bg-primary" />
                )}
              </div>

              <input
                type="radio"
                name="journeyType"
                value={tab.value}
                checked={journeyType === tab.value}
                onChange={(e) => setJourneyType(e.target.value as any)}
                className="sr-only"
              />
              <span className="text-sm font-medium whitespace-nowrap">
                {tab.label}
              </span>
            </label>
          ))}
        </div>
        <PassengerSelector />
      </div>

      {/* Flight Segments */}
      <div className="space-y-4 p-4">
        {segments.map((segment: any, index: number) => (
          <div
            key={index}
            className={cn(
              'relative',
              journeyType === 'Circle' && 'border rounded-lg bg-gray-50 p-4'
            )}
          >
            {journeyType === 'Circle' && (
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Flight {index + 1}
              </h3>
            )}
            <FlightFormSegment
              segmentIndex={index}
              airports={resolvedAirports}
              airportsLoading={isAirportsLoading}
            />
          </div>
        ))}

        {journeyType === 'Circle' && segments.length < 5 && (
          <button
            type="button"
            onClick={addSegment}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary hover:text-primary transition-all duration-200 flex items-center justify-center gap-2 text-sm"
          >
            <FaPlus className="w-4 h-4" />
            Add Another Flight
          </button>
        )}
      </div>

      {/* Search Button */}
      <div className="p-4 border-t bg-gray-50">
        <button
          onClick={handleSearch}
          disabled={isButtonDisabled}
          className="w-full bg-primary hover:bg-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-6 font-semibold flex items-center justify-center gap-2 transition-all duration-200 text-sm uppercase rounded-lg shadow-md"
        >
          <MdSearch className="w-5 h-5" />
          <span>Search Flights</span>
        </button>
      </div>
    </div>
  )
}

export default FlightSearchForm
