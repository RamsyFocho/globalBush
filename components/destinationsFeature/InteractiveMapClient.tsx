'use client'
import React, {
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useCurrency } from '@/context/CurrencyContext'

// Mock destination data with prices (ready for Duffel API integration)
const mockDestinations = [
  {
    id: 1,
    city: 'Yaoundé',
    country: 'Cameroon',
    lat: 3.848,
    lng: 11.5021,
    price: 750000,
  },
  {
    id: 2,
    city: 'Malé',
    country: 'Maldives',
    lat: 4.1755,
    lng: 73.5093,
    price: 2500000,
  },
  {
    id: 3,
    city: 'Dubai',
    country: 'UAE',
    lat: 25.2048,
    lng: 55.2708,
    price: 1700000,
  },
  {
    id: 4,
    city: 'Singapore',
    country: 'Singapore',
    lat: 1.3521,
    lng: 103.8198,
    price: 1200000,
  },
  {
    id: 5,
    city: 'Istanbul',
    country: 'Turkey',
    lat: 41.0082,
    lng: 28.9784,
    price: 1000000,
  },
  {
    id: 6,
    city: 'Santorini',
    country: 'Greece',
    lat: 36.3932,
    lng: 25.4615,
    price: 1300000,
  },
  {
    id: 7,
    city: 'Arusha',
    country: 'Tanzania',
    lat: -3.3869,
    lng: 36.6822,
    price: 900000,
  },
  {
    id: 8,
    city: 'Victoria',
    country: 'Seychelles',
    lat: -4.62,
    lng: 55.455,
    price: 2000000,
  },
  {
    id: 9,
    city: 'Cairo',
    country: 'Egypt',
    lat: 30.0444,
    lng: 31.2357,
    price: 850000,
  },
  {
    id: 10,
    city: 'Ubud',
    country: 'Indonesia (Bali)',
    lat: -8.5069,
    lng: 115.2625,
    price: 1800000,
  },
  {
    id: 11,
    city: 'Rome',
    country: 'Italy',
    lat: 41.9028,
    lng: 12.4964,
    price: 1600000,
  },
  {
    id: 12,
    city: 'Vaitape',
    country: 'French Polynesia (Bora Bora)',
    lat: -16.5167,
    lng: -151.75,
    price: 2700000,
  },
  {
    id: 13,
    city: 'Castries',
    country: 'Saint Lucia',
    lat: 14.0101,
    lng: -60.9875,
    price: 2200000,
  },
]
export interface InteractiveMapRef {
  highlightDestination: (destinationId: number) => void
}

interface InteractiveMapProps {
  onDestinationClick?: (destinationId: number) => void
}

const InteractiveMap = forwardRef<InteractiveMapRef, InteractiveMapProps>(
  ({ onDestinationClick }, ref) => {
    const { formatCurrency } = useCurrency()
    const mapRef = useRef<HTMLDivElement>(null)
    const mapInstance = useRef<L.Map | null>(null)
    const markersRef = useRef<L.Marker[]>([])
    const specialMarkerRef = useRef<L.Marker | null>(null)

    useImperativeHandle(ref, () => ({
      highlightDestination: (destinationId: number) => {
        const destination = mockDestinations.find((d) => d.id === destinationId)
        if (!destination || !mapInstance.current) return

        // Add special marker icon (do NOT remove other markers)
        if (specialMarkerRef.current) {
          mapInstance.current.removeLayer(specialMarkerRef.current)
        }
        const specialIcon = L.divIcon({
          className: 'special-marker',
          html: `
            <div style="position: relative; display: flex; flex-direction: column; align-items: center;">
              <div style="background: #ef4444; color: white; padding: 4px 12px; border-radius: 6px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 8px rgba(239,68,68,0.3); border: 2px solid white;">
                ${formatCurrency(destination.price, 'XAF')}
              </div>
              <svg width="18" height="10" viewBox="0 0 18 10" style="display:block; margin-top:-2px;" xmlns="http://www.w3.org/2000/svg">
                <polygon points="9,10 0,0 18,0" fill="#ef4444" />
                <polygon points="9,8 2,1 16,1" fill="white" />
              </svg>
            </div>
          `,
          iconSize: [60, 38],
          iconAnchor: [30, 38],
        })
        specialMarkerRef.current = L.marker(
          [destination.lat, destination.lng],
          { icon: specialIcon, zIndexOffset: 1000 }
        ).addTo(mapInstance.current)
        mapInstance.current.setView([destination.lat, destination.lng], 8, {
          animate: true,
        })
      },
    }))

    useEffect(() => {
      if (!mapRef.current || mapInstance.current) return
      mapInstance.current = L.map(mapRef.current).setView([20, 0], 2)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapInstance.current)
      const group = new L.FeatureGroup()
      mockDestinations.forEach((destination) => {
        // Rectangular marker with pointer (arrow) at the bottom center
        const priceIcon = L.divIcon({
          className: 'custom-price-marker',
          html: `
            <div style="position: relative; display: flex; flex-direction: column; align-items: center;">
              <div style="background: #0891b2; color: white; padding: 4px 12px; border-radius: 6px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 8px rgba(0,0,0,0.3); border: 2px solid white;">
                ${formatCurrency(destination.price, 'XAF')}
              </div>
              <svg width="18" height="10" viewBox="0 0 18 10" style="display:block; margin-top:-2px;" xmlns="http://www.w3.org/2000/svg">
                <polygon points="9,10 0,0 18,0" fill="#0891b2" />
                <polygon points="9,8 2,1 16,1" fill="white" />
              </svg>
            </div>
          `,
          iconSize: [60, 38],
          iconAnchor: [30, 38],
        })
        const marker = L.marker([destination.lat, destination.lng], {
          icon: priceIcon,
        }).addTo(mapInstance.current!)
        group.addLayer(marker)
        markersRef.current.push(marker)
        const popupContent = `
        <div style="text-align: center; padding: 8px;">
          <h3 style="font-weight: 600; font-size: 18px; margin: 0 0 4px 0;">${
            destination.city
          }</h3>
          <p style="color: #666; margin: 0 0 8px 0;">${destination.country}</p>
          <p style="color: #0891b2; font-weight: bold; margin: 0 0 8px 0; width:full">
            from ${formatCurrency(destination.price, 'XAF')}
          </p>
          <button style="
            margin-top: 8px;
            padding: 8px 16px;
            background: #0891b2;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 500;
          " onmouseover="this.style.background='#0e7490'" onmouseout="this.style.background='#0891b2'">
            View Flights
          </button>
        </div>
      `
        marker.bindPopup(popupContent)
        marker.on('click', () => {
          onDestinationClick?.(destination.id)
        })
      })
      if (group.getLayers().length > 0) {
        mapInstance.current.fitBounds(group.getBounds(), {
          padding: [20, 20],
        })
      }
      return () => {
        if (mapInstance.current) {
          mapInstance.current.remove()
          mapInstance.current = null
        }
        markersRef.current = []
        specialMarkerRef.current = null
      }
    }, [onDestinationClick, formatCurrency])

    return (
      <div className="h-96 md:h-[500px] w-full relative transition-all duration-500">
        <div
          ref={mapRef}
          style={{ height: '100%', width: '100%' }}
          className="rounded-lg transition-all duration-500"
        />
      </div>
    )
  }
)

InteractiveMap.displayName = 'InteractiveMap'

export default InteractiveMap
