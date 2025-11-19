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
  Loader2,
} from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'

const imgUrl = '/images/popular-locations'
const trendingCities = [
  {
    name: 'Dubai',
    country: 'United Arab Emirates',
    hotels: '2.8K',
    avgPrice: '$189',
    rating: 4.7,
    image: `${imgUrl}/DXB.jpg`,
    trending: '+45%',
    description: 'Luxury hotels with stunning architecture',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    hotels: '3.5K',
    avgPrice: '$95',
    rating: 4.8,
    image: `${imgUrl}/bali.jpg`,
    trending: '+38%',
    description: 'Tropical beachfront resorts',
  },
  {
    name: 'Paris',
    country: 'France',
    hotels: '4.1K',
    avgPrice: '$215',
    rating: 4.6,
    image: `${imgUrl}/CDG.jpg`,
    trending: '+32%',
    description: 'Romantic boutique hotels',
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    hotels: '3.8K',
    avgPrice: '$178',
    rating: 4.9,
    image: `${imgUrl}/tokyo.jpg`,
    trending: '+41%',
    description: 'Modern Japanese hospitality',
  },
  {
    name: 'New York',
    country: 'USA',
    hotels: '5.2K',
    avgPrice: '$245',
    rating: 4.5,
    image: `${imgUrl}/newyork.png`,
    trending: '+29%',
    description: 'Iconic city hotels',
  },
  {
    name: 'Santorini',
    country: 'Greece',
    hotels: '1.8K',
    avgPrice: '$285',
    rating: 4.9,
    image: `${imgUrl}/santorini.jpg`,
    trending: '+52%',
    description: 'Cliffside sea views',
  },
  {
    name: 'Addu Atoll',
    country: 'Maldives',
    hotels: '987',
    avgPrice: '$425',
    rating: 4.9,
    image: `${imgUrl}/maldives.jpg`,
    trending: '+48%',
    description: 'Overwater villas',
  },
  {
    name: 'Barcelona',
    country: 'Spain',
    hotels: '3.6K',
    avgPrice: '$165',
    rating: 4.7,
    image: `${imgUrl}/barcelona.jpg`,
    trending: '+35%',
    description: 'Beach & city hotels',
  },
]

export function TrendingCities() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [cardsPerView, setCardsPerView] = useState(2)
  const sliderRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isClicked, setIsClicked] = useState(false);
  const [selectedCity,setSelectedCity] = useState({});
const router = useRouter();
  const handleExploreClick = (city: { name: string; country: string }) => {
    setIsClicked(true);
    setSelectedCity(city);
    console.log(`Explore ${city}`)
    router.push(`/hotels/${city.name}?country=${city.country}`)

  }

  // Calculate how many cards to show based on screen size
  const getCardsPerView = () => {
    if (typeof window === 'undefined') return 2
    if (window.innerWidth < 768) return 2 // 2 cards on mobile
    return 4 // 4 cards on tablet and desktop
  }

  const maxIndex = Math.max(0, trendingCities.length - cardsPerView)

  useEffect(() => {
    const handleResize = () => {
      const newCardsPerView = getCardsPerView()
      setCardsPerView(newCardsPerView)
      // Reset to first slide if current index would be out of bounds
      setCurrentIndex((prev) =>
        Math.min(prev, Math.max(0, trendingCities.length - newCardsPerView))
      )
    }

    window.addEventListener('resize', handleResize)
    handleResize() // Initialize on mount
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
    const gap = 16 // Reduced gap for mobile

    // Calculate card width based on container width and cards per view
    const cardWidth = (containerWidth - gap * (cardsPerView - 1)) / cardsPerView
    const translateX = -(currentIndex * (cardWidth + gap))

    return `translateX(${translateX}px)`
  }

  // Calculate visible cards for dot indicators
  const totalSlides = Math.max(
    1,
    Math.ceil(trendingCities.length / cardsPerView)
  )

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 mb-6">
          <TrendingUp className="h-6 w-6 text-primary" />
          <h2 className="text-3xl md:text-5xl font-bold text-center text-balance">
            Trending Hotels WorldWide
          </h2>
        </div>
        <p className="text-lg md:text-xl text-gray-600 text-center mb-8 md:mb-12 max-w-3xl mx-auto text-balance px-4">
          Discover the hottest destinations travelers are booking right now
        </p>

        <div className="relative" ref={containerRef}>
          {/* Navigation Buttons - Hidden on mobile, shown on tablet+ */}
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0 || isAnimating}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white/90 hover:bg-white border border-gray-200 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white/90"
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex >= maxIndex || isAnimating}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white/90 hover:bg-white border border-gray-200 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white/90"
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </button>

          {/* Mobile Navigation - Simple arrows */}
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

          {/* Slider Container */}
          <div className="md:pr-8 overflow-hidden">
            <div
              ref={sliderRef}
              className="flex gap-4 md:gap-6 transition-transform duration-500 ease-out"
              style={{ transform: getTransformValue() }}
            >
              {trendingCities.map((city, index) => (
                <Card
                  key={index}
                  className="group  overflow-hidden hover:shadow-lg md:hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-200 flex-shrink-0"
                  style={{
                    width: `calc(${100 / cardsPerView}% - ${(16 * (cardsPerView - 1)) / cardsPerView}px)`,
                  }}
                >
                  <div className="relative h-48 md:h-64 overflow-hidden">
                    <Image
                      src={city.image || '/placeholder.svg'}
                      alt={`cheap and affordable hotels in ${city.name} | Global Bush Travel`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      width={500}
                      height={500}
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-purple-400 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {city.trending}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-lg md:text-2xl font-bold text-white mb-1 leading-tight">
                        {city.name}
                      </h3>
                      <div className="flex items-center gap-1 text-white/90 text-xs md:text-sm">
                        <MapPin className="h-3 w-3 md:h-4 md:w-4" />
                        {city.country}
                      </div>
                    </div>
                  </div>
                  <div className="p-3 md:p-5">
                    <p className="text-gray-600 text-xs md:text-sm mb-3 md:mb-4 line-clamp-2 leading-relaxed">
                      {city.description}
                    </p>
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                      <div className="relative w-fit">
                        {/* Price Text */}
                        <div className="text-lg md:text-2xl font-bold text-primary blur-sm select-none">
                          {city.avgPrice}
                        </div>

                        {/* Overlay (optional for extra blur effect) */}
                        <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-sm pointer-events-none" />

                        {/* Label */}
                        <div className="text-xs text-gray-500">per night</div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-500 font-semibold text-sm md:text-base">
                          <Star className="h-3 w-3 md:h-4 md:w-4 fill-current" />
                          {city.rating}
                        </div>
                        <div className="text-xs text-gray-500">
                          {city.hotels} hotels
                        </div>
                      </div>
                    </div>
                    <Button onClick={() => handleExploreClick(city)} className="w-full text-sm md:text-base py-2 md:py-3 group-hover:bg-primary group-hover:text-white transition-colors">
                      Explore
                      {isClicked && selectedCity === city?(
                        <Loader2 className="animate spin"/>
                      ):(
                        <ArrowRight className="ml-1 md:ml-2 h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                      ) }
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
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
            onClick={()=> router.push("/hotels")}
          >
            View All Hotels
            <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
