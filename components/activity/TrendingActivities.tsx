// components/TrendingActivities.tsx
'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useSightseeingStore } from '@/stores/sightseeingStore'
import { useCurrency } from '@/context/CurrencyContext'
import {useRouter} from "next/navigation"
import {
  Search,
  Loader2,
} from 'lucide-react'
interface SightseeingActivity {
  id: number
  city: string
  code: string
  country: string
  countryCode: string
  description: string
  rating: number
  image: string
  alt: string
}

const imgUrl = '/images/sightseeing'

const sightseeingData: SightseeingActivity[] = [
  {
    id: 1,
    city: 'Paris',
    code: 'PAR',
    countryCode: 'FR',
    country: 'France',
    description:
      'Experience the magic of the City of Light with iconic landmarks like the Eiffel Tower and Louvre Museum.',
    rating: 4.8,
    image: `${imgUrl}/4-Tour eiffel 1.jpg`,
    alt: 'Eiffel Tower and Paris cityscape at sunset | GlobalBush Travel',
  },
  {
    id: 2,
    city: 'London',
    code: 'LON',
    countryCode: 'UK',
    country: 'United Kingdom',
    description:
      'Discover royal palaces, historic landmarks, and modern attractions in this vibrant capital city.',
    rating: 4.7,
    image: `${imgUrl}/london.jpg`,
    alt: 'Big Ben and London Eye overlooking the Thames River | GlobalBush Travel',
  },
  {
    id: 3,
    city: 'Kyoto',
    code: 'KIX',
    countryCode: 'JP',
    country: 'Japan',
    description:
      'Immerse yourself in traditional Japanese culture with ancient temples and beautiful gardens.',
    rating: 4.9,
    image: `${imgUrl}/NijoCastle-kyoto-japan.jpg`,
    alt: 'Fushimi Inari Shrine with iconic red torii gates | GlobalBush Travel',
  },
  {
    id: 4,
    city: 'Berlin',
    code: 'BER',
    countryCode: 'DE',
    country: 'Germany',
    description:
      "Explore Berlin's rich history, vibrant art scene, and impressive modern architecture.",
    rating: 4.6,
    image: `${imgUrl}/benin-germany.jpg`,
    alt: 'Brandenburg Gate and Berlin city landscape | GlobalBush Travel',
  },
  {
    id: 5,
    city: 'Dubai',
    code: 'DXB',
    countryCode: 'AE',
    country: 'United Arab Emirates',
    description:
      'Marvel at futuristic architecture and luxurious attractions in this desert metropolis.',
    rating: 4.7,
    image: `${imgUrl}/dubai.jpg`,
    alt: 'Burj Khalifa and modern Dubai skyline | GlobalBush Travel',
  },
  {
    id: 6,
    city: 'Madrid',
    code: 'MAD',
    countryCode: 'ES',
    country: 'Spain',
    description:
      'Enjoy Spanish culture, art museums, and vibrant plazas in the heart of the Iberian Peninsula.',
    rating: 4.5,
    image: `${imgUrl}/madrid.png`,
    alt: 'Royal Palace and Plaza Mayor in Madrid | GlobalBush Travel',
  },
  {
    id: 7,
    city: 'Rome',
    code: 'ROE',
    countryCode: 'IT',
    country: 'Italy',
    description:
      'Step back in time with ancient ruins, Renaissance art, and incredible Italian cuisine.',
    rating: 4.8,
    image: `${imgUrl}/rome.jpg`,
    alt: 'Colosseum and ancient Roman ruins | GlobalBush Travel',
  },
  {
    id: 8,
    city: 'Panama City',
    code: 'PTY',
    countryCode: 'PA',
    country: 'Panama',
    description:
      'Experience the Panama Canal, tropical rainforests, and modern Latin American culture.',
    rating: 4.4,
    image: `${imgUrl}/panama.png`,
    alt: 'Panama Canal and modern city skyline | GlobalBush Travel',
  },
]

