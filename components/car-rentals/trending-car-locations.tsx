'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  ArrowRight,
  MapPin,
  Star,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Car,
} from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'

const imgUrl = '/images/popular-locations'
const trendingLocations = [
  {
    name: 'Dubai',
    country: 'UAE',
    cars: '1.5K',
    avgPrice: '$45',
    rating: 4.8,
    image: `${imgUrl}/DXB.jpg`,
    trending: '+52%',
    description: 'Luxury and economy cars available',
  },
  {
    name: 'Miami',
    country: 'USA',
    cars: '2.1K',
    avgPrice: '$55',
    rating: 4.7,
    image: `${imgUrl}/newyork.png`,
    trending: '+48%',
    description: 'Convertibles and SUVs',
  },
  {
    name: 'Paris',
    country: 'France',
    cars: '1.8K',
    avgPrice: '$38',
    rating: 4.6,
    image: `${imgUrl}/CDG.jpg`,
    trending: '+42%',
    description: 'Compact cars for city driving',
  },
  {
    name: 'Barcelona',
    country: 'Spain',
    cars: '1.6K',
    avgPrice: '$35',
    rating: 4.7,
    image: `${imgUrl}/barcelona.jpg`,
    trending: '+39%',
    description: 'Beach & city rentals',
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    cars: '1.4K',
    avgPrice: '$42',
    rating: 4.9,
    image: `${imgUrl}/tokyo.jpg`,
    trending: '+45%',
    description: 'Modern and reliable vehicles',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    cars: '987',
    avgPrice: '$28',
    rating: 4.5,
    image: `${imgUrl}/bali.jpg`,
    trending: '+50%',
    description: 'Scooters and SUVs',
  },
  {
    name: 'Los Angeles',
    country: 'USA',
    cars: '2.5K',
    avgPrice: '$62',
    rating: 4.8,
    image: `${imgUrl}/newyork.png`,
    trending: '+44%',
    description: 'Sports cars and luxury rentals',
  },
  {
    name: 'London',
    country: 'UK',
    cars: '2.2K',
    avgPrice: '$48',
    rating: 4.6,
    image: `${imgUrl}/CDG.jpg`,
    trending: '+41%',
    description: 'Compact to executive cars',
  },
]

