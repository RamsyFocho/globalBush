'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import the HotelMap component with SSR disabled
const HotelMap = dynamic(() => import('./HotelMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-72 rounded-lg bg-gray-200 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  ),
})

interface ClientHotelMapProps {
  lat: number
  lng: number
}

export default function ClientHotelMap({ lat, lng }: ClientHotelMapProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="w-full h-72 rounded-lg bg-gray-200 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return <HotelMap lat={lat} lng={lng} />
}
