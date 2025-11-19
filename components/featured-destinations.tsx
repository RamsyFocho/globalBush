'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import img1 from '@/assets/img1.jpg'
import img2 from '@/assets/img2.jpg'
import img3 from '@/assets/img3.jpg'
import img4 from '@/assets/img4.jpg'
import img5 from '@/assets/img5.jpg'
import img6 from '@/assets/img6.jpg'
import img7 from '@/assets/img7.jpg'
import img8 from '@/assets/img8.jpg'
import img9 from '@/assets/img9.jpg'

interface FlightDeal {
  id: number
  country: string
  city: string
  price: string
  image: any
  rating?: number
  popular?: boolean
  discount?: string
}

const flightDeals: FlightDeal[] = [
  {
    id: 1,
    country: 'Turkey',
    city: 'Istanbul',
    price: 'CFA870,943',
    image: img1,
    rating: 4.8,
    popular: true,
    discount: '15% OFF',
  },
  {
    id: 2,
    country: 'Cyprus',
    city: 'Ercan',
    price: 'CFA1,346,610',
    image: img2,
    rating: 4.5,
    popular: false,
  },
  {
    id: 3,
    country: 'Saudi Arabia',
    city: 'Jeddah',
    price: 'CFA1,014,180',
    image: img3,
    rating: 4.6,
    popular: true,
    discount: '10% OFF',
  },
  {
    id: 4,
    country: 'United Arab Emirates',
    city: 'Dubai',
    price: 'CFA872,744',
    image: img4,
    rating: 4.9,
    popular: true,
    discount: '20% OFF',
  },
  {
    id: 5,
    country: 'France',
    city: 'Paris',
    price: 'CFA1,250,000',
    image: img5,
    rating: 4.7,
    popular: false,
  },
  {
    id: 6,
    country: 'USA',
    city: 'New York',
    price: 'CFA1,850,000',
    image: img6,
    rating: 4.8,
    popular: true,
    discount: '12% OFF',
  },
  {
    id: 7,
    country: 'Maldives',
    city: 'Malé',
    price: 'CFA2,150,000',
    image: img7,
    rating: 4.9,
    popular: true,
    discount: '18% OFF',
  },
  {
    id: 8,
    country: 'South Africa',
    city: 'Cape Town',
    price: 'CFA1,450,000',
    image: img8,
    rating: 4.6,
    popular: false,
  },
  {
    id: 9,
    country: 'China',
    city: 'Beijing',
    price: 'CFA1,750,000',
    image: img9,
    rating: 4.7,
    popular: true,
    discount: '8% OFF',
  },
]

export function FeaturedDestinations() {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0])
  const [itemsPerPage, setItemsPerPage] = useState(4)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768
      setIsMobile(mobile)
      if (mobile) {
        setItemsPerPage(1)
      } else if (window.innerWidth < 1280) {
        setItemsPerPage(2)
      } else if (window.innerWidth < 1536) {
        setItemsPerPage(3)
      } else {
        setItemsPerPage(4)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const paginate = (newDirection: number) => {
    const newPage = page + newDirection
    if (
      newPage >= 0 &&
      newPage <= Math.ceil(flightDeals.length / itemsPerPage) - 1
    ) {
      setPage([newPage, newDirection])
    }
  }

  const variants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.1,
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.3 },
    }),
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-10 lg:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 lg:mb-4"
          >
            Discover World&apos;s Most Amazing Destinations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Explore our curated collection of top travel destinations with
            exclusive flight deals and special offers
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className="relative mb-12 lg:mb-16">
          {/* Navigation Buttons */}
          <button
            onClick={() => paginate(-1)}
            disabled={page === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-3 shadow-xl hover:bg-purple-50 transition-all duration-300 transform hover:scale-110 ${
              page === 0 ? 'opacity-30 cursor-not-allowed' : 'opacity-100'
            } hidden sm:flex items-center justify-center w-12 h-12`}
            aria-label="Previous destinations"
          >
            <ChevronLeft className="h-6 w-6 text-purple-700" />
          </button>

          <button
            onClick={() => paginate(1)}
            disabled={
              page >= Math.floor((flightDeals.length - 1) / itemsPerPage)
            }
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-3 shadow-xl hover:bg-purple-50 transition-all duration-300 transform hover:scale-110 ${
              page >= Math.floor((flightDeals.length - 1) / itemsPerPage)
                ? 'opacity-30 cursor-not-allowed'
                : 'opacity-100'
            } hidden sm:flex items-center justify-center w-12 h-12`}
            aria-label="Next destinations"
          >
            <ChevronRight className="h-6 w-6 text-purple-700" />
          </button>

          {/* Carousel Content */}
          <div className="relative overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
              >
                {flightDeals
                  .slice(
                    page * itemsPerPage,
                    page * itemsPerPage + itemsPerPage
                  )
                  .map((deal) => (
                    <motion.div
                      key={deal.id}
                      variants={cardVariants}
                      whileHover={{
                        scale: isMobile ? 1 : 1.05,
                        y: -5,
                        transition: { duration: 0.2 },
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 10,
                      }}
                      className="relative group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                    >
                      {/* Image Container */}
                      <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                        <Image
                          src={deal.image}
                          alt={`${deal.city}, ${deal.country} - Travel destination`}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          priority={deal.id <= 4}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, (max-width: 1536px) 33vw, 25vw"
                        />

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Badges */}
                        {deal.popular && (
                          <div className="absolute top-11 left-3 bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            Popular
                          </div>
                        )}

                        {deal.discount && (
                          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            {deal.discount}
                          </div>
                        )}

                        {/* Rating */}
                        {deal.rating && (
                          <div className="absolute top-3 left-3 bg-black/70 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {deal.rating}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-4 sm:p-5 lg:p-6">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {deal.country}
                            </p>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                              {deal.city}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="text-lg font-bold text-purple-700">
                            From {deal.price}
                          </p>
                          <Button
                            asChild
                            className="bg-purple-600 hover:bg-purple-700 text-white text-sm h-9 px-4 rounded-lg transition-colors duration-200"
                          >
                            <Link
                              href={`/flights?destination=${encodeURIComponent(deal.city)}`}
                              className="whitespace-nowrap"
                            >
                              Book Flight
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 mt-6 sm:hidden">
            <button
              onClick={() => paginate(-1)}
              disabled={page === 0}
              className={`p-2 rounded-full bg-white shadow-md ${
                page === 0 ? 'opacity-30' : 'opacity-100'
              }`}
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5 text-purple-700" />
            </button>

            <div className="flex items-center gap-1">
              {Array.from(
                { length: Math.ceil(flightDeals.length / itemsPerPage) },
                (_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage([i, i > page ? 1 : -1])}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === page ? 'bg-purple-700 w-4' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to page ${i + 1}`}
                  />
                )
              )}
            </div>

            <button
              onClick={() => paginate(1)}
              disabled={
                page >= Math.floor((flightDeals.length - 1) / itemsPerPage)
              }
              className={`p-2 rounded-full bg-white shadow-md ${
                page >= Math.floor((flightDeals.length - 1) / itemsPerPage)
                  ? 'opacity-30'
                  : 'opacity-100'
              }`}
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5 text-purple-700" />
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Button
            asChild
            className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white px-8 py-4 text-base font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Link href="/flights">
              Explore All Destinations
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
