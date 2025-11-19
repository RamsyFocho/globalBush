'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useSearchParams, useParams } from 'next/navigation'
import { Breadcrumb } from '@/components/breadcrumb'
import { toast } from 'react-toastify'
import {
  StructuredData,
  organizationSchema,
} from '@/components/structured-data'
import {
  MdSearch,
  MdHotel,
  MdStar,
  MdLocationOn,
  MdEmail,
  MdPhone,
  MdClose,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdEvent,
  MdPeople,
  MdAttachMoney,
  MdInfo,
  MdMap,
  MdKitchen,
  MdWifi,
  MdBalcony,
  MdLocalLaundryService,
  MdThumbUp,
  MdFavorite,
  MdFavoriteBorder,
  MdAcUnit,
} from 'react-icons/md'

import HotelForm from '@/components/Hero/HotelForm'
import Image from 'next/image'

export default function HotelsPage() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  
  // Get initial values from URL params
  const initialCity = params.city as string || ''
  const initialCountry = searchParams.get('country') || ''

  const [contextInfo, setContextInfo] = useState({
    contextCity: initialCity,
    contextCountry: initialCountry,
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hotels, setHotels] = useState<any[]>([])
  const [searchInfo, setSearchInfo] = useState<any>(null)
  const [wishlist, setWishlist] = useState<any[]>([])
  const [showWishlist, setShowWishlist] = useState(false)

  const [isBooking, setIsBooking] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [hotelId, setHotelId] = useState<string | null>(null)

  // UI states
  const [selectedHotel, setSelectedHotel] = useState<any>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [showMap, setShowMap] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState('recommended')
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: Number.MAX_SAFE_INTEGER,
    rating: 0,
    facilities: [] as string[],
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  // Popular filters from the Booking.com design
  const popularFilters = [
    { id: 'Wi-fi', name: 'Free Wifi', icon: <MdWifi />, count: 396 },
    {
      id: 'Air conditioning',
      name: 'Air conditioning',
      icon: <MdAcUnit />,
      count: 522,
    },
    { id: 'Beach', name: 'Beach', icon: <MdKitchen />, count: 425 },
    { id: 'Terrace', name: 'Terrace', icon: <MdBalcony />, count: 413 },
    {
      id: 'Washing machine',
      name: 'Washing machine',
      icon: <MdLocalLaundryService />,
      count: 180,
    },
  ]

  const propertyTypes = [
    { id: 'apartment', name: 'Apartments', count: 422 },
    { id: 'hotel', name: 'Hotels', count: 101 },
    { id: 'villa', name: 'Villas', count: 75 },
    { id: 'resort', name: 'Resorts', count: 58 },
  ]

  const hotelsPerPage = 10

  // Helper function to decode URL parameters
  const decodeUrlParam = (param: string | null): string => {
    if (!param) return ''
    try {
      return decodeURIComponent(param)
    } catch {
      return param
    }
  }

  // Memoized function to build details href
  const buildDetailsHref = useCallback((hotel: any) => {
    const sId = sessionId || localStorage.getItem('hotelSessionId') || ''
    const slugCity = contextInfo.contextCity?.toLowerCase().replace(/\s+/g, '-')
    const url = `/hotels/${slugCity}/details?sessionId=${encodeURIComponent(sId)}&hotelId=${encodeURIComponent(hotel.hotelId || '')}&productId=${encodeURIComponent(hotel.productId || '')}&tokenId=${encodeURIComponent(hotel.tokenId || '')}`
    return url
  }, [sessionId, contextInfo.contextCity])

  // Memoized fetchHotels function
  const fetchHotels = useCallback(async (payload: any, isInitialSearch: boolean = true) => {
    setLoading(true)
    setError(null)
    
    try {
      console.log('Fetching hotels with payload:', payload)
      
      const response = await fetch('/api/hotels/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Failed to fetch hotel results')
      }

      const data = await response.json()
      console.log('Hotel search response:', data)
      
      if (data.status?.errors) {
        const error = data.status.errors[0]
        toast.error(error.errorMessage)
        setError(error.errorMessage)
        setLoading(false)
        return
      }

      setHotels(data.itineraries || [])
      
      // Store search data and session data
      localStorage.setItem('hotelSearchData', JSON.stringify(payload))
      setSearchInfo(payload)
      
      // Update context state with current search data
      setContextInfo({
        contextCity: payload.city_name,
        contextCountry: payload.country_name,
      })
      
      // Store session data
      if (data.status?.sessionId) {
        localStorage.setItem('hotelSessionId', data.status.sessionId)
        setSessionId(data.status.sessionId)
      }
      if (data.status?.nextToken) {
        localStorage.setItem('hotelNextToken', data.status.nextToken)
      }

      // Update URL to reflect the search parameters without page refresh
      const slugCity = payload.city_name?.toLowerCase().replace(/\s+/g, '-') || ''
      const countryParam = payload.country_name ? `?country=${encodeURIComponent(payload.country_name)}` : ''
      const newUrl = `/hotels/${slugCity}${countryParam}`
      
      // Only update URL if it's different from current URL
      const currentUrl = window.location.pathname + window.location.search
      if (currentUrl !== newUrl) {
        router.replace(newUrl, { scroll: false })
      }

      setHasSearched(true)
      // toast.success(`Found ${data.itineraries?.length || 0} hotels`)
      
    } catch (err) {
      console.error('Hotel search error:', err)
      const errorMessage = 'Failed to fetch hotel results. Please try again.'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [router])

  // Handle search from HotelForm component
  const handleSearch = useCallback((payload: any) => {
    fetchHotels(payload, false)
    setShowForm(false)
    setCurrentPage(1) // Reset to first page on new search
  }, [fetchHotels])

  // Initialize page with URL parameters
  useEffect(() => {
    const initializePage = async () => {
      const wishlistData = localStorage.getItem('hotelWishlist')
      const storedSession = localStorage.getItem('hotelSessionId')
      
      if (storedSession) setSessionId(storedSession)

      if (wishlistData) {
        try {
          setWishlist(JSON.parse(wishlistData))
        } catch (e) {
          console.error('Error parsing wishlist data', e)
        }
      }

      // Decode URL parameters
      const decodedCity = decodeUrlParam(initialCity)
      const decodedCountry = decodeUrlParam(initialCountry)

      // Check if we have valid URL parameters for a search
      if (decodedCity) {
        const storedSearchData = localStorage.getItem('hotelSearchData')
        let searchPayload: any = {}

        if (storedSearchData) {
          try {
            searchPayload = JSON.parse(storedSearchData)
            // Check if the stored search matches the URL parameters
            const storedCity = searchPayload.city_name?.toLowerCase()
            const urlCity = decodedCity.toLowerCase()
            
            if (storedCity !== urlCity) {
              // URL parameters differ from stored data, create new payload from URL
              searchPayload = {
                ...searchPayload,
                city_name: decodedCity,
                country_name: decodedCountry || searchPayload.country_name || 'cameroon',
              }
            }
          } catch (err) {
            // If stored data is invalid, create new payload from URL
            searchPayload = {
              city_name: decodedCity,
              country_name: decodedCountry || 'cameroon',
              checkin: new Date().toISOString().split('T')[0],
              checkout: new Date(Date.now() + 86400000).toISOString().split('T')[0], // +1 day
              occupancy: [{ adult: 2, child: 0 }],
              requiredCurrency: 'XAF',
            }
          }
        } else {
          // No stored data, create payload from URL parameters
          searchPayload = {
            city_name: decodedCity,
            country_name: decodedCountry || 'cameroon',
            checkin: new Date().toISOString().split('T')[0],
            checkout: new Date(Date.now() + 86400000).toISOString().split('T')[0], // +1 day
            occupancy: [{ adult: 2, child: 0 }],
            requiredCurrency: 'XAF',
          }
        }

        // Validate that we have required occupancy data
        if (!searchPayload.occupancy || !Array.isArray(searchPayload.occupancy) || searchPayload.occupancy.length === 0) {
          searchPayload.occupancy = [{ adult: 2, child: 0 }]
        }

        // Perform the search with URL parameters
        await fetchHotels(searchPayload, true)
        
      } else {
        // No URL parameters, check for stored search data
        const storedSearchData = localStorage.getItem('hotelSearchData')
        if (storedSearchData) {
          try {
            const searchPayload = JSON.parse(storedSearchData)
            setSearchInfo(searchPayload)
            setContextInfo({
              contextCity: searchPayload.city_name,
              contextCountry: searchPayload.country_name,
            })
            setHasSearched(true)
          } catch (err) {
            console.error('Error parsing stored search data', err)
          }
        }
        setLoading(false)
      }
    }

    initializePage()
  }, [initialCity, initialCountry]) // Only depend on URL params

  // Memoized toggleWishlist function
  const toggleWishlist = useCallback((hotel: any) => {
    setWishlist(prevWishlist => {
      const newWishlist = [...prevWishlist]
      const index = newWishlist.findIndex(
        (item) => item.hotelId === hotel.hotelId
      )

      if (index > -1) {
        newWishlist.splice(index, 1)
      } else {
        newWishlist.push(hotel)
      }

      localStorage.setItem('hotelWishlist', JSON.stringify(newWishlist))
      return newWishlist
    })
  }, [])

  // Memoized isInWishlist function
  const isInWishlist = useCallback((hotelId: string) => {
    return wishlist.some((item) => item.hotelId === hotelId)
  }, [wishlist])

  // Memoized handleBookHotel function
  const handleBookHotel = useCallback((hotel: any) => {
    setIsBooking(true)
    setHotelId(hotel.hotelId)
    const detailsUrl = buildDetailsHref(hotel)
    router.push(detailsUrl)
  }, [buildDetailsHref, router])

  // Memoized handleRedirectToDetailsPage function
  const handleRedirectToDetailsPage = useCallback((hotel: any) => {
    console.log('Hotel details:', hotel)
    const lat = hotel.latitude
    const long = hotel.longitude

    if (!lat || !long || lat === '' || long === '') {
      toast.error('No location set for this hotel')
      return
    }

    const detailsUrl = buildDetailsHref(hotel)
    router.push(detailsUrl)
  }, [buildDetailsHref, router])

  // Filter and sort hotels - memoized
  const filteredHotels = useCallback(() => {
    return hotels
      .filter((hotel) => {
        const price = isNaN(parseFloat(hotel.total)) ? 0 : parseFloat(hotel.total)
        const rating = hotel.hotelRating
        const name = hotel.hotelName || ''

        return (
          price >= filters.minPrice &&
          price <= filters.maxPrice &&
          rating >= filters.rating &&
          (filters.facilities.length === 0 ||
            (Array.isArray(hotel.facilities) &&
              filters.facilities.some((facility: string) =>
                (hotel.facilities || []).includes(facility)
              ))) &&
          name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'priceLow':
            return parseFloat(a.total) - parseFloat(b.total)
          case 'priceHigh':
            return parseFloat(b.total) - parseFloat(a.total)
          case 'rating':
            return b.hotelRating - a.hotelRating
          case 'name':
            return a.hotelName.localeCompare(b.hotelName)
          default:
            return 0
        }
      })
  }, [hotels, filters, searchQuery, sortBy])

  const currentFilteredHotels = filteredHotels()
  
  // Pagination
  const indexOfLastHotel = currentPage * hotelsPerPage
  const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage
  const currentHotels = currentFilteredHotels.slice(indexOfFirstHotel, indexOfLastHotel)
  const totalPages = Math.ceil(currentFilteredHotels.length / hotelsPerPage)

  const paginate = useCallback((pageNumber: number) => setCurrentPage(pageNumber), [])

  // Toggle filter
  const toggleFilter = useCallback((filterId: string) => {
    setFilters((prev) => {
      if (prev.facilities.includes(filterId)) {
        return {
          ...prev,
          facilities: prev.facilities.filter((f) => f !== filterId),
        }
      } else {
        return {
          ...prev,
          facilities: [...prev.facilities, filterId],
        }
      }
    })
  }, [])

  const slugCity = contextInfo.contextCity?.toLowerCase().replace(/\s+/g, '-')

  return (
    <>
      <StructuredData data={organizationSchema} />
      {/* BreadcrumbList JSON-LD */}
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://globalbushtravel.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: contextInfo.contextCity,
              item: `https://globalbushtravel.com/hotels/${encodeURIComponent(slugCity || '')}`,
            },
          ],
        }}
      />
      
      {/* Rest of your JSX remains the same */}
      <div className="container mx-auto px-4 py-6">
        <Breadcrumb className="mb-4" />

        {/* Enhanced Search Summary Bar */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-sm border border-blue-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            {/* Left Section - Main Content */}
            <div className="flex-1 space-y-4">
              {/* Main Heading with SEO focus */}
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                  {contextInfo.contextCity ? (
                    <>
                      Cheap Hotels in{' '}
                      <span className="text-blue-600">
                        {contextInfo.contextCity.toUpperCase()}
                      </span>
                      <span className="block text-lg text-green-600 font-semibold mt-1">
                        {currentFilteredHotels.length}+ Properties Available
                      </span>
                    </>
                  ) : (
                    <>
                      Find Your Perfect Stay
                      <span className="block text-lg text-gray-600 font-normal mt-1">
                        Compare {currentFilteredHotels.length}+ hotels worldwide
                      </span>
                    </>
                  )}
                </h1>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-3 mb-3">
                  <div className="flex items-center bg-white px-3 py-1 rounded-full shadow-sm border">
                    <MdStar className="text-yellow-400 mr-1" size={16} />
                    <span className="text-xs font-medium text-gray-700">
                      Best Price Guarantee
                    </span>
                  </div>
                  <div className="flex items-center bg-white px-3 py-1 rounded-full shadow-sm border">
                    <MdThumbUp className="text-green-500 mr-1" size={16} />
                    <span className="text-xs font-medium text-gray-700">
                      24/7 Support
                    </span>
                  </div>
                  <div className="flex items-center bg-white px-3 py-1 rounded-full shadow-sm border">
                    <MdFavorite className="text-red-400 mr-1" size={16} />
                    <span className="text-xs font-medium text-gray-700">
                      Free Cancellation
                    </span>
                  </div>
                </div>
              </div>

              {/* Search Details Grid */}
              {searchInfo && (
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-blue-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    {/* Location */}
                    <div className="flex items-start space-x-2">
                      <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                        <MdLocationOn className="text-blue-600" size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Location</p>
                        <p className="text-gray-700">
                          {searchInfo.city_name}, {searchInfo.country_name}
                        </p>
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="flex items-start space-x-2">
                      <div className="bg-green-100 p-2 rounded-lg mt-0.5">
                        <MdEvent className="text-green-600" size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Dates</p>
                        <p className="text-gray-700">
                          {new Date(searchInfo.checkin).toLocaleDateString(
                            'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                            }
                          )}{' '}
                          -{' '}
                          {new Date(searchInfo.checkout).toLocaleDateString(
                            'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                            }
                          )}
                        </p>
                        <p className="text-xs text-gray-500">
                          {Math.ceil(
                            (new Date(searchInfo.checkout).getTime() -
                              new Date(searchInfo.checkin).getTime()) /
                              (1000 * 60 * 60 * 24)
                          )}{' '}
                          nights
                        </p>
                      </div>
                    </div>

                    {/* Guests */}
                    <div className="flex items-start space-x-2">
                      <div className="bg-purple-100 p-2 rounded-lg mt-0.5">
                        <MdPeople className="text-purple-600" size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Guests</p>
                        <p className="text-gray-700">
                          {searchInfo.occupancy.reduce(
                            (total: number, room: any) => total + room.adult,
                            0
                          )}{' '}
                          Adults
                          {searchInfo.occupancy.reduce(
                            (total: number, room: any) => total + room.child,
                            0
                          ) > 0 &&
                            `, ${searchInfo.occupancy.reduce((total: number, room: any) => total + room.child, 0)} Children`}
                        </p>
                        <p className="text-xs text-gray-500">
                          {searchInfo.occupancy.length} Room
                          {searchInfo.occupancy.length > 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>

                    {/* Currency */}
                    <div className="flex items-start space-x-2">
                      <div className="bg-orange-100 p-2 rounded-lg mt-0.5">
                        <MdAttachMoney className="text-orange-600" size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Currency</p>
                        <p className="text-gray-700">
                          {searchInfo.requiredCurrency}
                        </p>
                        <p className="text-xs text-gray-500">
                          All prices included
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SEO-Rich City Description */}
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                    <MdInfo className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      Travel Tips for{' '}
                      {searchInfo?.city_name || 'Your Destination'}
                      <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        Local Guide
                      </span>
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {searchInfo?.city_name ? (
                        <>
                          <strong>{searchInfo.city_name}</strong> offers
                          excellent accommodation options ranging from
                          budget-friendly hostels to luxury resorts. The city
                          center provides easy access to major attractions,
                          while suburban areas offer quieter stays. Peak season
                          typically runs from December to March, so booking in
                          advance is recommended for the best rates and
                          availability.
                        </>
                      ) : (
                        <>
                          Discover amazing deals on hotels worldwide. Compare
                          prices, read genuine guest reviews, and find the
                          perfect accommodation for your travel needs. Most
                          hotels offer free cancellation and best price
                          guarantees when you book through our platform.
                        </>
                      )}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                        🏙️ City Center
                      </span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                        🚇 Transport Links
                      </span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                        💰 Best Deals
                      </span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                        ⭐ Verified Reviews
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Action Buttons */}
            <div className="flex flex-col gap-3 w-full lg:w-auto">
              {/* Wishlist Button */}
              <button
                onClick={() => setShowWishlist(true)}
                className="group relative bg-white border-2 border-red-200 text-red-700 px-6 py-3 rounded-xl hover:bg-red-50 hover:border-red-300 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center lg:justify-start"
              >
                <div className="flex items-center space-x-2">
                  <MdFavorite
                    className="text-red-500 group-hover:scale-110 transition-transform"
                    size={20}
                  />
                  <span className="font-semibold">Wishlist</span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold min-w-6">
                    {wishlist.length}
                  </span>
                </div>
              </button>

              {/* Modify Search Button - Mobile Only */}
              <button
                onClick={() => setShowForm(!showForm)}
                className="lg:hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold flex items-center justify-center space-x-2"
              >
                <MdSearch size={20} />
                <span>{showForm ? 'Hide Search' : 'Modify Search'}</span>
              </button>

              {/* Quick Actions for Desktop */}
              <div className="hidden lg:flex flex-col gap-2">
                <div className="text-xs text-gray-600 font-medium text-center mb-1">
                  Quick Actions
                </div>
                <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                  Save Search
                </button>
                <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                  Share Results
                </button>
              </div>
            </div>
          </div>

          {/* Results Count & Sorting Quick View - Mobile */}
          <div className="lg:hidden mt-4 pt-4 border-t border-blue-200">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-700">
                <strong>{currentFilteredHotels.length}</strong> properties found
              </div>
              <div className="text-sm text-blue-600 font-medium">
                Sorted by:{' '}
                {sortBy === 'recommended'
                  ? 'Top Picks'
                  : sortBy === 'priceLow'
                    ? 'Price (Low)'
                    : sortBy === 'priceHigh'
                      ? 'Price (High)'
                      : sortBy === 'rating'
                        ? 'Rating'
                        : 'Name'}
              </div>
            </div>
          </div>
        </div>

        {/* Search Form */}
        {/* desktop view */}
        <div className="hidden md:block bg-white rounded-lg shadow-md mb-6 p-6">
          <HotelForm
            onSearch={handleSearch}
            redirect={false}
            // initialSearchData={searchInfo}
          />
        </div>
        {/* mobile */}
        {showForm && (
          <div className="block md:hidden bg-white rounded-lg shadow-md mb-6 p-6">
            <HotelForm
              onSearch={handleSearch}
              redirect={false}
              // initialSearchData={searchInfo}
            />
          </div>
        )}

        {/* Rest of your component remains the same */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 sticky top-4">
              <div className="flex justify-between items-center mb-5">
                <h2 className="font-semibold text-lg">Filter by:</h2>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden text-blue-600"
                >
                  {showFilters ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="relative mb-4">
                <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by hotel name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full p-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>

              <div
                className={`${
                  showFilters ? 'block' : 'hidden'
                } lg:block space-y-6`}
              >
                {/* Popular filters */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">
                    Popular filters
                  </h3>
                  <div className="space-y-2">
                    {popularFilters.map((filter) => (
                      <label
                        key={filter.id}
                        className="flex items-center justify-between cursor-pointer p-2 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.facilities.includes(filter.id)}
                            onChange={() => toggleFilter(filter.id)}
                            className="mr-2 h-4 w-4 text-blue-600 rounded"
                          />
                          <span className="mr-2 text-gray-600">
                            {filter.icon}
                          </span>
                          <span>{filter.name}</span>
                        </div>
                        <span className="text-gray-500 text-sm">
                          {filter.count}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Property type */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">
                    Property type
                  </h3>
                  <div className="space-y-2">
                    {propertyTypes.map((type) => (
                      <label
                        key={type.id}
                        className="flex items-center justify-between cursor-pointer p-2 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.facilities.includes(type.id)}
                            onChange={() => toggleFilter(type.id)}
                            className="mr-2 h-4 w-4 text-blue-600 rounded"
                          />
                          <span>{type.name}</span>
                        </div>
                        <span className="text-gray-500 text-sm">
                          {type.count}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price range */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">
                    Price range (per night)
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          minPrice: parseInt(e.target.value) || 0,
                        })
                      }
                      className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          maxPrice: parseInt(e.target.value) || 10000,
                        })
                      }
                      className="w-full p-2 border border-gray-300 rounded text-sm"
                    />
                  </div>
                </div>

                {/* Star rating */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">
                    Star rating
                  </h3>
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <label
                        key={stars}
                        className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50"
                      >
                        <input
                          type="checkbox"
                          checked={filters.rating === stars}
                          onChange={() =>
                            setFilters({
                              ...filters,
                              rating: filters.rating === stars ? 0 : stars,
                            })
                          }
                          className="mr-2 h-4 w-4 text-blue-600 rounded"
                        />
                        <div className="flex items-center mr-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <MdStar
                              key={i}
                              className={
                                i < stars ? 'text-yellow-400' : 'text-gray-300'
                              }
                              size={16}
                            />
                          ))}
                        </div>
                        <span>{stars} stars</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Sorting and results count */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <span className="text-gray-600 text-sm mb-2 sm:mb-0">
                  {currentFilteredHotels.length} properties found
                </span>
                <div className="flex items-center">
                  <span className="text-gray-600 text-sm mr-2">Sort by:</span>
                  <select
                    aria-label="Sort hotels"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded py-1 px-2 text-sm"
                  >
                    <option value="recommended">Our top picks</option>
                    <option value="priceLow">Price (low to high)</option>
                    <option value="priceHigh">Price (high to low)</option>
                    <option value="rating">Rating</option>
                    <option value="name">Name (A-Z)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center h-64 bg-white rounded-lg shadow-sm">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded mb-6">
                <div className="flex">
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Results Grid */}
            {!loading && !error && (
              <>
                {currentHotels.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                    <MdHotel className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-lg font-medium text-gray-900">
                      No hotels found
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Try adjusting your search or filter criteria.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {currentHotels.map((hotel, idx) => (
                      <div
                        key={hotel.hotelId || idx}
                        className="bg-gradient-to-br from-gray-50 via-white to-gray-100 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:scale-[1.01] transition-transform overflow-hidden relative"
                      >
                        <div className="flex flex-col md:flex-row">
                          {/* Hotel Image */}
                          <div className="md:w-1/3 relative">
                            {/* Wishlist */}
                            <button
                              onClick={() => toggleWishlist(hotel)}
                              className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-red-50 transition-colors"
                            >
                              {isInWishlist(hotel.hotelId) ? (
                                <MdFavorite className="text-red-500 text-xl" />
                              ) : (
                                <MdFavoriteBorder className="text-gray-500 text-xl" />
                              )}
                            </button>

                            <Image
                              src={
                                hotel.thumbNailUrl ?? '/placeholder-hotel.jpg'
                              }
                              alt={`Hotel ${hotel.hotelName} in ${searchInfo?.city_name?.toUpperCase()}`}
                              width={400}
                              height={450}
                              className="w-full h-full object-cover rounded-xl"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                if (target.src !== '/placeholder-hotel.jpg') {
                                  target.src = '/placeholder-hotel.jpg'
                                }
                              }}
                              loading="lazy"
                            />
                          </div>

                          {/* Hotel Info */}
                          <div className="md:w-2/3 p-4 flex flex-col justify-between">
                            <div className="flex-1 space-y-3">
                              {/* Hotel Name + Rating */}
                              <div className="flex justify-between items-start">
                                <h3 className="font-semibold text-lg text-gray-900 leading-snug">
                                  <a
                                    href={buildDetailsHref(hotel)}
                                    className="hover:underline focus:underline"
                                  >
                                    {hotel.hotelName}
                                  </a>
                                </h3>
                                <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                                  {hotel.hotelRating >= 4 && (
                                    <MdThumbUp className="mr-1 h-4 w-4" />
                                  )}
                                  <span>★ {hotel.hotelRating || 0}</span>
                                </div>
                              </div>

                              {/* Hotel Meta Info */}
                              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-700">
                                <div className="flex items-center gap-1">
                                  <MdLocationOn className="text-blue-500" />
                                  <span className="truncate">
                                    {hotel.address}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MdEmail className="text-blue-500" />
                                  <span>{hotel.email}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MdPhone className="text-blue-500" />
                                  <span>{hotel.phone}</span>
                                </div>
                                <button
                                  onClick={() =>
                                    handleRedirectToDetailsPage(hotel)
                                  }
                                  className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition text-xs"
                                >
                                  <MdMap />
                                  Map
                                </button>
                              </div>

                              {/* Facilities */}
                              <div>
                                <p className="text-[11px] text-gray-500 mb-1 uppercase tracking-wide">
                                  Top Facilities
                                </p>
                                {hotel.facilities &&
                                hotel.facilities.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {hotel.facilities
                                      .slice(0, 3)
                                      .map((facility: string, i: number) => (
                                        <span
                                          key={i}
                                          className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 text-[11px] px-2 py-0.5 rounded-full hover:from-blue-50 hover:to-blue-100 transition"
                                        >
                                          {facility}
                                        </span>
                                      ))}
                                  </div>
                                ) : (
                                  <p className="text-gray-400 italic text-xs">
                                    No facilities
                                  </p>
                                )}
                              </div>

                              {/* Price + Action */}
                              <div className="flex justify-between items-center pt-3 border-t border-gray-200 mt-3">
                                <div className="space-y-1">
                                  <div className="text-xl font-bold text-gray-900">
                                    {parseFloat(hotel.total).toLocaleString()}{' '}
                                    {hotel.currency}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    Taxes & fees included
                                  </div>
                                  {hotel.fareType ? (
                                    <div
                                      className={`inline-flex items-center gap-2 px-2 py-0.5 text-[11px] font-medium rounded-full ${
                                        hotel.fareType === 'Refundable'
                                          ? 'bg-green-100 text-green-700 border border-green-200'
                                          : 'bg-red-100 text-red-700 border border-red-200'
                                      }`}
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                      {hotel.fareType}
                                    </div>
                                  ) : (
                                    <span className="text-[11px] text-gray-400 italic">
                                      No fare type
                                    </span>
                                  )}
                                </div>
                                <button
                                  onClick={() => handleBookHotel(hotel)}
                                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                                  disabled={isBooking}
                                >
                                  {isBooking && hotel.hotelId === hotelId
                                    ? 'Checking...'
                                    : 'See availabilty'}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Pagination controls - bottom */}
                {totalPages > 1 && (
                  <div className="flex justify-center mt-8">
                    <div className="flex items-center gap-1 bg-white rounded-lg shadow-sm p-4">
                      <button
                        onClick={() => paginate(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50 text-sm"
                      >
                        Previous
                      </button>

                      {Array.from(
                        { length: Math.min(5, totalPages) },
                        (_, i) => {
                          const pageNum = i + 1
                          return (
                            <button
                              key={pageNum}
                              onClick={() => paginate(pageNum)}
                              className={`w-8 h-8 rounded text-sm ${
                                currentPage === pageNum
                                  ? 'bg-blue-600 text-white'
                                  : 'border border-gray-300'
                              }`}
                            >
                              {pageNum}
                            </button>
                          )
                        }
                      )}

                      {totalPages > 5 && <span className="px-2">...</span>}

                      <button
                        onClick={() =>
                          paginate(Math.min(totalPages, currentPage + 1))
                        }
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50 text-sm"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Hotel Detail Modal */}
      {selectedHotel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">{selectedHotel.hotelName}</h2>
              <button
                onClick={() => {
                  setSelectedHotel(null)
                  setShowMap(false)
                }}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close hotel details"
                title="Close"
              >
                <MdClose size={24} />
              </button>
            </div>

            <div className="p-6">
              {showMap ? (
                <div className="h-96 mb-6">
                  <div className="w-full h-full flex items-center justify-center text-gray-600 border rounded">
                    Map unavailable
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <img
                        src={
                          selectedHotel.thumbNailUrl || '/placeholder-hotel.jpg'
                        }
                        alt={selectedHotel.hotelName}
                        className="w-full h-64 object-cover rounded-lg"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = '/placeholder-hotel.jpg'
                        }}
                      />
                    </div>

                    <div>
                      <div className="flex items-center mb-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <MdStar
                            key={i}
                            className={
                              i < selectedHotel.hotelRating
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                        {selectedHotel.hotelRating >= 4 && (
                          <MdThumbUp className="ml-2 text-green-500" />
                        )}
                        <span className="ml-2 text-gray-600">
                          ({selectedHotel.hotelRating} stars)
                        </span>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center text-gray-700 mb-2">
                          <MdLocationOn className="mr-2" />
                          <span>{selectedHotel.address}</span>
                        </div>
                        <div className="text-gray-700">
                          {selectedHotel.city}, {selectedHotel.country}{' '}
                          {selectedHotel.postalCode &&
                            `, ${selectedHotel.postalCode}`}
                        </div>
                      </div>

                      {selectedHotel.phone && (
                        <div className="mb-2">
                          <span className="font-medium">Phone: </span>
                          {selectedHotel.phone}
                        </div>
                      )}

                      {selectedHotel.email && (
                        <div className="mb-4">
                          <span className="font-medium">Email: </span>
                          {selectedHotel.email}
                        </div>
                      )}

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-xl font-bold text-blue-700 mb-1">
                          {parseFloat(selectedHotel.total).toLocaleString()}{' '}
                          {selectedHotel.currency}
                        </div>
                        <div className="text-sm text-blue-600">
                          Total for your stay
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          {selectedHotel.fareType}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">Facilities</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {selectedHotel.facilities &&
                      selectedHotel.facilities.length > 0 ? (
                        selectedHotel.facilities.map(
                          (facility: string, i: number) => (
                            <div
                              key={i}
                              className="flex items-center bg-gray-100 px-3 py-2 rounded"
                            >
                              <span className="text-sm">{facility}</span>
                            </div>
                          )
                        )
                      ) : (
                        <p className="text-gray-500 italic">
                          No facilities available
                        </p>
                      )}
                    </div>
                  </div>

                  {selectedHotel.perNightArray &&
                    selectedHotel.perNightArray.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold mb-3">
                          Price Breakdown
                        </h3>
                        <div className="border rounded-lg overflow-hidden">
                          <table className="w-full">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-2 text-left">Night</th>
                                <th className="px-4 py-2 text-right">Price</th>
                              </tr>
                            </thead>
                            <tbody>
                              {selectedHotel.perNightArray.map(
                                (night: any, i: number) => (
                                  <tr
                                    key={i}
                                    className={
                                      i % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                    }
                                  >
                                    <td className="px-4 py-2">
                                      Night {night.nightIndex}
                                    </td>
                                    <td className="px-4 py-2 text-right">
                                      {parseFloat(night.price).toLocaleString()}{' '}
                                      {night.currency}
                                    </td>
                                  </tr>
                                )
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                </>
              )}

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => {
                    setSelectedHotel(null)
                    setShowMap(false)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => handleBookHotel(selectedHotel)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  disabled={isBooking}
                >
                  {isBooking ? 'Checking...' : 'See Availability'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {showWishlist && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">Your Wishlist</h2>
              <button
                onClick={() => setShowWishlist(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close wishlist"
                title="Close"
              >
                <MdClose size={24} />
              </button>
            </div>

            <div className="p-6">
              {wishlist.length === 0 ? (
                <div className="text-center py-12">
                  <MdFavoriteBorder className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-lg font-medium text-gray-900">
                    Your wishlist is empty
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Start adding hotels to your wishlist by clicking the heart
                    icon.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {wishlist.map((hotel: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center border-b border-gray-200 pb-4 last:border-b-0"
                    >
                      <img
                        src={hotel.thumbNailUrl || '/placeholder-hotel.jpg'}
                        alt={hotel.hotelName}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="ml-4 flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {hotel.hotelName}
                        </h3>
                        <p className="text-sm text-gray-600">{hotel.address}</p>
                        <div className="flex items-center mt-1">
                          {Array.from({ length: 5 }).map((_, i: number) => (
                            <MdStar
                              key={i}
                              className={
                                i < hotel.hotelRating
                                  ? 'text-yellow-400'
                                  : 'text-gray-300'
                              }
                              size={16}
                            />
                          ))}
                          <span className="ml-1 text-sm text-gray-600">
                            ({hotel.hotelRating})
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleWishlist(hotel)}
                        className="text-red-500 hover:text-red-700"
                        aria-label="Remove from wishlist"
                        title="Remove"
                      >
                        <MdClose size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}