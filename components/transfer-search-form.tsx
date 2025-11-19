'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Calendar } from '@/components/ui/calendar'
import { toast } from 'react-toastify'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  CalendarIcon,
  Search,
  Plane,
  Hotel,
  Users,
  Clock,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react'

import {
  format,
  isBefore,
} from 'date-fns'
import { cn } from '@/lib/utils'
import AutoSuggestInput from '@/components/transfers/AutoSuggestInput'
import { useCurrency } from '@/context/CurrencyContext'
import { PassengerSelector } from '@/components/passenger-selector'
import { useRouter } from 'next/navigation'

// Types
interface Location {
  id: number
  longitude: string
  latitude: string
  country: string
  city: string
  place: string
  locationCode: string
  type: string // "AP" | "AC"
  name?: string
}

interface PassengerCounts {
  adults: number
  children: number
  infants: number
}

export function TransferSearchForm() {
  const router = useRouter()
  const { currency } = useCurrency()
  const [transferType, setTransferType] = useState<'airport-hotel' | 'hotel-airport'>('airport-hotel')
  const [pickupLocation, setPickupLocation] = useState<Location | null>(null)
  const [dropoffLocation, setDropoffLocation] = useState<Location | null>(null)
  const [date, setDate] = useState<Date>()
  const [time, setTime] = useState('12:00')
  const [passengers, setPassengers] = useState<PassengerCounts>({
    adults: 2,
    children: 0,
    infants: 0,
  })

  // Date validation states
  const [dateError, setDateError] = useState<string>('')

  // Effect to validate date in real-time
  useEffect(() => {
    if (date) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (isBefore(date, today)) {
        setDateError('Date cannot be in the past')
      } else {
        setDateError('')
      }
    } else {
      setDateError('')
    }
  }, [date])

  // Auto-clear locations when transfer type changes
  useEffect(() => {
    setPickupLocation(null)
    setDropoffLocation(null)
  }, [transferType])

  const getLocationLabel = (locationType: 'pickup' | 'dropoff') => {
    if (transferType === 'airport-hotel') {
      return locationType === 'pickup' ? 'Pickup Airport' : 'Dropoff Hotel'
    } else {
      return locationType === 'pickup' ? 'Pickup Hotel' : 'Dropoff Airport'
    }
  }

  const getLocationType = (locationType: 'pickup' | 'dropoff') => {
    if (transferType === 'airport-hotel') {
      return locationType === 'pickup' ? 'AP' : 'AC'
    } else {
      return locationType === 'pickup' ? 'AC' : 'AP'
    }
  }

  const getLocationPlaceholder = (locationType: 'pickup' | 'dropoff') => {
    if (transferType === 'airport-hotel') {
      return locationType === 'pickup' 
        ? 'Select airport...' 
        : 'Select hotel or address...'
    } else {
      return locationType === 'pickup'
        ? 'Select hotel or address...'
        : 'Select airport...'
    }
  }

  const buildPayload = () => {
    if (!pickupLocation || !dropoffLocation || !date) return null

    const basePayload = {
      search_currency: currency,
      journey_type: 'OneWay',
      adults: passengers.adults.toString(),
      children: passengers.children.toString(),
      infants: passengers.infants.toString(),
      sorting: 'price-low-high',
    }

    if (transferType === 'airport-hotel') {
      return {
        ...basePayload,
        pickup_location: pickupLocation.locationCode,
        pickup_location_code: `${pickupLocation.latitude},${pickupLocation.longitude}`,
        pickup_location_type: pickupLocation.type,
        dropoff_location: dropoffLocation.locationCode,
        dropoff_location_code: `${dropoffLocation.latitude},${dropoffLocation.longitude}`,
        dropoff_location_type: dropoffLocation.type,
        arrival_date: format(date, 'yyyy-MM-dd'),
        arrival_time: time,
        // departure_date: '', // Not needed for airport->hotel
        // departure_time: '', // Not needed for airport->hotel
      }
    } else { // hotel-airport
      return {
        ...basePayload,
        pickup_location: pickupLocation.locationCode,
        pickup_location_code: `${pickupLocation.latitude},${pickupLocation.longitude}`,
        pickup_location_type: pickupLocation.type,
        dropoff_location: dropoffLocation.locationCode,
        dropoff_location_code: `${dropoffLocation.latitude},${dropoffLocation.longitude}`,
        dropoff_location_type: dropoffLocation.type,
        departure_date: format(date, 'yyyy-MM-dd'),
        departure_time: time,
        // arrival_date: '', // Not needed for hotel->airport
        // arrival_time: '', // Not needed for hotel->airport
      }
    }
  }

  const handleSubmit = async () => {
    if (!pickupLocation) {
      toast.error('Please select a pickup location.')
      return
    }

    if (!dropoffLocation) {
      toast.error('Please select a dropoff location.')
      return
    }

    if (!date) {
      toast.error('Please select a date.')
      return
    }

    if (dateError) {
      toast.error('Please fix the date error before proceeding.')
      return
    }

    const payload = buildPayload()
    if (!payload) {
      toast.error('Please complete all required fields.')
      return
    }

    localStorage.setItem('transferSearchPayload', JSON.stringify(payload))
    router.push('/transfers/search')
  }

  const isFormValid = pickupLocation && dropoffLocation && date && !dateError

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200">
      <div className="p-6 space-y-2 md:space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 md:mb-2">
            Book Your Transfer
          </h1>
          <p className="hidden md:block text-gray-600 text-sm">
            Fast and reliable airport transfers
          </p>
        </div>

        {/* Transfer Type Selection */}
        <div className="flex justify-center">
          <RadioGroup
            value={transferType}
            onValueChange={(value: 'airport-hotel' | 'hotel-airport') => setTransferType(value)}
            className="flex gap-2 bg-gray-100 p-1 rounded-lg"
          >
            {[
              {
                value: 'airport-hotel',
                label: 'Airport → Hotel',
                icon: <Plane className="h-4 w-4" />,
              },
              {
                value: 'hotel-airport',
                label: 'Hotel → Airport',
                icon: <Hotel className="h-4 w-4" />,
              },
            ].map((option) => (
              <div key={option.value} className="relative">
                <RadioGroupItem
                  value={option.value}
                  id={option.value}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={option.value}
                  className="flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all cursor-pointer peer-data-[state=checked]:bg-white peer-data-[state=checked]:shadow-sm peer-data-[state=checked]:text-purple-600 text-gray-600 hover:text-gray-900"
                >
                  <span>{option.icon}</span>
                  <span>{option.label}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Location Inputs */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {/* Pickup Location */}
            <AutoSuggestInput
              label={getLocationLabel('pickup')}
              type={getLocationType('pickup')}
              onSelect={setPickupLocation}
              value={pickupLocation?.place || ''}
              required={true}
              error={undefined}
            />

            {/* Dropoff Location */}
            <AutoSuggestInput
              label={getLocationLabel('dropoff')}
              type={getLocationType('dropoff')}
              onSelect={setDropoffLocation}
              value={dropoffLocation?.place || ''}
              required={true}
              error={undefined}
            />
          </div>
        </div>

        {/* Date & Time + Passengers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Date & Time */}
          <div className="space-y-4">
            <Label className="text-sm font-semibold text-gray-700 block">
              {transferType === 'airport-hotel' ? 'Arrival Details' : 'Departure Details'}
            </Label>
            
            <div className="grid grid-cols-2 gap-3">
              {/* Date Input */}
              <div className="space-y-2">
                <Label className="text-xs font-medium text-gray-600">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        'w-full justify-start text-left font-normal h-10 bg-white border-gray-300 hover:border-purple-400 text-sm',
                        !date && 'text-gray-500',
                        date && !dateError && 'border-green-300 bg-green-50',
                        dateError && 'border-red-300 bg-red-50'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, 'MMM dd') : 'Select date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      disabled={(date) => date < new Date()}
                      className="rounded-md border"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Time Input */}
              <div className="space-y-2">
                <Label className="text-xs font-medium text-gray-600">Time</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-10 pl-10 pr-3 border border-gray-300 rounded-md bg-white focus:border-purple-500 focus:ring-1 focus:ring-purple-200 text-sm"
                  />
                </div>
              </div>
            </div>

            {dateError && (
              <div className="flex items-center gap-2 text-xs text-red-600">
                <AlertCircle className="h-4 w-4" />
                <span>{dateError}</span>
              </div>
            )}
          </div>

          {/* Passengers */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-gray-700 block">Passengers</Label>
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <PassengerSelector value={passengers} onChange={setPassengers} />
            </div>
          </div>
        </div>

        {/* Selected Locations Summary */}
        {(pickupLocation || dropoffLocation) && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-purple-900 mb-2">Selected Locations</h3>
            <div className="space-y-2 text-sm">
              {pickupLocation && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-700">From:</span>
                  <span className="text-gray-900">{pickupLocation.place}</span>
                  {pickupLocation.city && (
                    <span className="text-gray-500 text-xs">
                      ({pickupLocation.city}{pickupLocation.country ? `, ${pickupLocation.country}` : ''})
                    </span>
                  )}
                </div>
              )}
              {dropoffLocation && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="font-medium text-gray-700">To:</span>
                  <span className="text-gray-900">{dropoffLocation.place}</span>
                  {dropoffLocation.city && (
                    <span className="text-gray-500 text-xs">
                      ({dropoffLocation.city}{dropoffLocation.country ? `, ${dropoffLocation.country}` : ''})
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={!isFormValid}
          className={cn(
            'w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg',
            !isFormValid && 'opacity-50 cursor-not-allowed hover:shadow-md'
          )}
          size="lg"
        >
          <Search className="mr-2 h-4 w-4" />
          Search Transfers
        </Button>

        {/* Form Status */}
        {!isFormValid && (
          <div className="text-center">
            <p className="text-xs text-gray-500">
              {!pickupLocation && !dropoffLocation && 'Select pickup and dropoff locations to continue'}
              {pickupLocation && !dropoffLocation && 'Select dropoff location to continue'}
              {!pickupLocation && dropoffLocation && 'Select pickup location to continue'}
              {pickupLocation && dropoffLocation && !date && 'Select date to continue'}
              {dateError && 'Fix date error to continue'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}