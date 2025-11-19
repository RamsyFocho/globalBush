'use client'
import { ArrowRight, Plane, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

const FlightCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-lg flex flex-col animate-pulse">
      {/* Destination Image Skeleton */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-300 dark:bg-gray-700">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Content overlay skeleton */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          {/* Round Trip Badge */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/40 backdrop-blur-sm mb-3">
            <Plane className="w-3 h-3 mr-1 text-gray-300" />
            <div className="h-3 w-16 bg-gray-300 rounded"></div>
          </div>

          {/* Route skeleton */}
          <div className="flex items-center gap-2 mb-2">
            <div className="h-5 w-12 bg-gray-300 rounded"></div>
            <ArrowRight className="h-4 w-4 text-gray-300" />
            <div className="h-5 w-16 bg-gray-300 rounded"></div>
          </div>

          {/* Airline name skeleton */}
          <div className="h-4 w-24 bg-gray-300 rounded mb-1"></div>

          {/* Price skeleton */}
          <div className="h-8 w-32 bg-gray-300 rounded mt-1"></div>
        </div>
      </div>

      {/* Footer skeleton */}
      <div className="p-4 flex justify-between flex-1">
        <div className="flex items-center justify-between">
          {/* Airline logo skeleton */}
          <div className="w-18 h-15 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>

        {/* Book Now Button skeleton */}
        <div className="mt-4 bg-gray-300 dark:bg-gray-600 px-6 py-3 rounded-md">
          <div className="h-4 w-16 bg-gray-400 dark:bg-gray-500 rounded"></div>
        </div>
      </div>
    </div>
  )
}

// Custom navigation skeleton
function CustomNavButtonsSkeleton() {
  return (
    <div className="space-x-5 flex justify-center items-center py-2 ml-auto">
      <div className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 shadow-md animate-pulse">
        <ChevronLeft className="w-6 h-6 text-gray-400" />
      </div>
      <div className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 shadow-md animate-pulse">
        <ChevronRight className="w-6 h-6 text-gray-400" />
      </div>
    </div>
  )
}

// Main skeleton component matching the carousel structure
const FeaturedFlightsCarouselSkeleton = ({ count = 6 }: { count?: number }) => {
  const cards = Array.from({ length: count }).map((_, index) => (
    <FlightCardSkeleton key={index} />
  ))

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header Skeleton */}
      <div className="text-center mb-10 lg:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="animate-pulse"
        >
          <div className="h-8 sm:h-10 lg:h-12 bg-gray-300 dark:bg-gray-700 rounded mx-auto mb-3 lg:mb-4 max-w-2xl"></div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="animate-pulse"
        >
          <div className="h-5 sm:h-6 bg-gray-300 dark:bg-gray-700 rounded mx-auto max-w-xl"></div>
        </motion.div>
      </div>

      {/* Desktop & tablet: Swiper-like grid */}
      <div className="hidden sm:block">
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {cards.slice(0, 3)}
          </div>
          <div className="mt-4">
            <CustomNavButtonsSkeleton />
          </div>
        </div>
      </div>

      {/* Mobile: 2 cards stacked vertically per "slide" */}
      <div className="block sm:hidden">
        <div className="space-y-6">
          <div className="flex flex-col gap-6">{cards.slice(0, 2)}</div>
          <CustomNavButtonsSkeleton />
        </div>
      </div>
    </div>
  )
}

// Alternative: No destinations found skeleton state
const NoDestinationsFoundSkeleton = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header Skeleton */}
      <div className="text-center mb-10 lg:mb-14 animate-pulse">
        <div className="h-8 sm:h-10 lg:h-12 bg-gray-300 dark:bg-gray-700 rounded mx-auto mb-3 lg:mb-4 max-w-2xl"></div>
        <div className="h-5 sm:h-6 bg-gray-300 dark:bg-gray-700 rounded mx-auto max-w-xl"></div>
      </div>

      <div className="text-center py-12 animate-pulse">
        <Plane className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mx-auto mb-2 max-w-xs"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mx-auto max-w-sm"></div>
      </div>
    </div>
  )
}

export {
  FlightCardSkeleton,
  FeaturedFlightsCarouselSkeleton,
  NoDestinationsFoundSkeleton,
}
export default FeaturedFlightsCarouselSkeleton
