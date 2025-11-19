'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import map components to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
)

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
)

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
)

const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), {
  ssr: false,
})

interface HotelMapProps {
  lat: number
  lng: number
  hotelName?: string
  address?: string
  className?: string
  height?: string
  zoom?: number
}

const HotelMap = ({
  lat,
  lng,
  hotelName = 'Hotel Location',
  address,
  className = '',
  height = '400px',
  zoom = 15,
}: HotelMapProps) => {
  const [isClient, setIsClient] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (isClient) {
      // Fix for Leaflet default markers in Next.js
      const setupLeafletIcons = async () => {
        const L = await import('leaflet')

        delete (L.Icon.Default.prototype as any)._getIconUrl

        L.Icon.Default.mergeOptions({
          iconRetinaUrl:
            'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
          iconUrl:
            'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl:
            'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        })

        setIsLoaded(true)
      }

      setupLeafletIcons()
    }
  }, [isClient])

  // Validation
  if (isNaN(lat) || isNaN(lng)) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gray-100 rounded-lg p-8 ${className}`}
        style={{ height }}
      >
        <div className="text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-6 h-6 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-red-600 font-medium">Invalid location data</p>
          <p className="text-gray-500 text-sm mt-1">Unable to display map</p>
        </div>
      </div>
    )
  }

  // Loading state
  if (!isClient || !isLoaded) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 ${className}`}
        style={{ height }}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-3"></div>
          <p className="text-gray-600">Loading map...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`relative rounded-lg overflow-hidden shadow-sm ${className}`}
      style={{ height }}
    >
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
      />

      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]}>
          <Popup>
            <div className="text-center">
              <h3 className="font-semibold text-gray-900">{hotelName}</h3>
              {address && (
                <p className="text-sm text-gray-600 mt-1">{address}</p>
              )}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

export default HotelMap
