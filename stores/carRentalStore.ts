import { create } from 'zustand'
import { CarRentalSearchResponse } from '@/lib/types'

interface SearchParams {
  pickupLocation: string
  dropoffLocation: string
  pickupDate: string
  dropoffDate: string
  pickupTime: string
  dropoffTime: string
  carType: string
  driverAge: string
}

interface CarRentalSearchState {
  // Search parameters (in-memory only, no persistence)
  searchParams: SearchParams | null

  // Search results (in-memory only, no persistence)
  searchResults: CarRentalSearchResponse | null

  // Actions
  setSearchParams: (params: SearchParams | null) => void
  setSearchResults: (results: CarRentalSearchResponse | null) => void
  setSearchData: (
    params: SearchParams,
    results: CarRentalSearchResponse
  ) => void
  clearSearch: () => void
}

export const useCarRentalStore = create<CarRentalSearchState>((set) => ({
  // Initial state
  searchParams: null,
  searchResults: null,

  // Set search parameters
  setSearchParams: (params) => set({ searchParams: params }),

  // Set search results
  setSearchResults: (results) => set({ searchResults: results }),

  // Set both params and results together
  setSearchData: (params, results) => {
    console.log('Setting search data', params, results)
    set({ searchParams: params, searchResults: results })
  },

  // Clear all search data
  clearSearch: () => set({ searchParams: null, searchResults: null }),
}))
