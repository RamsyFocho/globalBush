'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { MapPin, Calendar, Users, ArrowRight, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
const imgUrl = '/images/popular-locations'
const destinations = [
  {
    city: 'Addu Atoll',
    country: 'Maldives',
    description:
      'Paradise islands with overwater bungalows, crystal-clear waters, and world-class diving. Perfect for honeymoons and luxury escapes.',
    image: `${imgUrl}/addu-atoll.jpg`,
    bestTime: 'Nov - Apr',
    avgStay: '5-7 nights',
    topFor: 'Honeymoons & Diving',
    hotels: 987,
  },
  {
    city: 'Kyoto',
    country: 'Japan',
    description:
      'Ancient temples, traditional ryokans, and stunning gardens. Experience authentic Japanese culture and hospitality.',
    image: `${imgUrl}/tokyo.jpg`,
    bestTime: 'Mar - May, Oct - Nov',
    avgStay: '3-4 nights',
    topFor: 'Culture & History',
    hotels: 2156,
  },
  {
    city: 'Swiss Alps',
    country: 'Switzerland',
    description:
      'Majestic mountain resorts with skiing, hiking, and breathtaking alpine views. Luxury chalets and world-class hospitality.',
    image: `${imgUrl}/swiss-alps.jpg`,
    bestTime: 'Dec - Mar, Jun - Sep',
    avgStay: '4-6 nights',
    topFor: 'Skiing & Nature',
    hotels: 1543,
  },
]

export function DestinationSpotlight() {
  const router = useRouter()
  const [isClicked, setIsClicked] = useState(false)
  const [selectedCity, setSelectedCity] = useState({})
  const handleExploreClick = (city: { name: string; country: string }) => {
    setIsClicked(true)
    setSelectedCity(city)
    console.log(`Explore ${city}`)
    router.push(`/hotels/${city.name}?country=${city.country}`)
  }
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Destination Spotlight
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Explore our handpicked destinations offering unforgettable
            experiences
          </p>
        </div>

        <div className="space-y-8">
          {destinations.map((destination, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div
                  className={`relative h-96 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <Image
                    src={destination.image || '/placeholder.svg'}
                    alt={destination.city + ' | global bush travel'}
                    className="w-full h-full object-cover"
                    width={900}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-primary mb-4">
                    <MapPin className="h-5 w-5" />
                    <span className="font-semibold">{destination.country}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {destination.city}
                  </h3>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {destination.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div>
                      <div className="flex items-center gap-2 text-gray-500 mb-2">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">Best Time</span>
                      </div>
                      <div className="font-semibold">
                        {destination.bestTime}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-500 mb-2">
                        <Users className="h-4 w-4" />
                        <span className="text-sm">Avg Stay</span>
                      </div>
                      <div className="font-semibold">{destination.avgStay}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-2 text-sm">Top For</div>
                      <div className="font-semibold">{destination.topFor}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Button
                      size="lg"
                      className="flex-1 sm:flex-none"
                      onClick={() =>
                        handleExploreClick({
                          name: destination.city,
                          country: destination.country,
                        })
                      }
                    >
                      Explore {destination.hotels} Hotels
                      {isClicked && selectedCity === destination ? (
                        <Loader2 className="animate spin" />
                      ) : (
                        <ArrowRight className="ml-1 md:ml-2 h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                      )}
                    </Button>
                    <span className="text-sm text-gray-500">
                      {destination.hotels} properties
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
