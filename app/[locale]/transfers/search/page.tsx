'use client'
import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Breadcrumb } from '@/components/breadcrumb'
import {
  StructuredData,
  organizationSchema,
} from '@/components/structured-data'
import { ErrorDisplay } from '@/components/ui/error-display'
import {
  Filter,
  ChevronDown,
  Star,
  X,
  Clock,
  Users,
  Luggage,
  Shield,
  CreditCard,
  Car,
  MapPin,
  Calendar,
  Baby,
  Search,
  RefreshCw,
  Info,
  Route,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react'
import { TransferDetailsModal } from '@/components/transfers/transfer-details-modal'

// Helper functions
const formatCurrency = (amount, currency) => {
  if (!amount || isNaN(amount)) return 'Price not available'

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      minimumFractionDigits: 2,
    }).format(amount)
  } catch (error) {
    return `${amount} ${currency || ''}`
  }
}

const formatTime = (minutes) => {
  if (!minutes || isNaN(minutes)) return 'N/A'
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
}

const formatDate = (dateString) => {
  if (!dateString) return 'Date not specified'

  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch (error) {
    return dateString
  }
}

// Extract unique vehicle types from products
const extractVehicleTypes = (products) => {
  if (!products || !Array.isArray(products)) return []
  return [
    ...new Set(products.map((p) => p.general?.productType).filter(Boolean)),
  ]
}

// Price ranges based on actual data
const getPriceRanges = (products) => {
  if (!products || !Array.isArray(products)) return []

  const prices = products
    .map((p) => parseFloat(p.pricing?.price))
    .filter((price) => !isNaN(price))

  if (prices.length === 0) return []

  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  const ranges = [
    {
      id: 'low',
      label: `Under ${formatCurrency(maxPrice * 0.33, products[0]?.pricing?.currency)}`,
      min: 0,
      max: maxPrice * 0.33,
    },
    {
      id: 'medium',
      label: `${formatCurrency(maxPrice * 0.33, products[0]?.pricing?.currency)} - ${formatCurrency(maxPrice * 0.66, products[0]?.pricing?.currency)}`,
      min: maxPrice * 0.33,
      max: maxPrice * 0.66,
    },
    {
      id: 'high',
      label: `Over ${formatCurrency(maxPrice * 0.66, products[0]?.pricing?.currency)}`,
      min: maxPrice * 0.66,
      max: Infinity,
    },
  ]

  return ranges
}

// Available ratings
const availableRatings = [4, 3, 2, 1]

// Function to sanitize product for display (hide sensitive info)
const sanitizeProduct = (product) => {
  const sanitized = { ...product }

  // Remove sensitive information
  if (sanitized.general) {
    const { productId, bookingTypeId, supplierId, ...safeGeneral } =
      sanitized.general
    sanitized.general = safeGeneral
    // Keep a safe reference for internal use
    sanitized.general.safeProductRef = btoa(`${Date.now()}-${Math.random()}`)
  }

  return sanitized
}

