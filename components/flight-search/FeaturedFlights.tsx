// app/components/FeaturedFlightsSection.tsx
'use client'

import FeaturedFlightsCarousel from './FeaturedFlightsCarousel'
import FeaturedFlightSkeleton from './FeaturedFlightSkeleton'
import { useGetFlightAirlines, useGetFlightAirports } from '@/lib/react-query/flights.query'

export default function FeaturedFlightsSection() {
  const { data: airlines, isLoading: airlinesLoading, error: airlinesError } =
    useGetFlightAirlines()
  const { data: airports, isLoading: airportsLoading, error: airportsError } =
    useGetFlightAirports()

  if (airlinesLoading || airportsLoading) {
    return <FeaturedFlightSkeleton />
  }

  if (airlinesError || airportsError || !airlines || !airports) {
    return null
  }

  return <FeaturedFlightsCarousel airlines={airlines} airports={airports} />
}
