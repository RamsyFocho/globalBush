'use client'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function CarRentalCardSkeleton() {
  return (
    <Card className="flex flex-col md:flex-row gap-4 rounded-2xl shadow-md overflow-hidden">
      {/* Image Section Skeleton */}
      <div className="w-full md:w-1/3 h-48 md:h-[340px] relative">
        <Skeleton className="w-full h-full" />
      </div>

      {/* Content Section Skeleton */}
      <div className="flex-1 flex flex-col justify-between">
        <CardHeader>
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="flex flex-col justify-between h-full">
          {/* Specs grid skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>

          {/* Price + Rating skeleton */}
          <div className="flex justify-between items-center mt-4">
            <div>
              <Skeleton className="h-6 w-20 mb-1" />
              <Skeleton className="h-4 w-16" />
            </div>
            <div className="text-right">
              <Skeleton className="h-4 w-24 mb-1" />
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-10 w-24" />
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}

export function CarRentalsPageSkeleton() {
  return (
    <main className="p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Filters Skeleton */}
      <aside className="md:col-span-1 space-y-6 border border-gray-500 rounded-lg p-5 h-max md:sticky left-0 top-24">
        <Skeleton className="h-6 w-16" />

        <div>
          <Skeleton className="h-5 w-24 mb-2" />
          <Skeleton className="h-4 w-full mb-1" />
          <Skeleton className="h-4 w-20" />
        </div>

        <div>
          <Skeleton className="h-5 w-20 mb-2" />
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2 mb-1">
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>

        <div>
          <Skeleton className="h-5 w-12 mb-2" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2 mb-1">
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      </aside>

      {/* Car Listings Skeleton */}
      <section className="md:col-span-3 space-y-6">
        <Skeleton className="h-8 w-48" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="transform transition-all duration-100">
            <CarRentalCardSkeleton />
          </div>
        ))}
      </section>
    </main>
  )
}

export function CarRentalsLoadingState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      <p className="text-lg font-medium text-gray-600">
        Searching for car rentals...
      </p>
      <p className="text-sm text-gray-500">This may take a few moments</p>
    </div>
  )
}
