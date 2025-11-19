'use client'

import React, { useState } from 'react'
import FlightMain from './FlightMain'
import NoResultsState from './NoResultsState'
import FlightDetailsSidebar from './FlightDetailsSidebar'
import { useFlightSearch } from '@/context/FlightSearchContext'
import { useRouter } from 'next/navigation'

const FlightSearchResults = () => {
  const [expandedFlight, setExpandedFlight] = useState<string | null>(null)
  const { flights } = useFlightSearch()
  const { sessionId } = useFlightSearch()
  const router = useRouter()
  const handleBookNow = (flightDetails: {
    flightCode: string
    route: string
    departureDate: string
    cabinClass: string
    passengers: number
  }) => {
    // Clear the sidebar first
    setExpandedFlight(null)

    // Then redirect with all flight details
    const params = new URLSearchParams({
      fare_source_code: flightDetails.flightCode,
      session_id: sessionId,
      route: flightDetails.route,
      departure_date: flightDetails.departureDate,
      cabin_class: flightDetails.cabinClass,
      passengers: flightDetails.passengers.toString(),
    })

    router.push(`/flights/book-flight?${params.toString()}`)
  }

  {
    if (!flights || flights.length === 0) {
      return <NoResultsState />
    }
  }

  return (
    <>
      <div className="min-h-screen flex-1">
        {/* Results */}
        <div className="mx-auto p-0 sm:px-6 lg:px-8 py-0">
          <div className="space-y-6">
            {flights.map((item) => {
              const _id =
                item?.FareItinerary?.AirItineraryFareInfo?.FareSourceCode
              return (
                <FlightMain
                  key={_id}
                  flight={item}
                  id={_id}
                  setExpandedFlight={setExpandedFlight}
                  expandedFlight={expandedFlight}
                />
              )
            })}
          </div>
        </div>
      </div>
      <FlightDetailsSidebar
        expandedFlight={expandedFlight}
        setExpandedFlight={setExpandedFlight}
        onBookNow={handleBookNow}
      />
    </>
  )
}

export default FlightSearchResults
