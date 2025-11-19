'use client'

import FlightSearchContextProvider from '@/context/FlightSearchContext'
import FlightFilterSidebar from './FlightFilterSidebar'
import FlightSearchResults from './FlightSearchResults'
import FlightSearchLoading from './FlightSearchLoading'
import NoResultsState from './NoResultsState'
import ErrorState from './ErrorState'
import { AirlineType, AirportType } from '@/lib/travelopro/flight-module/types'

// Component that handles the actual data fetching and rendering
export function FlightSearchContent(props: {
  flights: any[]
  airlines: AirlineType[]
  airports: AirportType[]
  sessionId: string
  searchParams: any
  onRefresh?: () => Promise<void> // Optional refresh function
}) {
  if (!props?.flights?.length) {
    return <NoResultsState />
  }

  return (
    <FlightSearchContextProvider
      airports={props?.airports || []}
      airlines={props?.airlines || []}
      initialFlights={props?.flights || []}
      sessionId={props?.sessionId || ''}
      searchParams={props?.searchParams}
      onRefresh={props?.onRefresh}
    >
      <section className="flex w-full items-start">
        <FlightFilterSidebar
          journeyType={props?.searchParams?.journeyType || ''}
          originDestinationInfo={JSON.parse(
            props?.searchParams?.OriginDestinationInfo || '[]'
          )}
        />

        <FlightSearchResults />
      </section>
    </FlightSearchContextProvider>
  )
}