export function TrendingCarLocations() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [cardsPerView, setCardsPerView] = useState(2)
  const sliderRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const handleExploreClick = (location: { name: string; country: string }) => {
    console.log(`Explore ${location.name}`)
    // Navigate to car rentals search with location pre-filled
    router.push(`/car-rentals?location=${location.name}`)
  }

  const getCardsPerView = () => {
    if (typeof window === 'undefined') return 2
    if (window.innerWidth < 768) return 2
    return 4
  }

  const maxIndex = Math.max(0, trendingLocations.length - cardsPerView)

  useEffect(() => {
    const handleResize = () => {
      const newCardsPerView = getCardsPerView()
      setCardsPerView(newCardsPerView)
      setCurrentIndex((prev) =>
        Math.min(prev, Math.max(0, trendingLocations.length - newCardsPerView))
      )
    }

    window.addEventListener('resize', handleResize)
    handleResize()
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const nextSlide = () => {
    if (isAnimating || currentIndex >= maxIndex) return
    setIsAnimating(true)
    setCurrentIndex((prev) => Math.min(prev + cardsPerView, maxIndex))
    setTimeout(() => setIsAnimating(false), 500)
  }

  const prevSlide = () => {
    if (isAnimating || currentIndex <= 0) return
    setIsAnimating(true)
    setCurrentIndex((prev) => Math.max(prev - cardsPerView, 0))
    setTimeout(() => setIsAnimating(false), 500)
  }

  const getTransformValue = () => {
    if (!sliderRef.current || !containerRef.current) return 'translateX(0px)'
    const container = containerRef.current
    const containerWidth = container.clientWidth
    const gap = 16
    const cardWidth = (containerWidth - gap * (cardsPerView - 1)) / cardsPerView
    const translateX = -(currentIndex * (cardWidth + gap))
    return `translateX(${translateX}px)`
  }

  const totalSlides = Math.max(1, Math.ceil(trendingLocations.length / cardsPerView))

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 mb-6">
          <TrendingUp className="h-6 w-6 text-primary" />
          <h2 className="text-3xl md:text-5xl font-bold text-center text-balance">
            Trending Car Rental Locations
          </h2>
        </div>
        <p className="text-lg md:text-xl text-gray-600 text-center mb-8 md:mb-12 max-w-3xl mx-auto text-balance px-4">
          Discover the hottest destinations for car rentals travelers are booking right now
        </p>

        <div className="relative" ref={containerRef}>
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0 || isAnimating}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white/90 hover:bg-white border border-gray-200 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex >= maxIndex || isAnimating}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white/90 hover:bg-white border border-gray-200 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </button>

          <div className="md:hidden flex justify-center gap-4 mb-6">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0 || isAnimating}
              className="flex items-center justify-center w-10 h-10 bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5 text-gray-700" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex || isAnimating}
              className="flex items-center justify-center w-10 h-10 bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all disabled:opacity-50"
            >
              <ChevronRight className="h-5 w-5 text-gray-700" />
            </button>
          </div>

          <div className="pr-8 overflow-hidden">
            <div
              ref={sliderRef}
              className="flex gap-4 md:gap-6 transition-transform duration-500 ease-out"
              style={{ transform: getTransformValue() }}
            >
              {trendingLocations.map((location, index) => (
                <Card
                  key={index}
                  className="group overflow-hidden hover:shadow-lg md:hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-200 flex-shrink-0"
                  style={{
                    width: `calc(${100 / cardsPerView}% - ${(16 * (cardsPerView - 1)) / cardsPerView}px)`,
                  }}
                >
                  <div className="relative h-48 md:h-64 overflow-hidden">
                    <Image
                      src={location.image || '/placeholder.svg'}
                      alt={`Rent cars in ${location.name} | Global Bush Travel`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      width={500}
                      height={500}
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-purple-400 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {location.trending}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-lg md:text-2xl font-bold text-white mb-1 leading-tight">
                        {location.name}
                      </h3>
                      <div className="flex items-center gap-1 text-white/90 text-xs md:text-sm">
                        <MapPin className="h-3 w-3 md:h-4 md:w-4" />
                        {location.country}
                      </div>
                    </div>
                  </div>
                  <div className="p-3 md:p-5">
                    <p className="text-gray-600 text-xs md:text-sm mb-3 md:mb-4 line-clamp-2 leading-relaxed">
                      {location.description}
                    </p>
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                      <div className="relative w-fit">
                        <div className="text-lg md:text-2xl font-bold text-primary">
                          {location.avgPrice}
                        </div>
                        {/* <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-sm pointer-events-none" /> */}
                        <div className="text-xs text-gray-500">per day</div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-500 font-semibold text-sm md:text-base">
                          <Star className="h-3 w-3 md:h-4 md:w-4 fill-current" />
                          {location.rating}
                        </div>
                        <div className="text-xs text-gray-500">
                          {location.cars} cars
                        </div>
                      </div>
                  </div>
                    <Button
                      onClick={() => handleExploreClick(location)}
                      className="w-full text-sm md:text-base py-2 md:py-3 group-hover:bg-primary group-hover:text-white transition-colors"
                    >
                      Explore
                      <ArrowRight className="ml-1 md:ml-2 h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {totalSlides > 1 && (
          <div className="flex justify-center items-center gap-2 mt-6 md:mt-8">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true)
                    setCurrentIndex(index * cardsPerView)
                    setTimeout(() => setIsAnimating(false), 500)
                  }
                }}
                className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / cardsPerView) === index
                    ? 'bg-primary w-6 md:w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        )}

        <div className="text-center mt-6 md:mt-8">
          <Button
            size="lg"
            variant="outline"
            className="text-base md:text-lg bg-transparent"
          >
            View All Locations
            <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

