'use client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, RefreshCw, Search, Wifi, WifiOff } from 'lucide-react'
import Link from 'next/link'

interface ErrorStateProps {
  onRetry?: () => void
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
}

export function CarRentalsErrorState({
  onRetry,
  searchParams,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6 p-8">
      <div className="text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Unable to Load Car Rentals
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          We encountered an issue while searching for car rentals. This could be
          due to a temporary service interruption or network issue.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {onRetry && (
          <Button onClick={onRetry} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
        <Button variant="outline" asChild>
          <Link href="/car-rentals" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            New Search
          </Link>
        </Button>
      </div>

      <div className="text-sm text-gray-500 text-center">
        <p>If the problem persists, please contact our support team.</p>
      </div>
    </div>
  )
}

export function CarRentalsNetworkErrorState({
  onRetry,
}: {
  onRetry?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6 p-8">
      <div className="text-center">
        <WifiOff className="h-16 w-16 text-orange-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Connection Problem
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          It looks like you're having trouble connecting to our servers. Please
          check your internet connection and try again.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {onRetry && (
          <Button onClick={onRetry} className="flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            Retry Connection
          </Button>
        )}
        <Button variant="outline" asChild>
          <Link href="/car-rentals" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            New Search
          </Link>
        </Button>
      </div>
    </div>
  )
}

export function CarRentalsValidationErrorState({
  errors,
  onRetry,
  onModifySearch,
}: {
  errors: string[]
  onRetry?: () => void
  onModifySearch?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6 p-8">
      <div className="text-center">
        <AlertCircle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Search Information Required
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          Please complete all required fields to search for car rentals.
        </p>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-lg">Missing Information</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {errors.map((error, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-gray-600"
              >
                <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                {error}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Button onClick={onModifySearch} asChild className="flex items-center gap-2">
          <Search className="h-4 w-4" />
          Complete Search Form
      </Button>
    </div>
  )
}

export function CarRentalsServerErrorState({
  onRetry,
}: {
  onRetry?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6 p-8">
      <div className="text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Service Temporarily Unavailable
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          Our car rental service is currently experiencing technical
          difficulties. We're working to resolve this issue as quickly as
          possible.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {onRetry && (
          <Button onClick={onRetry} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
        <Button variant="outline" asChild>
          <Link href="/car-rentals" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            New Search
          </Link>
        </Button>
      </div>

      <div className="text-sm text-gray-500 text-center">
        <p>
          Please try again in a few minutes or contact support if the issue
          persists.
        </p>
      </div>
    </div>
  )
}
