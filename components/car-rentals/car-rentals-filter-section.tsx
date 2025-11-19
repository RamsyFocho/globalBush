'use client'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Skeleton } from '@/components/ui/skeleton'
import Image from 'next/image'
import { useCurrency } from '@/context/CurrencyContext'
import {
  Briefcase,
  CarFront,
  DoorClosed,
  FuelIcon,
  Snowflake,
  User,
  Loader2,
  Filter,
  X,
  Search,
  MapPin,
  Star,
  Calendar,
} from 'lucide-react'
import { CarRentalSearchResponse } from '@/lib/types'
import { CarRentalsNoResultsState } from './car-rental-empty-state'
import { CarRentalBookingDialog } from './car-rental-booking-dialog-multistep'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CarRentalForm } from '@/components/Hero/CarRentalForm'

interface Props {
  data: CarRentalSearchResponse
  sessionId: string
  searchParams: any
}

function CarRentalsFilterSection({ data, sessionId, searchParams }: Props) {
  const { formatCurrency } = useCurrency()
  const maxFilterPrice = 1000000 // Max Price in XAF

  const [filters, setFilters] = useState({
    transmission: [] as string[],
    fuel: [] as string[],
    maxPrice: maxFilterPrice,
  })
  const [isFiltering, setIsFiltering] = useState(false)
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [editSearchOpen, setEditSearchOpen] = useState(false)
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false)
  const [selectedCar, setSelectedCar] = useState<{
    referenceId: string
    model: string
    brand: string
    price: number
  } | null>(null)
  const [selectedCarDetails, setSelectedCarDetails] = useState<any>(null)

  const handleCheckbox = (type: 'transmission' | 'fuel', value: string) => {
    setIsFiltering(true)
    setFilters((prev) => {
      const exists = prev[type].includes(value)
      return {
        ...prev,
        [type]: exists
          ? prev[type].filter((v) => v !== value)
          : [...prev[type], value],
      }
    })

    // Simulate filtering delay
    setTimeout(() => setIsFiltering(false), 300)
  }

  const handlePriceChange = (value: number[]) => {
    setIsFiltering(true)
    setFilters((prev) => ({ ...prev, maxPrice: value[0] }))
    setTimeout(() => setIsFiltering(false), 300)
  }

  const clearAllFilters = () => {
    setIsFiltering(true)
    setFilters({
      transmission: [],
      fuel: [],
      maxPrice: 20000,
    })
    setTimeout(() => setIsFiltering(false), 300)
  }

  const handleBookCar = (car: any, apiCarData: any) => {
    setSelectedCar({
      referenceId: apiCarData.referenceId,
      model: car.model,
      brand: car.brand,
      price: car.pricePerDay,
    })
    setBookingDialogOpen(true)
  }

  // Convert API data to car format for filtering
  const apiCars = data.data.map((item, index) => ({
    id: item.referenceId,
    brand: item.vendor.name,
    model: item.carDetails.carModel,
    location: item.pickup.locationName,
    pricePerDay: parseFloat(item.fees.rateTotalAmount),
    seats: parseInt(item.carDetails.passengerQuantity),
    doors: parseInt(item.carDetails.vehicleDoor),
    transmission: item.carDetails.transmissionType,
    fuel: item.carDetails.fuelType,
    luggage: {
      large: parseInt(item.carDetails.baggageQuantity),
      small: 0,
    },
    airConditioning: item.carDetails.ac === 'true',
    freeCancellation: true,
    rating: {
      score: item.vendor.reviewsOverall,
      reviews: item.vendor.reviewsTotal,
    },
    image: item.carDetails.carImage || '/placeholder.jpg',
    apiData: item, // Keep reference to original API data
  }))

  const filteredCars = apiCars.filter((car) => {

    const withinPrice = Number(car.pricePerDay) <= filters.maxPrice

    const transmissionOk =
      filters.transmission.length === 0 ||
      filters.transmission.includes(car.transmission)
    const fuelOk = filters.fuel.length === 0 || filters.fuel.includes(car.fuel)

    // console.log("[FILTER]", `withinPrice: ${withinPrice}, transmissionOk: ${transmissionOk}, fuelOk: ${fuelOk}`)
    // console.log(`PRICE ${car.pricePerDay} <= ${filters.maxPrice}`)
    // console.log(`TRANSMISSION ${car.transmission} in ${filters.transmission}`)
    // console.log(`FUEL ${car.fuel} in ${filters.fuel}`)
    return withinPrice && transmissionOk && fuelOk
  })

  // console.log(filteredCars)

  const hasActiveFilters =
    filters.transmission.length > 0 ||
    filters.fuel.length > 0 ||
    filters.maxPrice < maxFilterPrice

  return (
    <main className="p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Filters */}
      <aside className="md:col-span-1 space-y-6 border border-gray-500 rounded-lg p-5 h-max md:sticky left-0 top-24">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Filter</h2>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              <X className="h-3 w-3 mr-1" />
              Clear all
            </Button>
          )}
        </div>

        <div>
          <h3 className="font-medium mb-2">Price per day</h3>
          <Slider
            value={[filters.maxPrice]}
            max={maxFilterPrice}
            step={1000}
            onValueChange={handlePriceChange}
            disabled={isFiltering}
          />
          <p className="text-sm text-gray-600 mt-1">
            {formatCurrency(filters.maxPrice, 'USD')}
          </p>
        </div>

        <div>
          <h3 className="font-medium mb-2">Transmission</h3>
          {(['Automatic', 'Manual'] as const).map((t) => (
            <label key={t} className="flex items-center gap-2 mb-1">
              <Checkbox
                checked={filters.transmission.includes(t)}
                onCheckedChange={() => handleCheckbox('transmission', t)}
                disabled={isFiltering}
              />
              {t}
            </label>
          ))}
        </div>

        <div>
          <h3 className="font-medium mb-2">Fuel</h3>
          {(['Petrol', 'Diesel', 'Hybrid', 'Electric'] as const).map((f) => (
            <label key={f} className="flex items-center gap-2 mb-1">
              <Checkbox
                checked={filters.fuel.includes(f)}
                onCheckedChange={() => handleCheckbox('fuel', f)}
                disabled={isFiltering}
              />
              {f}
            </label>
          ))}
        </div>
      </aside>

      {/* Car Listings */}
      <section className="md:col-span-3 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-2xl font-bold">
            {isFiltering ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Filtering...
              </div>
            ) : (
              `${filteredCars.length} Cars Available`
            )}
          </h1>
          <Button
            onClick={() => setEditSearchOpen(true)}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Search className="h-4 w-4" />
            Edit Search
          </Button>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Filter className="h-4 w-4" />
            Filters applied
          </div>
        )}

        {isFiltering ? (
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="transform transition-all duration-100">
                <Card className="flex flex-col md:flex-row gap-4 rounded-2xl shadow-md overflow-hidden">
                  <div className="w-full md:w-1/3 h-48 md:h-[340px] relative">
                    <Skeleton className="w-full h-full" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <CardHeader>
                      <Skeleton className="h-6 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                    <CardContent className="flex flex-col justify-between h-full">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                        {Array.from({ length: 6 }).map((_, j) => (
                          <Skeleton key={j} className="h-4 w-full" />
                        ))}
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div>
                          <Skeleton className="h-6 w-20 mb-1" />
                          <Skeleton className="h-4 w-16" />
                        </div>
                        <div className="text-right">
                          <Skeleton className="h-4 w-24 mb-1" />
                          <Skeleton className="h-4 w-20 mb-2" />
                          <Skeleton className="h-10 w-24" />
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        ) : filteredCars.length === 0 ? (
          <CarRentalsNoResultsState
            onClearFilters={clearAllFilters}
            onModifySearch={() => (window.location.href = '/car-rentals')}
          />
        ) : (
          filteredCars.map((car: any) => {
            return (
              <div
                key={car.id}
                className="transform transition-all duration-200"
              >
                <Card className="flex flex-col md:flex-row gap-4 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border-2 hover:border-purple-200">
                  {/* Image Section */}
                  <div className="w-full md:w-1/3 min-h-48 _md:h-[340px] relative overflow-hidden group">
                    <Image
                      src={car.image}
                      alt={car.model}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 flex flex-col justify-between gap-2">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg font-bold">
                            {car.brand} {car.model}
                          </CardTitle>
                          <p className="text-xs text-gray-500">
                            {car.category || 'Standard'}
                          </p>
                        </div>
                        {car.freeCancellation && (
                          <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap">
                            Free Cancellation
                          </span>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-col justify-between gap-2 h-full pt-0">
                      {/* Essential Features Only */}
                      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <User className="w-4 h-4" />
                          <span>{car.seats} seats</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <DoorClosed className="w-4 h-4" />
                          <span>{car.doors} doors</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CarFront className="w-4 h-4" />
                          <span className="capitalize">{car.transmission}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Snowflake className="w-4 h-4" />
                          <span>{car.airConditioning ? 'A/C' : 'No A/C'}</span>
                        </div>
                      </div>

                      {/* Locations - Compact */}
                      <div className="rounded-lg mb-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <span className="text-xs text-gray-900 font-medium truncate block">
                              {car.apiData?.pickup?.locationName ||
                                car.location}
                            </span>
                          </div>
                        </div>
                        {searchParams?.pickupDate &&
                          searchParams?.dropoffDate && (
                            <div className="text-xs text-gray-600 flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-600 flex-shrink-0" />
                              {new Date(
                                searchParams.pickupDate
                              ).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                              })}{' '}
                              -{' '}
                              {new Date(
                                searchParams.dropoffDate
                              ).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </div>
                          )}
                      </div>

                      {/* Price + Actions */}
                      <div className="flex justify-between items-end pt-3 border-t border-gray-200">
                        <div>
                          <p className="text-2xl font-bold text-purple-600">
                            {formatCurrency(car.pricePerDay, 'USD')}
                          </p>
                          <p className="text-xs text-gray-500">per day</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.floor(car.rating.score)
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'fill-gray-200 text-gray-200'
                                }`}
                              />
                            ))}
                            <span className="text-xs text-gray-600 ml-1">
                              {car.rating.score} ({car.rating.reviews})
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedCarDetails(car)
                              setDetailsDialogOpen(true)
                            }}
                          >
                            Details
                          </Button>
                          <Button
                            size="sm"
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                            onClick={() => handleBookCar(car, car.apiData)}
                          >
                            Book Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </div>
            )
          })
        )}
      </section>

      {/* Booking Dialog */}
      {selectedCar && (
        <CarRentalBookingDialog
          open={bookingDialogOpen}
          onOpenChange={setBookingDialogOpen}
          sessionId={sessionId}
          referenceId={selectedCar.referenceId}
          carDetails={selectedCar}
        />
      )}

      {/* Edit Search Dialog */}
      <Dialog open={editSearchOpen} onOpenChange={setEditSearchOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Your Search</DialogTitle>
            <DialogDescription>
              Modify your search criteria to find different car rentals
            </DialogDescription>
          </DialogHeader>
          {editSearchOpen && (
            <div className="mt-4">
              <CarRentalForm
                initialValues={searchParams}
                onSearchComplete={() => setEditSearchOpen(false)}
              />
            </div>
          )}
          {!editSearchOpen && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Car Details Dialog */}
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selectedCarDetails?.brand} {selectedCarDetails?.model}
            </DialogTitle>
            <DialogDescription>
              Complete vehicle specifications and details
            </DialogDescription>
          </DialogHeader>

          {selectedCarDetails && (
            <div className="mt-4 space-y-6">
              {/* Image */}
              <div className="relative h-64 w-full rounded-lg overflow-hidden">
                <Image
                  src={selectedCarDetails.image}
                  alt={selectedCarDetails.model}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Pickup & Dropoff Details */}
              <div className="rounded-lg p-4">
                <h3 className="font-semibold text-sm mb-3 text-gray-700">
                  Rental Details
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase">
                          Pick-up
                        </p>
                        <p className="text-sm text-gray-900 font-medium">
                          {selectedCarDetails.apiData?.pickup?.locationName ||
                            selectedCarDetails.location}
                        </p>
                        {searchParams?.pickupDate && (
                          <p className="text-xs text-gray-600 mt-0.5">
                            {new Date(
                              searchParams.pickupDate
                            ).toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        )}
                        {searchParams?.pickupTime && (
                          <p className="text-xs text-gray-600">
                            Time: {searchParams.pickupTime}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase">
                          Drop-off
                        </p>
                        <p className="text-sm text-gray-900 font-medium">
                          {selectedCarDetails.apiData?.dropoff?.locationName ||
                            selectedCarDetails.location}
                        </p>
                        {searchParams?.dropoffDate && (
                          <p className="text-xs text-gray-600 mt-0.5">
                            {new Date(
                              searchParams.dropoffDate
                            ).toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        )}
                        {searchParams?.dropoffTime && (
                          <p className="text-xs text-gray-600">
                            Time: {searchParams.dropoffTime}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vehicle Features */}
              <div>
                <h3 className="font-semibold text-sm mb-3 text-gray-700">
                  Vehicle Features
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <User className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-500">Passengers</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedCarDetails.seats} Seats
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <DoorClosed className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-500">Doors</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedCarDetails.doors}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <CarFront className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-500">Transmission</p>
                      <p className="text-sm font-semibold text-gray-900 capitalize">
                        {selectedCarDetails.transmission}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <FuelIcon className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-500">Fuel Type</p>
                      <p className="text-sm font-semibold text-gray-900 capitalize">
                        {selectedCarDetails.fuel}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <Briefcase className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-500">Luggage</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedCarDetails.luggage.large}L /{' '}
                        {selectedCarDetails.luggage.small}S
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <Snowflake className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-500">Climate</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedCarDetails.airConditioning
                          ? 'Air Conditioning'
                          : 'No A/C'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing & Rating */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Total Daily Rate</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {formatCurrency(selectedCarDetails.pricePerDay, 'USD')}
                  </p>
                  <p className="text-sm text-gray-600">per day</p>
                  {selectedCarDetails.freeCancellation && (
                    <p className="text-xs text-green-600 font-medium mt-2">
                      ✓ Free Cancellation Available
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-2">Customer Rating</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(selectedCarDetails.rating.score)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-gray-200 text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-lg font-bold text-gray-900">
                      {selectedCarDetails.rating.score}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Based on {selectedCarDetails.rating.reviews} reviews
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setDetailsDialogOpen(false)}
                >
                  Close
                </Button>
                <Button
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => {
                    setDetailsDialogOpen(false)
                    handleBookCar(
                      selectedCarDetails,
                      selectedCarDetails.apiData
                    )
                  }}
                >
                  Book This Vehicle
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}

export default CarRentalsFilterSection
