import {
  AirportType,
  CabinDetails,
  FlightSegment,
} from '@/lib/travelopro/flight-module/types'

export interface FlightSearchState {
  // State
  journeyType: 'OneWay' | 'Return' | 'Circle'
  segments: FlightSegment[]
  cabin: CabinDetails

  // Actions
  setJourneyType: (type: 'OneWay' | 'Return' | 'Circle') => void
  setCabin: (cabin: CabinDetails) => void
  // Segment actions
  updateSegment: (index: number, updates: Partial<FlightSegment>) => void
  addSegment: () => void
  removeSegment: (index: number) => void
  swapSegmentLocations: (index: number) => void

  // Validation
  validateSearch: () => boolean

  // Search action
}
