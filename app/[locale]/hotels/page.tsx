
import { DestinationSpotlight } from "@/components/Hotel/destination-spotlight"
import { FeaturedHotels } from "@/components/Hotel/featured-hotels"
import { GuestReviews } from "@/components/Hotel/guest-reviews"
import { HotelCategories } from "@/components/Hotel/hotel-categories"
import { HotelDeals } from "@/components/Hotel/hotel-deals"
import { HotelsHeroSection } from "@/components/Hotel/hotels-hero-section"
import { LuxuryCollection } from "@/components/Hotel/luxury-collection"
import { PopularAmenities } from "@/components/Hotel/popular-amenities"
import { SpecialOffers } from "@/components/Hotel/special-offers"
import { TravelInspiration } from "@/components/Hotel/travel-inspiration"
import { TrendingCities } from "@/components/Hotel/trending-hotels-cities"
import { WhyBookWithUs } from "@/components/Hotel/why-book-with-us"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Find & Book Hotels Worldwide | Best Hotel Deals & Luxury Accommodations - Insure | Global Bush Travel",
  description:
    "Discover and book the best hotels worldwide. From luxury resorts to budget-friendly stays, find perfect accommodations in top destinations. Compare prices, read reviews, and get exclusive deals on hotels in New York, London, Paris, Dubai, Tokyo, Bali, and more.",
  keywords:
    "hotels, book hotels, hotel booking, luxury hotels, budget hotels, boutique hotels, resort booking, hotel deals, cheap hotels, best hotels, hotel reservations, accommodation booking, hotels near me, 5 star hotels, 4 star hotels, beach resorts, city hotels, airport hotels, business hotels, family hotels, romantic hotels, pet friendly hotels, hotels with pool, spa hotels, all inclusive resorts, vacation rentals, hotel discounts, last minute hotels, weekend getaways, hotel packages, hotels New York, hotels London, hotels Paris, hotels Dubai, hotels Tokyo, hotels Bali, hotels Singapore, hotels Barcelona, hotels Rome, hotels Amsterdam, hotels Sydney, hotels Miami, hotels Los Angeles, hotels Las Vegas, hotels Orlando, hotels Maldives, hotels Santorini, hotels Cancun, hotels Phuket, hotels Istanbul, best hotel prices, hotel comparison, luxury accommodation, boutique accommodation, extended stay hotels, serviced apartments, hotel amenities, hotel reviews, top rated hotels, trending destinations, popular hotels, featured hotels, exclusive hotel deals",
  openGraph: {
    title: "Find & Book Hotels Worldwide | Best Deals - Insure",
    description: "Discover amazing hotels and resorts worldwide. Get exclusive deals and book your perfect stay today.",
    type: "website",
    images: [
      {
        url: "https://globalbushtravel.com/hotels.jpg",
        width: 1200,
        height: 630,
        alt: "Hotels",
      },
    ],
  },
  alternates: {
    canonical: "https://globalbushtravel.com/hotels",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function HotelsPage() {
  return (
    <main className="min-h-screen">
  
      <HotelsHeroSection />
      <TrendingCities />
      {/* <FeaturedHotels /> */}
      {/* <SpecialOffers /> */}
      {/* <HotelCategories /> */}
      {/* <LuxuryCollection /> */}
      <DestinationSpotlight />
      <PopularAmenities />
      {/* <HotelDeals /> */}
      {/* <TravelInspiration /> */}
      <GuestReviews />
      <WhyBookWithUs />
    </main>
  )
}
