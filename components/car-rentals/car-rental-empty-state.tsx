'use client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Car, Search, Filter, MapPin, Calendar } from 'lucide-react'
import Link from 'next/link'

interface EmptyStateProps {
  searchParams?: {
    pickupLocation?: string | null
    dropoffLocation?: string | null
    pickupDate?: string | null
    dropoffDate?: string | null
    pickupTime?: string | null
    dropoffTime?: string | null
    carType?: string | null
    driverAge?: string | null
  }
  onModifySearch?: () => void
}

export function CarRentalsEmptyState({
  searchParams,
  onModifySearch,
}: EmptyStateProps) {
  const hasSearchParams =
    searchParams && Object.values(searchParams).some((param) => param !== null)

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6 p-8">
      <div className="text-center">
        <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          No Car Rentals Found
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          {hasSearchParams
            ? "We couldn't find any car rentals matching your search criteria. Try adjusting your filters or search parameters."
            : 'Start your search to find the perfect car rental for your trip.'}
        </p>
      </div>

      {hasSearchParams && (
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-lg">Your Search Criteria</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {searchParams.pickupLocation && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  Pickup: {searchParams.pickupLocation}
                </span>
              </div>
            )}
            {searchParams.dropoffLocation && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  Dropoff: {searchParams.dropoffLocation}
                </span>
              </div>
            )}
            {searchParams.pickupDate && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  Pickup: {searchParams.pickupDate}
                </span>
              </div>
            )}
            {searchParams.dropoffDate && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  Dropoff: {searchParams.dropoffDate}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        {onModifySearch && (
          <Button
            onClick={onModifySearch}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            Modify Search
          </Button>
        )}
        <Button asChild>
          <Link href="/car-rentals" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            {hasSearchParams ? 'New Search' : 'Start Search'}
          </Link>
        </Button>
      </div>

      <div className="text-sm text-gray-500 text-center max-w-md">
        <p>
          {hasSearchParams
            ? 'Try expanding your search area, adjusting dates, or removing some filters to see more results.'
            : 'Enter your pickup and dropoff locations, dates, and preferences to find available car rentals.'}
        </p>
      </div>
    </div>
  )
}

export function CarRentalsNoResultsState({
  onClearFilters,
  onModifySearch,
}: {
  onClearFilters?: () => void
  onModifySearch?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] space-y-4 p-6">
      <div className="text-center">
        <Filter className="h-12 w-12 text-gray-400 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No Results Match Your Filters
        </h3>
        <p className="text-gray-600 text-sm">
          Try adjusting your filters to see more car rental options.
        </p>
      </div>

      <div className="flex gap-3">
        {onClearFilters && (
          <Button onClick={onClearFilters} variant="outline" size="sm">
            Clear All Filters
          </Button>
        )}
        {onModifySearch && (
          <Button onClick={onModifySearch} size="sm">
            Modify Search
          </Button>
        )}
      </div>
    </div>
  )
}
