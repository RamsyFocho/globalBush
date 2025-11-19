'use client'
import { AirportType } from '@/components/flight-search-form/FlightSearchForm'
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react'
import { getAirlineLogo } from '../components/flight-search/helperFunc'
import { cn } from '@/lib/utils'

interface AirlineType {
  AirLineCode: string
  AirLineName: string
  AirLineLogo: string
}

interface IFlightBookingContext {
  airports: AirportType[]
  airlines: AirlineType[]
  error: string | null
  setError: (error: string | null) => void
  getAirport: (code: string) => AirportType | undefined
  getAirportDisplay: (code: string, className?: string) => React.ReactElement
  getAirlineLogo: (airlineCode: string) => string | undefined
  getAirline: (airlineCode: string) => AirlineType | undefined
}

const FlightBookingContext = createContext<IFlightBookingContext | undefined>(
  undefined
)

export const useFlightBooking = () => {
  const ctx = useContext(FlightBookingContext)
  if (!ctx) throw new Error('useFlightSearch must be used inside provider')
  return ctx
}

interface FlightBookingContextProviderProps {
  children: React.ReactNode
  airports: AirportType[]
  airlines: AirlineType[]
}

export default function FlightBookingContextProvider({
  children,
  airports,
  airlines,
}: FlightBookingContextProviderProps) {
  const [error, setError] = useState<string | null>(null)

  // Helpers
  const getAirport = useCallback(
    (code: string) => airports.find((a) => a.AirportCode === code),
    [airports]
  )

  const getAirportDisplay = useCallback(
    (code: string, className?: string) => {
      const airport = airports.find((a) => a.AirportCode === code)
      if (!airport) {
        return <p className={cn('text-sm text-gray-500', className)}>{code}</p>
      }
      return (
        <div className={className}>
          <p className={cn('test-sm font-meduim line-clamp-1 max-w-20')}>
            {airport.City}
          </p>
        </div>
      )
    },
    [airports]
  )

  const getAirlineLogoFunc = useCallback(
    (airlineCode: string) =>
      airlines.find((a) => a.AirLineCode === airlineCode)?.AirLineLogo ||
      getAirlineLogo(airlineCode),
    [airlines]
  )
  const getAirline = useCallback(
    (airlineCode: string) =>
      airlines.find((a) => a.AirLineCode === airlineCode),

    [airlines]
  )

  const value: IFlightBookingContext = {
    airports,
    airlines,
    error,
    setError,
    getAirport,
    getAirportDisplay,
    getAirlineLogo: getAirlineLogoFunc,
    getAirline,
  }

  return (
    <FlightBookingContext.Provider value={value}>
      {children}
    </FlightBookingContext.Provider>
  )
}
