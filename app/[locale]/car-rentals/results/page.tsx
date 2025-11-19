'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import CarRentalsFilterSection from '@/components/car-rentals/car-rentals-filter-section'
import { CarRentalsLoadingState } from '@/components/car-rentals/car-rental-skeleton'
import { CarRentalsSearchSuccessBanner } from '@/components/car-rentals/car-rental-success-state'
import { useCarRentalStore } from '@/stores/carRentalStore'

export default function CarRentalsResultsPage() {
  const router = useRouter()

  // Get search params and results from Zustand store
  const { searchParams, searchResults } = useCarRentalStore()

  console.log('Search results state data >> ', searchResults, searchParams)

  useEffect(() => {
    // Redirect if no search results in store
    if (!searchResults || !searchParams) {
      router.push('/car-rentals')
    }
  }, [searchResults, searchParams, router])

  // Show loading while checking for results
  if (!searchResults || !searchParams) {
    return (
      <main>
        <CarRentalsLoadingState />
      </main>
    )
  }

  // Show results
  return (
    <main>
      <CarRentalsSearchSuccessBanner
        data={searchResults}
        searchParams={searchParams}
      />
      <CarRentalsFilterSection
        data={searchResults}
        sessionId={searchResults.sessionId}
        searchParams={searchParams}
      />
    </main>
  )
}
