import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { 
  CarRentalDestination, 
  CarRentalSearchParams, 
  CarRentalSearchResponse,
  CarRentalBookingParams,
  CarRentalBookingResponse,
  CarRentalCancelParams,
  CarRentalCancelResponse,
  CarRentalBookingDetailsResponse
} from '../types'
import { makeRequest } from './api-clients'
import { getCachedData, setCachedData } from '../db/indexedDB'
 
export const useCarRentalsDestinations = (p0: { staleTime: number; cacheTime: number }) => {
  const cacheKey = ['car-rentals', 'destination']
  return useQuery({
    queryKey: cacheKey,
    queryFn: async () => {
      // Check cache first
      const cachedData = await getCachedData<CarRentalDestination[]>(cacheKey.join('-'))
      if (cachedData) {
        console.log('Using Cached destinations')
        return cachedData
      }

      console.log('No cached destinations, fetching fresh data')
      // Fallback to Fetch Fresh API Results
      const data = await makeRequest<CarRentalDestination[]>('POST', '/api/rentals/destinations')

      // Save to cache for future use
      await setCachedData(cacheKey.join('-'), data)
      return data
    },
  })
}

export const useCarRentalsSearchMutation = () => {
  return useMutation({
    mutationKey: ['carRentalsSearch'],
    mutationFn: async (params: CarRentalSearchParams) => {
      return await makeRequest<CarRentalSearchResponse>('POST', '/api/rentals/search', params)
    },
  })
}

export const useCarRentalBookingMutation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationKey: ['carRentalBooking'],
    mutationFn: async (params: CarRentalBookingParams) => {
      return await makeRequest<CarRentalBookingResponse>('POST', '/api/rentals/book', params)
    },
    onSuccess: (data) => {
      // Invalidate car rental details queries to ensure fresh data
      queryClient.invalidateQueries({ queryKey: ['car-rental-details'] })
      
      // If we have a confirmation number, we can set the query data directly
      if (data.confirmationNumber) {
        queryClient.setQueryData(
          ['car-rental-details', data.confirmationNumber], 
          data
        )
      }
    },
  })
}

export const useCarRentalCancelMutation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationKey: ['carRentalCancel'],
    mutationFn: async (params: CarRentalCancelParams) => {
      return await makeRequest<CarRentalCancelResponse>('POST', '/api/rentals/cancel', params)
    },
    onSuccess: (data, variables) => {
      // Invalidate the booking details for the cancelled booking
      queryClient.invalidateQueries({ 
        queryKey: ['car-rental-details', variables.confirmation_id] 
      })
      
      // Invalidate all car rental details queries
      queryClient.invalidateQueries({ queryKey: ['car-rental-details'] })
    },
  })
}

export const useCarRentalBookingDetails = (confirmation_id: string, enabled: boolean = false) => {
  return useQuery({
    queryKey: ['car-rental-details', confirmation_id],
    queryFn: async () => {
      return await makeRequest<CarRentalBookingDetailsResponse>('POST', '/api/rentals/details', { confirmation_id })
    },
    enabled: enabled && !!confirmation_id,
  })
}
