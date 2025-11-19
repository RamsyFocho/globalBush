import FlightBookingPage from '@/components/flight-booking/FlightBookingPage'
import React, { Suspense } from 'react'
import { FlightHeader } from '@/components/flight-booking/FlightHeader'
import FlightSearchLoading from '@/components/flight-search/FlightSearchLoading'

interface Props {
  searchParams: Promise<{
    fare_source_code: string
    session_id: string
    route?: string
    departure_date?: string
    cabin_class?: string
    passengers?: string
  }>
}

const Page = async ({ searchParams }: Props) => {
  const params = await searchParams

  return (
    <div>
      <FlightHeader />

      <Suspense
        fallback={
          <div className="container mx-auto">
            <FlightSearchLoading title="Validating flight details..." />
          </div>
        }
      >
        <FlightBookingPage searchParams={params} />
      </Suspense>
    </div>
  )
}

export default Page
