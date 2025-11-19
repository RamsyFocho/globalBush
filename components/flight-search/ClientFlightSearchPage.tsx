'use client'

import { useEffect, useState, useCallback } from 'react'
import { FlightSearchContent } from './FlightSearchContent'
import FlightSearchLoading from './FlightSearchLoading'
import NoResultsState from './NoResultsState'
import ErrorState from './ErrorState'
import {
  AirlineType,
  AirportType,
  FlightSearchParams,
} from '@/lib/travelopro/flight-module/types'
import {
  useGetFlightAirports,
  useGetFlightAirlines,
  useGetFlightAvailabilityMutation,
} from '@/lib/react-query/flights.query'

interface Props {
  searchParams: FlightSearchParams
}

interface FlightData {
  flights: any[]
  session_id: string
  error?: string
}

export default function ClientFlightSearchPage({ searchParams }: Props) {
  const [airports, setAirports] = useState<AirportType[]>([])
  const [airlines, setAirlines] = useState<AirlineType[]>([])
  const [flightData, setFlightData] = useState<FlightData>({
    flights: [],
    session_id: '',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [hasSearched, setHasSearched] = useState(false)

  // Store loading removed; rely on hook and local loading states

  // Queries for airports and airlines via React Query hooks
  const {
    data: airportsData,
    isLoading: isAirportsLoading,
    error: airportsError,
  } = useGetFlightAirports()

  const {
    data: airlinesData,
    isLoading: isAirlinesLoading,
    error: airlinesError,
  } = useGetFlightAirlines()

  // console.log('[LOG] airportsData: ', airportsData)
  // console.log('[LOG] airlinesData: ', airlinesData)

  // Mutation for flight availability
  const availability = useGetFlightAvailabilityMutation()

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    try {
      // set static datasets from queries
      setAirports(airportsData || [])
      setAirlines(airlinesData || [])

      // fire availability if params are valid
      // if (
      //   searchParams.OriginDestinationInfo &&
      //   searchParams.journeyType &&
      //   searchParams.class
      // ) {
      const payload = {
        journeyType: searchParams?.journeyType || 'OneWay',
        OriginDestinationInfo: JSON.parse(
          searchParams?.OriginDestinationInfo || '[]'
        ),
        class: searchParams?.class || 'Economy',
        airlineCode: searchParams?.airlineCode || '',
        adults: Number(searchParams?.adults || 1),
        childs: Number(searchParams?.childs || 0),
        infants: Number(searchParams?.infants || 0),
        requiredCurrency: 'XAF',
      }

      console.log('[LOG] Payload: >>===>>', payload)
      console.log('[LOG] Search Params: >>===>>', searchParams)

      const result = await availability.mutateAsync(payload)

      // console.log('[LOG] Result: ', result)
      setFlightData({
        flights: result.flights,
        session_id: result.session_id,
        error: (result as any)?.Errors?.ErrorMessage || '',
      })
      // }

      setHasSearched(true)
    } catch (error) {
      console.error('Error fetching data:', error)
      setFlightData({
        flights: [],
        session_id: '',
        error: '',
        // error: error instanceof Error ? error.message : 'Failed to fetch flight data',
      })
      setHasSearched(true)
    } finally {
      setIsLoading(false)
    }
  }, [airportsData, airlinesData, availability, searchParams])

  // Fetch data when searchParams change
  useEffect(() => {
    if (searchParams?.OriginDestinationInfo) {
      fetchData()
    }
  }, [searchParams])

  // Removed store loading sync

  const queriesLoading = isAirportsLoading || isAirlinesLoading

  // Show loading state
  if (isLoading || queriesLoading || availability.isPending) {
    return <FlightSearchLoading />
  }

  // Show error state
  if (
    flightData.error ||
    airportsError ||
    airlinesError ||
    availability.isError
  ) {
    return (
      <ErrorState
        error={
          flightData.error ||
          (airportsError as any)?.message ||
          (airlinesError as any)?.message ||
          (availability.error as any)?.message ||
          'Unknown error'
        }
        onGoBack={() => window.history.back()}
        onRetry={fetchData}
      />
    )
  }

  // Show no results if we've searched but found nothing
  if (hasSearched && !flightData.flights.length) {
    return <NoResultsState />
  }

  // Don't render anything if we haven't searched yet
  if (!hasSearched) {
    return null
  }

  const props = {
    airports,
    airlines,
    flights: flightData.flights,
    sessionId: flightData.session_id,
    searchParams,
  }

  return (
    <div className="min-h-screen mx-auto">
      <FlightSearchContent {...props} />
    </div>
  )
}
