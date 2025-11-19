'use client'
import React, { useRef } from 'react'
import DestinationSidebar from './DestinationSidebar'
import { useIsMobile } from '@/hooks/use-mobile'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { InteractiveMapRef } from './InteractiveMapClient'

const InteractiveMap = dynamic(() => import('./InteractiveMap'), {
  ssr: false,
})

const TravelExplorer = () => {
  const mapRef = useRef<InteractiveMapRef>(null)
  const isMobile = useIsMobile()
  const router = useRouter()

  const handleDestinationClick = (destinationId: number) => {
    if (isMobile) {
      router.push(`/explore/recommendations?id=${destinationId}`)
    } else {
      mapRef.current?.highlightDestination(destinationId)
    }
  }

  return (
    <div className="hidden md:block container min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="text-center py-12 px-2">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          Where will you go?
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover amazing destinations around the world with the best flight
          prices
        </p>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 pb-12 ">
        <div
          className={
            isMobile
              ? 'grid grid-cols-1  gap-y-6'
              : 'grid grid-cols-1 md:grid-cols-2 md:gap-4 xl:grid-cols-3 2xl:gap-8 '
          }
        >
          {/* Map Section (hidden on mobile) */}
          {!isMobile && (
            <div
              className="xl:col-span-2 md:col-span-1 relative "
              style={{ zIndex: 0 }}
            >
              <div
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
                style={{ zIndex: 0 }}
              >
                <InteractiveMap
                  ref={mapRef}
                  onDestinationClick={handleDestinationClick}
                />
                <div className="p-4 bg-gray-50 border-t">
                  <p className="text-sm text-gray-600 text-center">
                    Estimated lowest prices for flights found within the last 10
                    days
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Sidebar */}
          <div className={isMobile ? '' : 'xl:col-span-1 md:col-span-1 '}>
            <DestinationSidebar onDestinationClick={handleDestinationClick} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TravelExplorer
