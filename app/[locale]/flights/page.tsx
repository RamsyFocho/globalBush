import ClientFlightSearchPage from '@/components/flight-search/ClientFlightSearchPage'
import FlightSearchForm from '@/components/flight-search-form/FlightSearchForm'

interface SearchParams {
  journeyType?: 'Return' | 'OneWay' | 'Circle'
  OriginDestinationInfo?: string
  class?: string
  airlineCode?: string
  adults?: string
  childs?: string
  infants?: string
}

interface Props {
  searchParams: Promise<SearchParams>
}

// Main page component with client-side data fetching
export default async function Page({ searchParams }: Props) {
  const resolvedParams = await searchParams

  return (
    <div className="bg-slate-50">
      <div className="py-8 px-5 container mx-auto">
        <FlightSearchForm />

        {/* Only show results if we have valid search parameters */}
        {resolvedParams.OriginDestinationInfo && (
          <div className="min-h-screen mx-auto mt-8">
            <ClientFlightSearchPage searchParams={resolvedParams} />
          </div>
        )}
      </div>
    </div>
  )
}
