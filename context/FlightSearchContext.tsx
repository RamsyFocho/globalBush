'use client'
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react'
import { getAirlineLogo } from '../components/flight-search/helperFunc'
import { cn } from '@/lib/utils'
import { AirlineType, AirportType } from '@/lib/travelopro/flight-module/types'

export interface Filters {
  outboundTime: { morning: boolean; afternoon: boolean; evening: boolean }
  returnTime: { morning: boolean; afternoon: boolean; evening: boolean }
  outboundStops: {
    direct: boolean
    oneStop: boolean
    multiplStops: boolean
  }
  returnStops: { direct: boolean; oneStop: boolean; multiplStops: boolean }
  refundable: boolean
  eTicket: boolean
  airlines: Record<string, boolean> // Added airline filter
}

interface IFlightSearchContext {
  airports: AirportType[]
  airlines: AirlineType[]
  flights: any[]
  error: string | null
  isRefreshing: boolean
  filters: Filters
  setFilters: (filters: Filters | ((prev: Filters) => Filters)) => void
  setFlights: (flights: any[]) => void
  setError: (error: string | null) => void
  refreshFlights: () => Promise<void>
  getAirport: (code: string) => AirportType | undefined
  getAirline: (airlineCode: string) => AirlineType | undefined
  sessionId: string
}

const FlightSearchContext = createContext<IFlightSearchContext | undefined>(
  undefined
)

export const useFlightSearch = () => {
  const ctx = useContext(FlightSearchContext)
  if (!ctx) throw new Error('useFlightSearch must be used inside provider')
  return ctx
}

interface FlightSearchContextProviderProps {
  children: React.ReactNode
  airports: AirportType[]
  airlines: AirlineType[]
  initialFlights: any[]
  sessionId: string
  searchParams?: any
  onRefresh?: () => Promise<void>
}