// Skeleton loader component to avoid key issues
const SkeletonLoader = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="mb-6">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
      </div>

      {/* Skeleton Loader for Header Section */}
      <div className="mb-8 bg-white rounded-2xl p-6 shadow-lg animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-1/5"></div>
      </div>

      {/* Skeleton Loader for Results Section */}
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div
            key={`skeleton-${index}`}
            className="bg-white rounded-2xl shadow-lg p-6 animate-pulse"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/4 h-32 bg-gray-300 rounded"></div>
              <div className="md:w-2/4 flex-1 space-y-4">
                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3"></div>
              </div>
              <div className="md:w-1/4 space-y-2">
                <div className="h-6 bg-gray-300 rounded w-1/2 ml-auto"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3 ml-auto"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const TransfersPage = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('recommended')
  const [filters, setFilters] = useState({
    vehicleTypes: [],
    priceRanges: [],
    ratings: [],
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [globalSessionId, setGlobalSessionId] = useState('')
  const [transferType, setTransferType] = useState('')
  // checking the transfer type
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const searchPayload = JSON.parse(
          localStorage.getItem('transferSearchPayload') || '{}'
        )

        if (!searchPayload || Object.keys(searchPayload).length === 0) {
          throw new Error(
            'No search criteria found. Please start a new search.'
          )
        }

        const response = await fetch('/api/transfers/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(searchPayload),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(
            errorData.message ||
              errorData.error ||
              `Server error: ${response.status}`
          )
        }

        const result = await response.json()
        console.log(result)
        const {
          travelling,
          adults,
          children,
          infants,
          resultCount,
          ...accomodationDetails
        } = result.searchResult
        /**
         * store that info in the localStorage as accomodation details
         * */
        console.log('accomodationDetails => ', accomodationDetails)
        localStorage.setItem(
          'accomodationDetails',
          JSON.stringify(accomodationDetails)
        )
        // Hide sensitive information from the response
        const { sessionId, ...sanitizedData } = result
        console.log('sessionId => ', sessionId)
        setGlobalSessionId(sessionId)
        setData(sanitizedData)
        setError(null)
      } catch (err) {
        setError(err.message)
        console.error('Fetch error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const toggleFilter = (category, value) => {
    setFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value],
    }))
  }

  const clearAllFilters = () => {
    setFilters({
      vehicleTypes: [],
      priceRanges: [],
      ratings: [],
    })
    setSearchQuery('')
  }
  const handleRedirectBooking = (product) => {
    console.log('----activated----')
    console.log('Booking Parameters:', globalSessionId)

    if (!globalSessionId) {
      alert('Missing booking information. Please try again.')
      return
    }
    localStorage.setItem('transfersProduct', JSON.stringify(product))
    console.log('product chosen', product)
    const params = new URLSearchParams({
      session_id: globalSessionId,
    })
    router.push(`/transfers/booking?${params.toString()}`)
  }
  // Process and filter products
  const processedProducts = useMemo(() => {
    if (!data?.travelling?.products) return []

    let products = data.travelling.products

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      products = products.filter(
        (product) =>
          product.general?.productType?.toLowerCase().includes(query) ||
          product.general?.transferCompany?.toLowerCase().includes(query) ||
          product.general?.description?.toLowerCase().includes(query)
      )
    }

    // Apply vehicle type filter
    if (filters.vehicleTypes.length > 0) {
      products = products.filter((product) =>
        filters.vehicleTypes.includes(product.general?.productType || '')
      )
    }

    // Apply price range filter
    if (filters.priceRanges.length > 0) {
      const priceRanges = getPriceRanges(data.travelling.products)
      products = products.filter((product) => {
        const price = parseFloat(product.pricing?.price || 0)
        return filters.priceRanges.some((rangeId) => {
          const range = priceRanges.find((r) => r.id === rangeId)
          return range && price >= range.min && price <= range.max
        })
      })
    }

    // Apply rating filter
    if (filters.ratings.length > 0) {
      products = products.filter((product) => {
        const rating = parseFloat(product.general?.rating || 0)
        return filters.ratings.some(
          (minRating) => rating >= parseFloat(minRating)
        )
      })
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        return [...products].sort(
          (a, b) =>
            parseFloat(a.pricing?.price || 0) -
            parseFloat(b.pricing?.price || 0)
        )
      case 'price-high':
        return [...products].sort(
          (a, b) =>
            parseFloat(b.pricing?.price || 0) -
            parseFloat(a.pricing?.price || 0)
        )
      case 'duration':
        return [...products].sort(
          (a, b) =>
            parseInt(a.general?.transferTime || 0) -
            parseInt(b.general?.transferTime || 0)
        )
      case 'rating':
        return [...products].sort(
          (a, b) =>
            parseFloat(b.general?.rating || 0) -
            parseFloat(a.general?.rating || 0)
        )
      case 'recommended':
      default:
        return products
    }
  }, [data, filters, sortBy, searchQuery])

  const vehicleTypes = useMemo(
    () => extractVehicleTypes(data?.travelling?.products),
    [data]
  )

  const priceRanges = useMemo(
    () => getPriceRanges(data?.travelling?.products),
    [data]
  )

  if (loading) {
    return <SkeletonLoader />
  }

  if (error) {
    return (
      <>
      <Breadcrumb className="mt-4 mb-4"/>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <Car className="h-16 w-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Error Loading Transfers
            </h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => router.push("/?tab=transfers")}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Go Back
              </button>
              <button
                onClick={() => router.push("/?tab=transfers")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>

      </>
    )
  }

  if (
    !data ||
    !data.travelling?.products ||
    data.travelling.products.length === 0
  ) {
    return (
      <>
      <Breadcrumb className="mt-4 mb-4"/>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No transfers available
            </h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any transfer options matching your search
              criteria.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => window.history.back()}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Modify Search
              </button>
              <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
      </>
    )
  }

  return (
    <>
      <Breadcrumb className="mt-4 mb-4"/>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Header Section */}
          <div className="mb-8 bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  Airport Transfers
                </h1>

                <div className="flex flex-wrap items-center gap-2 text-gray-600 mb-3">
                  <div className="flex items-center bg-blue-100 px-3 py-1 rounded-full text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="font-medium">
                      {data.searchResult?.originName || 'Unknown origin'}
                    </span>
                  </div>
                  <div className="text-gray-400">→</div>
                  <div className="flex items-center bg-green-100 px-3 py-1 rounded-full text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="font-medium">
                      {data.searchResult?.endName || 'Unknown destination'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  {data.searchResult?.travelling && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(data.searchResult.travelling)}
                    </div>
                  )}
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {data.searchResult?.adults || 0} Adults
                  </div>
                  {parseInt(data.searchResult?.children || 0) > 0 && (
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {data.searchResult.children} Children
                    </div>
                  )}
                  {parseInt(data.searchResult?.infants || 0) > 0 && (
                    <div className="flex items-center">
                      <Baby className="h-4 w-4 mr-1" />
                      {data.searchResult.infants} Infants
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg min-w-max">
                <p className="text-sm text-blue-700 font-medium">
                  {processedProducts.length} of{' '}
                  {data.searchResult?.resultCount ||
                    data.travelling.products.length}{' '}
                  options
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <div
              className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden'} lg:block`}
            >
              <div className="bg-white rounded-2xl shadow-lg p-5 sticky top-6">
                <div className="flex justify-between items-center mb-5">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Filter className="mr-2 h-5 w-5" />
                    Filters
                  </h2>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-gray-400 hover:text-gray-600"
                    title="Close Filters"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Search Filter */}
                <div className="mb-6">
                  <h3 className="font-medium text-gray-900 mb-3">Search</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search transfers..."
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Vehicle Type Filter */}
                {vehicleTypes.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-medium text-gray-900 mb-3">
                      Vehicle Type
                    </h3>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {vehicleTypes.map((type) => (
                        <label
                          key={`vehicle-${type}`}
                          className="flex items-center"
                        >
                          <input
                            type="checkbox"
                            checked={filters.vehicleTypes.includes(type)}
                            onChange={() => toggleFilter('vehicleTypes', type)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-gray-700">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price Range Filter */}
                {priceRanges.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-medium text-gray-900 mb-3">
                      Price Range
                    </h3>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <label
                          key={`price-${range.id}`}
                          className="flex items-center"
                        >
                          <input
                            type="checkbox"
                            checked={filters.priceRanges.includes(range.id)}
                            onChange={() =>
                              toggleFilter('priceRanges', range.id)
                            }
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-gray-700">
                            {range.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Rating Filter */}
                <div className="mb-6">
                  <h3 className="font-medium text-gray-900 mb-3">
                    Minimum Rating
                  </h3>
                  <div className="space-y-2">
                    {availableRatings.map((rating) => (
                      <label
                        key={`rating-${rating}`}
                        className="flex items-center"
                      >
                        <input
                          type="checkbox"
                          checked={filters.ratings.includes(rating.toString())}
                          onChange={() =>
                            toggleFilter('ratings', rating.toString())
                          }
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-gray-700 flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={`star-${rating}-${i}`}
                              className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                            />
                          ))}
                          <span className="ml-1">& up</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={clearAllFilters}
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>

            {/* Results Section */}
            <div className="lg:w-3/4">
              {/* Sort and Filter Bar */}
              <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowFilters(true)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    title="Show Filters"
                  >
                    <Filter className="h-4 w-4" />
                    Filters
                  </button>
                  <p className="text-gray-600 text-sm">
                    Showing {processedProducts.length} results
                    {searchQuery && ` for "${searchQuery}"`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm hidden sm:block">
                    Sort by:
                  </span>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="pl-3 pr-8 py-2 border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      title="Sort Options"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="duration">Duration</option>
                      <option value="rating">Rating</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Transfer Options */}
              <div className="space-y-4">
                {processedProducts.map((product, index) => (
                  <div
                    key={product.general?.safeProductRef || `product-${index}`}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:shadow-xl"
                  >
                    <div className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Vehicle Image */}
                        <div className="md:w-1/4">
                          <div className="relative rounded-lg overflow-hidden bg-gray-200 aspect-video">
                            <img
                              src={
                                product.general?.vehicleImage ||
                                'https://via.placeholder.com/300x200?text=Vehicle+Image'
                              }
                              alt={product.general?.productType || 'Vehicle'}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src =
                                  'https://via.placeholder.com/300x200?text=Vehicle+Image'
                              }}
                            />
                            {product.general?.rating && (
                              <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded-full flex items-center gap-1 text-xs font-semibold shadow-sm">
                                <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                                {product.general.rating}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Product Details */}
                        <div className="md:w-2/4 flex-1">
                          <div className="mb-3">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-xl font-semibold text-gray-900">
                                {product.general?.productType ||
                                  'Unknown Vehicle Type'}
                              </h3>
                              {product.general?.companyLogo && (
                                <img
                                  src={product.general.companyLogo}
                                  alt={
                                    product.general?.transferCompany ||
                                    'Company'
                                  }
                                  className="w-8 h-8 object-contain rounded"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.style.display = 'none'
                                  }}
                                />
                              )}
                            </div>
                            <p className="text-gray-600 text-sm mb-2">
                              {product.general?.description ||
                                'Comfortable transfer service'}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="h-4 w-4 mr-2 text-blue-500 flex-shrink-0" />
                              {formatTime(
                                parseInt(product.general?.transferTime || 0)
                              )}{' '}
                              transfer
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Users className="h-4 w-4 mr-2 text-blue-500 flex-shrink-0" />
                              {product.general?.minPax} -{' '}
                              {product.general?.maxPax || '4'} passengers
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Luggage className="h-4 w-4 mr-2 text-blue-500 flex-shrink-0" />
                              {product.general?.luggage || '2'} large +{' '}
                              {product.general?.smallBagAllowance || '2'} small
                              bags
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Route className="h-4 w-4 mr-2 text-blue-500 flex-shrink-0" />
                              {product.general?.maxStops || 0} max stops
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Shield className="h-4 w-4 mr-2 text-green-500 flex-shrink-0" />
                              {product.general?.canxHours}h free cancellation
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="h-4 w-4 mr-2 text-green-500 flex-shrink-0" />
                              {product.general?.canxPerc}% refund
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
                            {product.general?.transferCompany && (
                              <>
                                <span className="font-medium">
                                  {product.general.transferCompany}
                                </span>
                                <span>•</span>
                              </>
                            )}
                            <span>
                              {product.general?.numberOfReviews || '0'} reviews
                            </span>
                            {product.pricing?.carbonOffset &&
                              parseFloat(product.pricing.carbonOffset) > 0 && (
                                <>
                                  <span>•</span>
                                  <span className="text-green-600">
                                    Carbon offset available
                                  </span>
                                </>
                              )}
                            {product.general?.isDeposit === '1' && (
                              <>
                                <span>•</span>
                                <span className="text-orange-600 flex items-center gap-1">
                                  <AlertTriangle className="h-3 w-3" />
                                  Deposit required
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Pricing and Action */}
                        <div className="md:w-1/4 flex flex-col justify-between">
                          <div className="text-right mb-4">
                            {product.pricing?.oldPrice &&
                              parseFloat(product.pricing.oldPrice) >
                                parseFloat(product.pricing.price || 0) && (
                                <p className="text-sm text-gray-500 line-through mb-1">
                                  {formatCurrency(
                                    parseFloat(product.pricing.oldPrice),
                                    product.pricing.currency
                                  )}
                                </p>
                              )}
                            <p className="text-2xl font-bold text-gray-900 mb-1">
                              {formatCurrency(
                                parseFloat(product.pricing?.price || 0),
                                product.pricing?.currency
                              )}
                            </p>
                            {product.pricing?.oldPrice &&
                              parseFloat(product.pricing.oldPrice) >
                                parseFloat(product.pricing.price || 0) && (
                                <p className="text-sm text-green-600 font-medium">
                                  Save{' '}
                                  {Math.round(
                                    (1 -
                                      parseFloat(product.pricing.price || 0) /
                                        parseFloat(product.pricing.oldPrice)) *
                                      100
                                  )}
                                  %
                                </p>
                              )}
                            {product.general?.priceExpires && (
                              <p className="text-xs text-orange-600 mt-1">
                                Price expires in {product.general.priceExpires}{' '}
                                minutes
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <button
                              onClick={() => handleRedirectBooking(product)}
                              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-md"
                            >
                              Select Transfer
                            </button>

                            <TransferDetailsModal
                              product={product}
                              formatCurrency={formatCurrency}
                              formatTime={formatTime}
                              globalSessionId={globalSessionId}
                            >
                              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-md flex items-center justify-center gap-2">
                                <Info className="h-4 w-4" />
                                View Details
                              </button>
                            </TransferDetailsModal>
                          </div>

                          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                            {product.general?.isCardPaymentAvailable && (
                              <div className="flex items-center gap-1">
                                <CreditCard className="h-3 w-3" />
                                Card payment
                              </div>
                            )}
                            {Object.values(
                              product.pricing?.transactionFees || {}
                            ).some((fee: any) => parseFloat(fee) > 0) && (
                              <span className="text-blue-600">
                                + Transaction fees
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* No Results Message */}
              {processedProducts.length === 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                  <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No transfers found
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {searchQuery
                      ? `No results found for "${searchQuery}".`
                      : 'No transfers match your current filters.'}
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TransfersPage
