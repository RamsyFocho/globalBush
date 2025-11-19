'use client'
// export const dynamic = "force-dynamic";
import React, { useState, useEffect, useRef } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import ErrorAlert from '@/components/Hotel/ErrorAlert'
import { Breadcrumb } from '@/components/breadcrumb'
import SafeHtml from '@/components/Hotel/SafeHtml'
import { useRouter } from 'next/navigation'
// import dynamic from "next/dynamic";
// import HotelMap from '@/components/Hotel/HotelMap';

import {
  MdStar,
  MdLocationOn,
  MdWifi,
  MdRestaurant,
  MdLocalParking,
  MdPool,
  MdFitnessCenter,
  MdArrowBack,
  MdPerson,
  MdChildCare,
  MdAdd,
  MdRemove,
  MdClose,
  MdFoodBank,
  MdPriceCheck,
  MdTitle,
  MdCheck,
  MdExpandMore,
  MdExpandLess,
  MdPhone,
  MdEmail,
} from 'react-icons/md'

interface HotelDetails {
  hotelId: string
  name: string
  address: string
  city: string
  country: string
  email: string
  phone: string
  postalCode: string
  latitude: string
  longitude: string
  hotelRating: string
  description: {
    content: string
  }
  facilities: string[]
  hotelImages: {
    caption: string
    url: string
  }[]
  hotel_review?: {
    rating: string
    review_rating_count_1: string
    review_rating_count_2: string
    review_rating_count_3: string
    review_rating_count_4: string
    review_rating_count_5: string
    rate_location: string
    rate_sleep: string
    rate_room: string
    rate_service: string
    rate_value: string
    rate_cleanliness: string
    ranking_string: string
    ranking_out_of: string
    ranking: string
    num_reviews: string
    trip_types: string
    reviews: {
      published_date: string
      rating: number
      helpful_votes: string
      trip_type: string | null
      travel_date: string
      text: string
      user: {
        username: string
        user_location: {
          name: string
          id: string | null
        }
      }
      title: string
    }[]
  }
}

interface RoomRate {
  productId: string
  roomType: string
  description: string
  roomCode: string
  fareType: string
  rateBasisId: string
  currency: string
  netPrice: string
  taxes: any[]
  boardType: string
  maxOccupancyPerRoom: string
  inventoryType: string
  cancellationPolicy: string
  roomImages: any[]
  facilities: string[]
  extrabeds: string
}

interface RoomRatesResponse {
  sessionId: string
  hotelId: string
  tokenId: string
  roomRates: {
    perBookingRates: RoomRate[]
  }
}

interface GuestInfo {
  title: string
  firstName: string
  lastName: string
}

interface RoomOccupancy {
  room_no: number
  adult: GuestInfo[]
  child?: GuestInfo[]
}

const getFacilityIcon = (facility: string) => {
  const facilityLower = facility.toLowerCase()
  if (facilityLower.includes('wifi') || facilityLower.includes('internet')) {
    return <MdWifi className="mr-2" />
  } else if (
    facilityLower.includes('restaurant') ||
    facilityLower.includes('dining')
  ) {
    return <MdRestaurant className="mr-2" />
  } else if (facilityLower.includes('parking')) {
    return <MdLocalParking className="mr-2" />
  } else if (facilityLower.includes('pool')) {
    return <MdPool className="mr-2" />
  } else if (
    facilityLower.includes('fitness') ||
    facilityLower.includes('gym')
  ) {
    return <MdFitnessCenter className="mr-2" />
  } else if (
    facilityLower.includes('phone') ||
    facilityLower.includes('telephone')
  ) {
    return <MdPhone className="mr-2" />
  } else {
    return <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
  }
}

const formatRatingScore = (score: string) => {
  const num = parseFloat(score)
  return num.toFixed(1)
}

const getRatingPercentage = (score: string) => {
  const num = parseFloat(score)
  return (num / 5) * 100
}

