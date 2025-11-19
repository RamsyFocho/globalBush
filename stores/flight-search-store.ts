// stores/flight-search-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { FlightSearchState } from '../app/[locale]/types'
import { FlightSegment } from '@/lib/travelopro/flight-module/types'

export const useFlightSearchStore = create<FlightSearchState>()(
  persist(
    (set, get) => ({
      // Initial state
      journeyType: 'Return',
      segments: [
        {
          from: null,
          to: null,
          departureDate: new Date(),
          returnDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // +6 days
        },
      ],
      cabin: {
        passengers: { adults: 1, children: 0, infants: 0 },
        class: 'Economy',
      },
      // Network-derived state removed: airports, isLoading, isFetching

      // Actions
      setJourneyType: (journeyType) => {
        const { segments } = get()

        let newSegments = [...segments]

        if (journeyType === 'OneWay') {
          // Remove return dates and extra segments
          newSegments = newSegments.slice(0, 1).map((segment) => ({
            ...segment,
            returnDate: undefined,
          }))
        } else if (journeyType === 'Return') {
          // Ensure first segment has return date
          newSegments = newSegments.slice(0, 1).map((segment, index) => ({
            ...segment,
            returnDate:
              segment.returnDate ||
              new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
          }))
        } else if (journeyType === 'Circle' && newSegments.length < 2) {
          // Add second segment for circle trips
          newSegments.push({
            from: null,
            to: null,
            departureDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          })
        }

        set({ journeyType, segments: newSegments })
      },

      setCabin: (cabin) => set({ cabin }),

      updateSegment: (index, updates) => {
        const { segments } = get()
        const newSegments = [...segments]
        newSegments[index] = { ...newSegments[index], ...updates }
        set({ segments: newSegments })
      },

      addSegment: () => {
        const { segments } = get()
        if (segments.length < 5) {
          const newSegment: FlightSegment = {
            from: null,
            to: null,
            departureDate: new Date(
              Date.now() + segments.length * 7 * 24 * 60 * 60 * 1000
            ),
          }
          set({ segments: [...segments, newSegment] })
        }
      },

      removeSegment: (index) => {
        const { segments } = get()
        if (segments.length > 1) {
          const newSegments = segments.filter((_, i) => i !== index)
          set({ segments: newSegments })
        }
      },

      swapSegmentLocations: (index) => {
        const { segments } = get()
        const newSegments = [...segments]
        newSegments[index] = {
          ...newSegments[index],
          from: newSegments[index].to,
          to: newSegments[index].from,
        }
        set({ segments: newSegments })
      },

      validateSearch: () => {
        const { segments } = get()
        return segments.every((segment) => segment.from && segment.to)
      },
    }),
    {
      name: 'flight-search-storage',
      partialize: (state) => ({
        cabin: state.cabin,
        journeyType: state.journeyType,
        segments: state.segments,
      }),
      // Add migration to handle date conversion
      version: 1,
      migrate: (persistedState: any, version: number) => {
        if (version === 0) {
          // Convert date strings to Date objects when migrating from version 0
          if (persistedState.segments) {
            persistedState.segments = persistedState.segments.map(
              (segment: any) => ({
                ...segment,
                departureDate: new Date(segment.departureDate),
                returnDate: segment.returnDate
                  ? new Date(segment.returnDate)
                  : undefined,
              })
            )
          }
        }
        return persistedState
      },
    }
  )
)
