import React from 'react'

import FlightBookingContextProvider from '@/context/FlightBookingContext'
import FlightBookingMain from './FlightBookingMain'
import {
  getAirlinesServer,
  getAirportsServer,
} from '@/app/actions/flight-search'

interface Props {
  searchParams: {
    fare_source_code: string
    session_id: string
    route?: string
    departure_date?: string
    cabin_class?: string
    passengers?: string
  }
}
const fetchRevalidatedFlight = async (params: {
  fare_source_code: string
  session_id: string
}): Promise<any> => {
  try {
    const res = await fetch(
      `${process.env.BASE_URL}/api/travelopro/validate-fare`,
      {
        method: 'POST',
        body: JSON.stringify(params),
      }
    )
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
    return null
  }
}

async function fetchFareRules(payload: {
  fare_source_code: string
  session_id: string
}): Promise<any> {
  try {
    const response = await fetch(
      `${process.env.BASE_URL}/api/travelopro/fare-rules`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }
    )

    if (!response.ok) {
      throw new Error(`Failed to fetch fare rules: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching fare rules:', error)
    throw error // Re-throw to let the caller handle it
  }
}

// Cache for 1 hour

const Page = async ({ searchParams }: Props) => {
  const params = await searchParams

  const [data, airports, airlines, fareRules] = await Promise.all([
    fetchRevalidatedFlight(params),
    getAirportsServer(),
    getAirlinesServer(),
    fetchFareRules(params),
  ])

  if (!data?.AirRevalidateResponse?.AirRevalidateResult?.IsValid) {
    return (
      <h1 className="p-16 font-bold text-center text-2xl">Flight not valid</h1>
    )
  }
  return (
    <div>
      <FlightBookingContextProvider airlines={airlines} airports={airports}>
        <FlightBookingMain
          fareItinerary={
            data?.AirRevalidateResponse?.AirRevalidateResult?.FareItineraries
              ?.FareItinerary
          }
          sessionId={params?.session_id}
          fareRules={fareRules}
          flightDetails={{
            route: params?.route,
            departureDate: params?.departure_date,
            cabinClass: params?.cabin_class,
            passengers: params?.passengers
              ? parseInt(params.passengers, 10)
              : undefined,
          }}
        />
      </FlightBookingContextProvider>
    </div>
  )
}

export default Page
