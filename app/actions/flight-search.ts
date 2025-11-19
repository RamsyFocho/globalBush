// app/actions/flight-search.ts
"use server"

import {
  AirlineType,
  AirportType,
  FlightData,
} from '@/lib/travelopro/flight-module/types'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

async function fetchTravelopro<T>(endpoint: string): Promise<T | []> {

  console.log('✅✅ FETCH SERVER ACTION', `${BASE_URL}/api/travelopro/${endpoint}`)

  try {
    const response = await fetch(`${BASE_URL}/api/travelopro/${endpoint}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    })

    if (!response.ok) {
      const errorBody = await response.text();
      console.log(`Error response from ${endpoint}:`, errorBody);
      console.log('RESPONSE', response)
      throw new Error(
        `Travelopro request to ${endpoint} failed with status ${response.status}`,
      )
    }

    const data = (await response.json()) as T
    return data
  } catch (error) {
    console.error(`❌ Error fetching ${endpoint}:`, error)
    return [] as []
  }
}

export async function getAirportsServer(): Promise<AirportType[]> {
  return await fetchTravelopro<AirportType[]>('airports')
}

export async function getAirlinesServer(): Promise<AirlineType[]> {
  return await fetchTravelopro<AirlineType[]>('airlines')
}

type FlightAvailabilityPayload = {
  journeyType: 'Return' | 'OneWay' | 'Circle'
  OriginDestinationInfo: any[]
  class: string
  airlineCode?: string
  adults: number
  childs: number
  infants: number
  requiredCurrency: string
}

export type FlightAvailabilityResponse = {
  AirSearchResponse?: {
    AirSearchResult?: {
      FareItineraries?: any[]
    }
    session_id?: string
  }
}

export async function searchFlightAvailabilityServer(
  payload: FlightAvailabilityPayload
): Promise<FlightData> {

  const response = await fetch(
    `${BASE_URL}/api/travelopro/flight-availability`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
      }),
      cache: 'no-store',
    }
  )

  if (!response.ok) {
    throw new Error(
      `Travelopro availability request failed with status ${response.status}`,
    )
  }

  const data = await response.json()

  // console.log('[LOG] Flight Availability Response: ', data)
  
  return {
    flights: data?.AirSearchResponse?.AirSearchResult?.FareItineraries || [],
    session_id: data?.AirSearchResponse?.session_id || '',
  }
}

export async function getTripDetailsServer(id: string) {

  const response = await fetch(
    `${BASE_URL}/api/travelopro/trip-details/${id}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    }
  )

  if (!response.ok) {
    throw new Error(
      `Travelopro trip_details request failed with status ${response.status}`,
    )
  }

  const data = await response.json()

  // console.log('[LOG] Trip Details Response: ', data)
  return data?.TripDetailsResponse?.TripDetailsResult?.TravelItinerary ?? null
}