export default function FlightSearchContextProvider({
  children,
  airports,
  airlines,
  initialFlights,
  sessionId,
  searchParams,
  onRefresh,
}: FlightSearchContextProviderProps) {
  const [flights, setFlights] = useState<any[]>(initialFlights)
  const [error, setError] = useState<string | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const [filters, setFilters] = useState<Filters>({
    outboundTime: { morning: false, afternoon: false, evening: false },
    returnTime: { morning: false, afternoon: false, evening: false },
    outboundStops: { direct: false, oneStop: false, multiplStops: false },
    returnStops: { direct: false, oneStop: false, multiplStops: false },
    refundable: false,
    eTicket: false,
    airlines: {},
  })

  // Update flights when initialFlights change (from parent refetch)
  useEffect(() => {
    setFlights(initialFlights)
  }, [initialFlights])

  // Helper function to get time category from departure time
  const getTimeCategory = (
    departureTime: string | Date | null | undefined
  ): 'morning' | 'afternoon' | 'evening' | null => {
    if (!departureTime) return null

    // Normalize to Date object whether input is string or Date
    let dt: Date
    if (departureTime instanceof Date) {
      dt = departureTime
    } else {
      dt = new Date(departureTime)
    }

    if (isNaN(dt.getTime())) return null

    const hours = dt.getHours()

    if (hours >= 2 && hours < 12) return 'morning'
    if (hours >= 12 && hours < 18) return 'afternoon'

    // 18:00 - 23:59 and 00:00 - 05:59 => evening category
    return 'evening'
  }

  const filterFlights = useCallback(() => {
    if (!initialFlights?.length) return []

    return initialFlights.filter((itinerary: any) => {
      // console.log("Itinerary >=>>", itinerary);
      const fareInfo = itinerary?.FareItinerary.AirItineraryFareInfo
      const operatingAirline = itinerary?.FareItinerary?.ValidatingAirlineCode

      const eTicket = itinerary?.FareItinerary?.TicketType === 'eTicket'
      const isRefundable = fareInfo.IsRefundable === 'Yes'

      // Refundable filter
      if (filters.refundable && !isRefundable) return false

      // E-ticket filter
      if (filters.eTicket && !eTicket) return false

      // Airline filter - check if any airlines are selected
      const selectedAirlines = Object.entries(filters.airlines)
        .filter(([_, selected]) => selected)
        .map(([code]) => code)

      if (selectedAirlines.length > 0) {
        if (!selectedAirlines.includes(operatingAirline)) {
          return false
        }
      }

      // Get flight segments
      const outboundSegments =
        itinerary?.FareItinerary?.OriginDestinationOptions[0]?.OriginDestinationOption[0]?.FlightSegment ||
        []
      const returnSegments =
        itinerary?.FareItinerary?.OriginDestinationOptions[1]?.OriginDestinationOption[0]?.FlightSegment ||
        []

      // Outbound time filter
      const outboundTimeSelected = Object.values(filters.outboundTime).some(
        (v) => v
      )
      
      // console.log("outboundTimeSelected >===>", { outboundTimeSelected, outboundSegments });
      // console.log("Value =>",outboundSegments.length>0);
      if (outboundTimeSelected && outboundSegments) {
        // const firstOutboundSegment = outboundSegments[0]/
        const departureTime = outboundSegments?.DepartureDateTime

        const timeCategory = getTimeCategory(departureTime)
        console.log("Time =>", { departureTime, timeCategory });

        if (!timeCategory || !filters.outboundTime[timeCategory]) {
          return false
        }
      }

      // Return time filter
      const returnTimeSelected = Object.values(filters.returnTime).some(
        (v) => v
      )
      if (returnTimeSelected && returnSegments) {
        // const firstReturnSegment = returnSegments[0]
        const departureTime = returnSegments?.DepartureDateTime
        const timeCategory = getTimeCategory(departureTime)

        if (!timeCategory || !filters.returnTime[timeCategory]) {
          return false
        }
      }

      const outboundStops =
        itinerary?.FareItinerary?.OriginDestinationOptions[0]?.TotalStops
      const returnStops =
        itinerary?.FareItinerary?.OriginDestinationOptions[1]?.TotalStops

      const outboundStopsSelected = Object.values(filters.outboundStops).some(
        (v) => v
      )
      const returnStopsSelected = Object.values(filters.returnStops).some(
        (v) => v
      )

      const stopsMatch =
        !outboundStopsSelected ||
        (filters.outboundStops.direct && outboundStops === 0) ||
        (filters.outboundStops.oneStop && outboundStops === 1) ||
        (filters.outboundStops.multiplStops && outboundStops > 1)

      const returnStopsMatch =
        !returnStopsSelected ||
        (filters.returnStops.direct && returnStops === 0) ||
        (filters.returnStops.oneStop && returnStops === 1) ||
        (filters.returnStops.multiplStops && returnStops > 1)

      if (!stopsMatch || !returnStopsMatch) return false

      return true
    })
  }, [initialFlights, filters])

  // Refresh flights function
  const refreshFlights = useCallback(async () => {
    if (!onRefresh) return

    setIsRefreshing(true)
    setError(null)

    try {
      await onRefresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh flights')
    } finally {
      setIsRefreshing(false)
    }
  }, [onRefresh])

  // Helpers
  const getAirport = useCallback(
    (code: string) => airports.find((a) => a.AirportCode === code),
    [airports]
  )

  const getAirline = useCallback(
    (airlineCode: string) =>
      airlines.find((a) => a.AirLineCode === airlineCode),
    [airlines]
  )

  useEffect(() => {
    setFlights(filterFlights())
  }, [filters, filterFlights])

  const value: IFlightSearchContext = {
    airports,
    sessionId,
    airlines,
    flights,
    error,
    isRefreshing,
    filters,
    setFilters,
    setFlights,
    setError,
    refreshFlights,
    getAirport,
    getAirline,
  }

  return (
    <FlightSearchContext.Provider value={value}>
      {children}
    </FlightSearchContext.Provider>
  )
}