export default function TrendingActivities() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const { currency } = useCurrency()
  const [isLoadingSearch, setIsLoadingSearch] = useState(false)
  const [selectedCity, setSelectedCity] = useState('')
  const router = useRouter();
  // Calculate visible cards based on screen size
  const getVisibleCards = () => {
    if (typeof window === 'undefined') return 3

    const width = window.innerWidth
    if (width < 640) return 1
    if (width < 1024) return 2
    return 3
  }

  const [visibleCards, setVisibleCards] = useState(3)

  useEffect(() => {
    setVisibleCards(getVisibleCards())

    const handleResize = () => {
      setVisibleCards(getVisibleCards())
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === sightseeingData.length - visibleCards ? 0 : prevIndex + 1
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, visibleCards])

  const nextSlide = () => {
    setCurrentIndex(
      currentIndex === sightseeingData.length - visibleCards
        ? 0
        : currentIndex + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex(
      currentIndex === 0
        ? sightseeingData.length - visibleCards
        : currentIndex - 1
    )
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const { setSearchFilters, searchFilters } = useSightseeingStore()

  function handleExplore(activity: SightseeingActivity) {
    setIsLoadingSearch(true)
    setSelectedCity(activity.city);
    // console.log('Searching with:', {
    //   city: activity.city,
    //   from_date: fromDate.toISOString().split('T')[0],
    //   to_date: toDate.toISOString().split('T')[0],
    //   paxes,
    // })
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)

    const filter = {
      cities: {
        code: activity?.code || '',
        name: activity?.city || '',
        country: activity?.country || '',
        countryCode: activity?.countryCode || '',
      },
      paxes: {
        adults: 1,
        children: 0,
        child_ages: [],
      },
      from_date: today.toISOString().split('T')[0],
      to_date: tomorrow.toISOString().split('T')[0],
      currency: currency,
    }
    setSearchFilters(filter)

    console.log('Search filter =>', searchFilters)
    router.push("/packages/activity/#show")
  }

  return (
    <section
      className="bg-gradient-to-b from-gray-50 to-white py-16 px-4"
      aria-labelledby="sightseeing-activities-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* SEO-friendly heading */}
        <header className="text-center mb-12">
          <h1
            id="sightseeing-activities-heading"
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Beautiful Sightseeing Activities Around the World
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover incredible destinations and unforgettable experiences in
            the world&apos;s most beautiful cities
          </p>
        </header>

        {/* Slider Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Previous activities"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Next activities"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
              }}
            >
              {sightseeingData.map((activity) => (
                <article
                  key={activity.id}
                  className="flex-none px-3"
                  style={{ width: `${100 / visibleCards}%` }}
                  itemScope
                  itemType="https://schema.org/TouristAttraction"
                >
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-[16rem] bg-gray-200">
                      <Image
                        src={activity.image}
                        alt={activity.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                        itemProp="image"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                        <svg
                          className="w-4 h-4 text-yellow-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span
                          className="text-sm font-semibold text-gray-800"
                          itemProp="aggregateRating"
                          itemScope
                          itemType="https://schema.org/AggregateRating"
                        >
                          <span itemProp="ratingValue">{activity.rating}</span>
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="mb-3">
                        <h2
                          className="text-xl font-bold text-gray-900 mb-1"
                          itemProp="name"
                        >
                          {activity.city}
                        </h2>
                        <p
                          className="text-gray-600 text-sm"
                          itemProp="address"
                          itemScope
                          itemType="https://schema.org/PostalAddress"
                        >
                          <span itemProp="addressLocality">
                            {activity.city}
                          </span>
                          ,{' '}
                          <span itemProp="addressCountry">
                            {activity.country}
                          </span>
                        </p>
                      </div>

                      <p
                        className="text-gray-700 mb-4 flex-1"
                        itemProp="description"
                      >
                        {activity.description}
                      </p>

                      <div className="mt-auto">
                        <button
                          onClick={()=>handleExplore(activity)}
                          disabled={
                            isLoadingSearch && selectedCity == activity.city
                          }
                          className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 px-8 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-200 text-base shadow-lg hover:shadow-xl disabled:hover:shadow-lg"
                        >
                          {isLoadingSearch && selectedCity == activity.city ? (
                            <Loader2 className="w-5 h-5 animate-pulse" />
                          ) : (
                            <Search className="w-5 h-5" />
                          )}
                          EXPLORE ACTIVITIES
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({
              length: sightseeingData.length - visibleCards + 1,
            }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-purple-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              name: 'Beautiful Sightseeing Activities',
              description:
                'Collection of amazing sightseeing activities in beautiful cities around the world',
              numberOfItems: sightseeingData.length,
              itemListElement: sightseeingData.map((activity, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                  '@type': 'TouristAttraction',
                  name: activity.city,
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: activity.city,
                    addressCountry: activity.country,
                  },
                  description: activity.description,
                  aggregateRating: {
                    '@type': 'AggregateRating',
                    ratingValue: activity.rating,
                    ratingCount: 1,
                  },
                },
              })),
            }),
          }}
        />
      </div>
    </section>
  )
}