export default function HotelDetailsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('sessionId')
  const hotelId = searchParams.get('hotelId')
  const productId = searchParams.get('productId')
  const tokenId = searchParams.get('tokenId')
  const { city } = useParams()

  
  const [hotelDetails, setHotelDetails] = useState<HotelDetails | null>(null)
  const [roomRates, setRoomRates] = useState<RoomRatesResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<any>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedTab, setSelectedTab] = useState('overview')
  const [selectedRooms, setSelectedRooms] = useState<{ [key: string]: number }>(
    {}
  )
  const [showGuestForm, setShowGuestForm] = useState(false)
  const [guestInfo, setGuestInfo] = useState<RoomOccupancy[]>([])

  // --- Map highlight logic (must be before any early returns to respect Rules of Hooks) ---
  // const searchParams2 = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  // const highlightMap = searchParams2?.get('highlightMap') === 'true';
  const highlightMap = searchParams.get('highlightMap') === 'true'
  const mapSectionRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (highlightMap && mapSectionRef.current) {
      mapSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }, [highlightMap])

  
  const handleRoomOption = (maxOccupancy: string, rateBasisId: string) => {
    console.log('Data  =>', { maxOccupancy, rateBasisId, productId })

    router.push(
      `/hotels/${city}/booking?sessionId=${encodeURIComponent(sessionId || '')}` +
        `&productId=${encodeURIComponent(productId || '')}` +
        `&tokenId=${encodeURIComponent(tokenId || '')}` +
        `&rateBasisId=${encodeURIComponent(rateBasisId || '')}` +
        `&maxOccupancy=${encodeURIComponent(maxOccupancy || '')}` +
        `&hotelName=${encodeURIComponent(hotelDetails?.name || "")}` +
        `&hotelAddress=${encodeURIComponent(hotelDetails?.address || "")}`
    )
  }

  // Client-only loading of Leaflet and react-leaflet
  const [leafletReady, setLeafletReady] = useState(false)
  const [leafletModules, setLeafletModules] = useState<any>(null)
  useEffect(() => {
    let cancelled = false
    const load = async () => {
      if (typeof window === 'undefined') return

      // Inject Leaflet CSS (avoids TS type issues importing CSS)
      const existing = document.querySelector(
        'link[data-leaflet-css="true"]'
      ) as HTMLLinkElement | null
      if (!existing) {
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
        link.setAttribute('data-leaflet-css', 'true')
        document.head.appendChild(link)
      }

      const Lmod = await import('leaflet')

      // Configure default marker icons
      // @ts-ignore
      delete (Lmod as any).Icon.Default.prototype._getIconUrl
      ;(Lmod as any).Icon.Default.mergeOptions({
        iconRetinaUrl:
          'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl:
          'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      const rl = await import('react-leaflet')
      if (!cancelled) {
        setLeafletModules({
          MapContainer: rl.MapContainer,
          TileLayer: rl.TileLayer,
          Marker: rl.Marker,
          Popup: rl.Popup,
        })
        requestAnimationFrame(() => setLeafletReady(true))
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!sessionId || !hotelId || !productId || !tokenId) {
      setError(['Missing required parameters'])
      setLoading(false)
      return
    }

    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        const [detailsRes, ratesRes] = await Promise.all([
          fetch(
            `/api/hotels/details?sessionId=${sessionId}&hotelId=${hotelId}&productId=${productId}&tokenId=${tokenId}`,
            { cache: 'no-store' }
          ),
          fetch('/api/hotels/rooms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId, hotelId, productId, tokenId }),
            cache: 'no-store',
          }),
        ])

        if (!detailsRes.ok) {
          const errorData = await detailsRes.json()
          throw new Error(
            `Failed to fetch hotel details: ${
              errorData.message || detailsRes.statusText
            }`
          )
        }

        if (!ratesRes.ok) {
          const errorData = await ratesRes.json()
          throw new Error(
            `Failed to fetch room rates: ${
              errorData.message || ratesRes.statusText
            }`
          )
        }

        const detailsData = await detailsRes.json()
        const ratesData = await ratesRes.json()

        if (detailsData.status?.error || detailsData?.error) {
          setError(detailsData)
        } else {
          setHotelDetails(detailsData)
        }

        if (ratesData.status?.error || ratesData?.error) {
          setError(ratesData)
        } else {
          setRoomRates(ratesData)
        }
      } catch (err: any) {
        setError(err.message || 'An unexpected error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [sessionId, hotelId, productId, tokenId, highlightMap])

  const handleRoomSelection = (roomCode: string, change: number) => {
    setSelectedRooms((prev) => {
      const currentCount = prev[roomCode] || 0
      const newCount = Math.max(0, currentCount + change)

      if (newCount === 0) {
        const { [roomCode]: _, ...rest } = prev
        return rest
      }

      return { ...prev, [roomCode]: newCount }
    })
  }

  const getTotalSelectedRooms = () => {
    return Object.values(selectedRooms).reduce((sum, count) => sum + count, 0)
  }

  const getTotalPrice = () => {
    if (!roomRates) return 0

    return roomRates.roomRates.perBookingRates.reduce((total, room) => {
      const count = selectedRooms[room.roomCode] || 0
      return total + parseFloat(room.netPrice) * count
    }, 0)
  }

  const handleProceedToBooking = () => {
    const newGuestInfo: RoomOccupancy[] = []
    let roomCounter = 1

    for (const [roomCode, count] of Object.entries(selectedRooms)) {
      const roomDetails = roomRates?.roomRates.perBookingRates.find(
        (r) => r.roomCode === roomCode
      )
      if (!roomDetails) continue

      for (let i = 0; i < count; i++) {
        newGuestInfo.push({
          room_no: roomCounter++,
          adult: Array(ADULTS_PER_ROOM).fill({
            title: '',
            firstName: '',
            lastName: '',
          }),
          child: [],
        })
      }
    }

    setGuestInfo(newGuestInfo)
    setShowGuestForm(true)
  }

  const updateGuestInfo = (
    roomIndex: number,
    type: 'adult' | 'child',
    guestIndex: number,
    field: keyof GuestInfo,
    value: string
  ) => {
    setGuestInfo((prev) => {
      const newInfo = [...prev]
      const guests = [...(newInfo[roomIndex][type] as GuestInfo[])]
      guests[guestIndex] = { ...guests[guestIndex], [field]: value }
      newInfo[roomIndex] = { ...newInfo[roomIndex], [type]: guests }
      return newInfo
    })
  }

  const addGuest = (roomIndex: number, type: 'adult' | 'child') => {
    setGuestInfo((prev) => {
      const newInfo = [...prev]
      const guests = [...(newInfo[roomIndex][type] as GuestInfo[])]
      guests.push({ title: '', firstName: '', lastName: '' })
      newInfo[roomIndex] = { ...newInfo[roomIndex], [type]: guests }
      return newInfo
    })
  }

  const removeGuest = (
    roomIndex: number,
    type: 'adult' | 'child',
    guestIndex: number
  ) => {
    setGuestInfo((prev) => {
      const newInfo = [...prev]
      const guests = [...(newInfo[roomIndex][type] as GuestInfo[])]
      guests.splice(guestIndex, 1)
      newInfo[roomIndex] = { ...newInfo[roomIndex], [type]: guests }
      return newInfo
    })
  }

  const handleAddToCart = () => {
    const paxDetails = guestInfo.map((room) => {
      const result: any = {
        room_no: room.room_no,
        adult: {
          title: room.adult.map((a) => a.title),
          firstName: room.adult.map((a) => a.firstName),
          lastName: room.adult.map((a) => a.lastName),
        },
      }

      if (room.child && room.child.length > 0) {
        result.child = {
          title: room.child.map((c) => c.title),
          firstName: room.child.map((c) => c.firstName),
          lastName: room.child.map((c) => c.lastName),
        }
      }

      return result
    })

    console.log('Booking data:', paxDetails)
    alert(
      'Booking information prepared successfully! Check console for details.'
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return <ErrorAlert errorData={error} />
  }

  if (!hotelDetails) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Hotel not found</h2>
          <button
            onClick={() => window.history.back()}
            className="mt-4 flex items-center justify-center text-blue-600 hover:text-blue-800"
          >
            <MdArrowBack className="mr-2" />
            Go Back
          </button>
        </div>
      </div>
    )
  }

  const ADULTS_PER_ROOM = 2
  const DEFAULT_CURRENCY = 'EUR'
  const MAX_THUMBNAILS = 8

  return (
    <div className="container mx-auto px-4 py-4 max-w-6xl">
      <Breadcrumb className="mb-4 text-sm" />

      {/* Map Section */}
      {/* <div className="h-96 mb-6">
        <HotelMap 
                lat={parseFloat(hotelDetails.latitude)} 
                lng={parseFloat(hotelDetails.longitude)}
                hotelName={hotelDetails.name}
                address={hotelDetails.address}
                height="400px"
                zoom={16}
                className="border"
              />
      </div> */}

      {/* Hotel Header */}
      <div className="mb-6 bg-white rounded-lg shadow-sm p-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          {hotelDetails.name}
        </h1>
        <div className="flex items-center text-gray-600 mb-2 text-sm">
          <MdLocationOn className="mr-1" />
          <span>{hotelDetails.address}</span>
        </div>
        <div className="flex items-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <MdStar
              key={i}
              className={
                i < parseInt(hotelDetails.hotelRating)
                  ? 'text-yellow-400'
                  : 'text-gray-300'
              }
              size={16}
            />
          ))}
          <span className="ml-2 text-gray-600 text-sm">
            ({hotelDetails.hotelRating} stars)
          </span>
        </div>
        {hotelDetails.phone && (
          <div className="flex items-center text-gray-600 mt-1 text-sm">
            <MdPhone className="mr-1" size={14} />
            <span>{hotelDetails.phone}</span>
          </div>
        )}
        {hotelDetails.email && (
          <div className="flex items-center text-gray-600 mt-1 text-sm">
            <MdEmail className="mr-1" size={14} />
            <span>{hotelDetails.email}</span>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
        <button
          className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
            selectedTab === 'overview'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
          onClick={() => setSelectedTab('overview')}
        >
          Overview
        </button>
        <button
          className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
            selectedTab === 'prices'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
          onClick={() => setSelectedTab('prices')}
        >
          Prices & Rooms
        </button>
        <button
          className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
            selectedTab === 'facilities'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
          onClick={() => setSelectedTab('facilities')}
        >
          Facilities
        </button>
        <button
          className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
            selectedTab === 'reviews'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500'
          }`}
          onClick={() => setSelectedTab('reviews')}
        >
          Reviews
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Hotel Image Gallery */}
          <div className="mb-6">
            <div className="relative h-64 rounded-lg overflow-hidden shadow-sm">
              <img
                src={
                  hotelDetails.hotelImages?.[selectedImage]?.url ||
                  '/placeholder-hotel.jpg'
                }
                alt={
                  hotelDetails.hotelImages?.[selectedImage]?.caption ||
                  hotelDetails.name
                }
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-2 flex space-x-2 overflow-x-auto pb-2">
              {hotelDetails.hotelImages?.length > 0 ? (
                hotelDetails.hotelImages
                  .slice(0, MAX_THUMBNAILS)
                  .map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-16 h-12 rounded overflow-hidden ${
                        selectedImage === index ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={image.caption || `Image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))
              ) : (
                <div className="text-sm text-gray-500">
                  No images available.
                </div>
              )}
            </div>
          </div>

          {/* About Property Section */}
          {selectedTab === 'overview' && (
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">
                About this property
              </h2>
              <SafeHtml
                html={hotelDetails.description?.content || ''}
                className="text-gray-700 text-sm leading-relaxed"
              />

              <div className="mt-4">
                <h3 className="font-medium text-gray-900 mb-2">
                  Most popular facilities
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {hotelDetails.facilities
                    .slice(0, 6)
                    .map((facility, index) => (
                      <div
                        key={index}
                        className="flex items-center text-sm text-gray-700"
                      >
                        {getFacilityIcon(facility)}
                        {facility}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Prices & Rooms Section */}
          {selectedTab === 'prices' && (
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-900">
                  Available Rooms
                </h2>
              </div>

              {roomRates?.roomRates.perBookingRates.map((room, index) => (
                <div key={index} className="border rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {room.roomType}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {room.description}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="inline-flex items-center bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          <MdFoodBank className="mr-1" size={14} />
                          {room.boardType}
                        </span>
                        <span className="inline-flex items-center bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                          <MdPerson className="mr-1" size={14} />
                          {room.maxOccupancyPerRoom || 'N/A'} guests
                        </span>
                        <span className="inline-flex items-center bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                          <MdPriceCheck className="mr-1" size={14} />
                          {room.fareType}
                        </span>
                      </div>

                      <div className="mt-3 text-sm">
                        <div className="font-medium mb-1">Room Facilities:</div>
                        <div className="flex flex-wrap gap-2">
                          {room.facilities.slice(0, 4).map((facility, i) => (
                            <span
                              key={i}
                              className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded"
                            >
                              {facility}
                            </span>
                          ))}
                          {room.facilities.length > 4 && (
                            <span className="text-blue-600 text-xs">
                              +{room.facilities.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 text-sm">
                        <div className="font-medium mb-1">
                          Cancellation Policy:
                        </div>
                        <p className="text-gray-600">
                          {room.cancellationPolicy}
                        </p>
                      </div>
                    </div>

                    <div className="text-right ml-4 min-w-[120px]">
                      <div className="text-xl font-bold text-gray-900">
                        {parseFloat(room.netPrice).toLocaleString()}{' '}
                        {room.currency}
                      </div>
                      <div className="text-sm text-gray-600 mb-3">
                        per night
                      </div>

                      <div className="flex items-center justify-end space-x-2">
                        <button
                          className="p-2 rounded-md bg-blue-500 text-white shaddow-md"
                          onClick={() =>
                            handleRoomOption(
                              room.maxOccupancyPerRoom,
                              room.rateBasisId
                            )
                          }
                        >
                          Choose option
                        </button>
                        {/* <button
                          onClick={() => handleRoomSelection(room.roomCode, -1)}
                          disabled={!selectedRooms[room.roomCode]}
                          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                          aria-label="Decrease room count"
                          title="Decrease room count"
                        >
                          <MdRemove size={16} />
                        </button>

                        <span className="text-base font-medium w-6 text-center">
                          {selectedRooms[room.roomCode] || 0}
                        </span>

                        <button
                          onClick={() => handleRoomSelection(room.roomCode, 1)}
                          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300"
                          aria-label="Increase room count"
                          title="Increase room count"
                        >
                          <MdAdd size={16} />
                        </button> */}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Facilities Tab */}
          {selectedTab === 'facilities' && (
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Facilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {hotelDetails.facilities.map((facility, index) => (
                  <div
                    key={index}
                    className="flex items-center text-gray-700 text-sm"
                  >
                    {getFacilityIcon(facility)}
                    {facility}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {selectedTab === 'reviews' && hotelDetails.hotel_review && (
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Guest Reviews
              </h2>

              <div className="flex items-center mb-6">
                <div className="bg-blue-100 text-blue-800 px-4 py-3 rounded-lg text-2xl font-bold">
                  {formatRatingScore(hotelDetails.hotel_review.rating)}
                </div>
                <div className="ml-4">
                  <div className="text-lg font-medium">
                    {hotelDetails.hotel_review.ranking_string}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {hotelDetails.hotel_review.num_reviews} reviews
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">
                    Rating details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Location</span>
                        <span className="font-medium">
                          {formatRatingScore(
                            hotelDetails.hotel_review.rate_location
                          )}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${getRatingPercentage(
                              hotelDetails.hotel_review.rate_location
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Sleep Quality</span>
                        <span className="font-medium">
                          {formatRatingScore(
                            hotelDetails.hotel_review.rate_sleep
                          )}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${getRatingPercentage(
                              hotelDetails.hotel_review.rate_sleep
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Rooms</span>
                        <span className="font-medium">
                          {formatRatingScore(
                            hotelDetails.hotel_review.rate_room
                          )}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${getRatingPercentage(
                              hotelDetails.hotel_review.rate_room
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-3 invisible">
                    Rating details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Service</span>
                        <span className="font-medium">
                          {formatRatingScore(
                            hotelDetails.hotel_review.rate_service
                          )}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${getRatingPercentage(
                              hotelDetails.hotel_review.rate_service
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Value</span>
                        <span className="font-medium">
                          {formatRatingScore(
                            hotelDetails.hotel_review.rate_value
                          )}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${getRatingPercentage(
                              hotelDetails.hotel_review.rate_value
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">Cleanliness</span>
                        <span className="font-medium">
                          {formatRatingScore(
                            hotelDetails.hotel_review.rate_cleanliness
                          )}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${getRatingPercentage(
                              hotelDetails.hotel_review.rate_cleanliness
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {hotelDetails.hotel_review.reviews &&
                hotelDetails.hotel_review.reviews.length > 0 && (
                  <>
                    <h3 className="font-medium text-gray-900 mb-4">
                      Recent reviews
                    </h3>
                    <div className="space-y-4">
                      {hotelDetails.hotel_review.reviews.map(
                        (review, index) => (
                          <div
                            key={index}
                            className="border-b border-gray-200 pb-4 last:border-b-0"
                          >
                            <div className="flex items-center mb-2">
                              <div className="flex items-center">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <MdStar
                                    key={i}
                                    className={
                                      i < review.rating
                                        ? 'text-yellow-400'
                                        : 'text-gray-300'
                                    }
                                    size={16}
                                  />
                                ))}
                              </div>
                              <span className="ml-2 text-sm font-medium">
                                {review.title}
                              </span>
                            </div>
                            <p className="text-gray-700 text-sm mb-2">
                              {review.text}
                            </p>
                            <div className="flex justify-between items-center text-xs text-gray-500">
                              <span>
                                By {review.user.username}
                                {review.user.user_location?.name &&
                                  ` from ${review.user.user_location.name}`}
                              </span>
                              <span>
                                {new Date(
                                  review.published_date
                                ).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </>
                )}
            </div>
          )}
        </div>

        {/* Sidebar - Booking Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-4 sticky top-4">
            <div className="text-center mb-4">
              <div className="text-2xl font-bold text-gray-900">
                {getTotalSelectedRooms() > 0
                  ? `${getTotalPrice().toLocaleString()} ${
                      roomRates?.roomRates.perBookingRates[0]?.currency ||
                      DEFAULT_CURRENCY
                    }`
                  : 'Select rooms'}
              </div>
              <div className="text-sm text-gray-600">
                {getTotalSelectedRooms() > 0
                  ? `for ${getTotalSelectedRooms()} room(s)`
                  : 'to see prices'}
              </div>
            </div>

            {getTotalSelectedRooms() > 0 ? (
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-900 mb-2">
                  {getTotalSelectedRooms()} room(s) selected
                </div>
                <button
                  onClick={handleProceedToBooking}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Proceed to Booking
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSelectedTab('prices')}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 mb-4 transition-colors"
              >
                See availability
              </button>
            )}

            <div className="text-xs text-gray-500 text-center">
              <div className="mb-1">Best price guarantee</div>
              <div>No booking fees</div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 text-sm mb-2">
                Property highlights
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-700">
                  <MdCheck className="text-green-500 mr-2" size={16} />
                  <span>Free airport shuttle</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <MdCheck className="text-green-500 mr-2" size={16} />
                  <span>Complimentary WiFi</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <MdCheck className="text-green-500 mr-2" size={16} />
                  <span>Restaurant on site</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guest Information Form Modal */}
      {showGuestForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">Guest Information</h2>
              <button
                onClick={() => setShowGuestForm(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close guest form"
                title="Close"
              >
                <MdClose size={24} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Please provide information for all guests.
              </p>

              {guestInfo.map((room, roomIndex) => (
                <div
                  key={roomIndex}
                  className="mb-8 border-b border-gray-200 pb-6 last:border-b-0"
                >
                  <h3 className="text-lg font-semibold mb-4">
                    Room {room.room_no}
                  </h3>

                  {/* Adults */}
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <MdPerson className="mr-2" />
                      Adults
                    </h4>

                    {room.adult.map((adult, adultIndex) => (
                      <div
                        key={adultIndex}
                        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4"
                      >
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                            <MdTitle className="mr-1" />
                            Title
                          </label>
                          <select
                            value={adult.title}
                            onChange={(e) =>
                              updateGuestInfo(
                                roomIndex,
                                'adult',
                                adultIndex,
                                'title',
                                e.target.value
                              )
                            }
                            className="w-full p-2 border border-gray-300 rounded-lg"
                            aria-label="Adult title"
                            title="Adult title"
                          >
                            <option value="">Select</option>
                            <option value="Mr">Mr</option>
                            <option value="Mrs">Mrs</option>
                            <option value="Ms">Ms</option>
                            <option value="Dr">Dr</option>
                          </select>
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                            <MdPerson className="mr-1" />
                            First Name
                          </label>
                          <input
                            type="text"
                            value={adult.firstName}
                            onChange={(e) =>
                              updateGuestInfo(
                                roomIndex,
                                'adult',
                                adultIndex,
                                'firstName',
                                e.target.value
                              )
                            }
                            className="w-full p-2 border border-gray-300 rounded-lg"
                            placeholder="First name"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                            <MdPerson className="mr-1" />
                            Last Name
                          </label>
                          <div className="flex">
                            <input
                              type="text"
                              value={adult.lastName}
                              onChange={(e) =>
                                updateGuestInfo(
                                  roomIndex,
                                  'adult',
                                  adultIndex,
                                  'lastName',
                                  e.target.value
                                )
                              }
                              className="w-full p-2 border border-gray-300 rounded-lg"
                              placeholder="Last name"
                            />
                            {room.adult.length > 1 && (
                              <button
                                onClick={() =>
                                  removeGuest(roomIndex, 'adult', adultIndex)
                                }
                                className="ml-2 text-red-500 hover:text-red-700"
                                aria-label="Remove adult"
                                title="Remove adult"
                              >
                                <MdClose size={20} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={() => addGuest(roomIndex, 'adult')}
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      <MdAdd className="mr-1" />
                      Add another adult
                    </button>
                  </div>

                  {/* Children */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <MdChildCare className="mr-2" />
                      Children
                    </h4>

                    {room.child &&
                      room.child.map((child, childIndex) => (
                        <div
                          key={childIndex}
                          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4"
                        >
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                              <MdTitle className="mr-1" />
                              Title
                            </label>
                            <select
                              value={child.title}
                              onChange={(e) =>
                                updateGuestInfo(
                                  roomIndex,
                                  'child',
                                  childIndex,
                                  'title',
                                  e.target.value
                                )
                              }
                              className="w-full p-2 border border-gray-300 rounded-lg"
                              aria-label="Child title"
                              title="Child title"
                            >
                              <option value="">Select</option>
                              <option value="Mr">Mr</option>
                              <option value="Ms">Ms</option>
                            </select>
                          </div>

                          <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                              <MdPerson className="mr-1" />
                              First Name
                            </label>
                            <input
                              type="text"
                              value={child.firstName}
                              onChange={(e) =>
                                updateGuestInfo(
                                  roomIndex,
                                  'child',
                                  childIndex,
                                  'firstName',
                                  e.target.value
                                )
                              }
                              className="w-full p-2 border border-gray-300 rounded-lg"
                              placeholder="First name"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                              <MdPerson className="mr-1" />
                              Last Name
                            </label>
                            <div className="flex">
                              <input
                                type="text"
                                value={child.lastName}
                                onChange={(e) =>
                                  updateGuestInfo(
                                    roomIndex,
                                    'child',
                                    childIndex,
                                    'lastName',
                                    e.target.value
                                  )
                                }
                                className="w-full p-2 border border-gray-300 rounded-lg"
                                placeholder="Last name"
                              />
                              <button
                                onClick={() =>
                                  removeGuest(roomIndex, 'child', childIndex)
                                }
                                className="ml-2 text-red-500 hover:text-red-700"
                                aria-label="Remove child"
                                title="Remove child"
                              >
                                <MdClose size={20} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}

                    <button
                      onClick={() => addGuest(roomIndex, 'child')}
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      <MdAdd className="mr-1" />
                      Add child
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowGuestForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddToCart}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
