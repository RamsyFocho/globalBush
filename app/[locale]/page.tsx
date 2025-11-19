import { HeroSection } from '@/components/hero-section'
import { FeaturedDestinations } from '@/components/featured-destinations'
import TravelExplorer from '@/components/destinationsFeature/TravelExplorer'
import {
  StructuredData,
  organizationSchema,
} from '@/components/structured-data'
import WhatsAppChat from '@/components/WhatsAppChat'
import { Suspense } from 'react'
import FeaturedFlights from '@/components/flight-search/FeaturedFlights'
import FeaturedFlightsSkeleton from '@/components/flight-search/FeaturedFlightSkeleton'
import GlobalBushPromo from '@/components/GlobalBushPromo'
import FAQ from '@/components/FAQ'
import {TrendingCities} from '@/components/Hotel/trending-hotels-cities'
import TrendingActivities from '@/components/activity/TrendingActivities'
import EmbassyReservation from '@/components/home/EmbassyReservation'

const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Global Bush Travel',
  url: 'https://globalbushtravel.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://globalbushtravel.com/search?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
}

export default function HomePage() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={homePageSchema} />

      <div className="flex flex-col">
        <HeroSection />
        {/* <FeaturedDestinations /> */}
        <EmbassyReservation/>
        <Suspense fallback={<FeaturedFlightsSkeleton />}>
          <FeaturedFlights />          
        </Suspense>
        <TrendingCities />
        <TrendingActivities/>
        <TravelExplorer />
        <FAQ />
        <GlobalBushPromo />
        <WhatsAppChat />
      </div>
    </>
  )
}
