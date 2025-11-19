import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getCachedData, setCachedData } from '@/lib/db/indexedDB'
import { AirlineType, AirportType } from '../travelopro/flight-module/types'
import {
  getAirlinesServer,
  getAirportsServer,
  searchFlightAvailabilityServer,
  getTripDetailsServer,
} from '@/app/actions/flight-search'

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

export const useGetFlightAirports = () => {
  const cacheKey = ['flights', 'airports']
  
  return useQuery({
    queryKey: cacheKey,
    queryFn: async () => {
      const key = cacheKey.join('-')
      
      // Check cache first
      const cached = await getCachedData<AirportType[]>(key)
      
      // Only use cache if it exists AND has data
      if (cached && Array.isArray(cached) && cached.length > 0) {
        console.log("Using cached airports, count:", cached.length)
        return cached
      }
      
      // Fetch from server if cache is empty/invalid
      console.log("Cache miss or empty, fetching from server")
      try{
        const airports = await getAirportsServer()
        
        // Cache the fresh data (only if we got valid data)
        if (airports && Array.isArray(airports) && airports.length > 0) {
          await setCachedData(key, airports)
          console.log("Fresh airports loaded from server, count:", airports.length)
          return airports
        } else {
          console.error("Server returned invalid airports data",airports) //in this case, the error message
          
          return [];
        }

      }catch(error){
        console.error("Error fetching airports from server", error)
      }
      
    },
    staleTime: 6 * 60 * 60 * 1000, // 6 hours
  })
}

export const useGetFlightAirlines = () => {
  const cacheKey = ['flights', 'airlines']
  return useQuery({
    queryKey: cacheKey,
    queryFn: async () => {
      const key = cacheKey.join('-')
      const cached = await getCachedData<AirlineType[]>(key)
      if (cached) return cached

      const airlines = await getAirlinesServer()
      console.log("Airlines from the api ===>>", airlines);
      await setCachedData(key, airlines)
      return airlines
    },
    // Hard-coded: revalidate once per day
    staleTime: 24 * 60 * 60 * 1000,
  })
}

export const useGetFlightAvailabilityMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['flightAvailability'],
    mutationFn: async (payload: FlightAvailabilityPayload) => {
      return await searchFlightAvailabilityServer(payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flights', 'offers'] })
    },
  })
}

export const useGetTripDetailsMutation = () => {
  return useMutation({
    mutationKey: ['tripDetails'],
    mutationFn: async (tripId: string) => {
      return await getTripDetailsServer(tripId)
    },
  })
}
