'use client'

import { useState, useMemo, useCallback, useTransition } from 'react'
import { FiCalendar, FiClock, FiAlertCircle, FiMapPin } from 'react-icons/fi'
import { Car, Loader2, MapPin } from 'lucide-react'
import {
  useCarRentalsDestinations,
  useCarRentalsSearchMutation,
} from '@/lib/react-query/car-rentals.query'
import CustomDropdownSelect from '../ui/custom-dropdown-select'
import { useRouter } from 'next/navigation'
import { useCurrency } from '@/context/CurrencyContext'
import { useCarRentalStore } from '@/stores/carRentalStore'
import { toast } from 'react-toastify'

// ✅ Extract constants outside render
const CAR_TYPE_OPTIONS = [
  { value: 'economy', label: 'Economy' },
  { value: 'compact', label: 'Compact' },
  { value: 'mid-size', label: 'Mid-size' },
  { value: 'standard', label: 'Standard' },
  { value: 'full-size', label: 'Full-size' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'suv', label: 'SUV' },
  { value: 'minivan', label: 'Minivan' },
]

const TIME_OPTIONS = {
  pickupTime: '10:00',
  dropoffTime: '11:00',
}

interface CarRentalFormProps {
  initialValues?: {
    pickupLocation?: string
    dropoffLocation?: string
    pickupDate?: string
    dropoffDate?: string
    pickupTime?: string
    dropoffTime?: string
    carType?: string
    driverAge?: string
  }
  onSearchComplete?: () => void
}

// ✅ Moved option creation outside main render
const createDestinationOptions = (destinations: any[]) => {
  if (!destinations?.length) return []
  return [
    {
      label:
        'Dubai Hills Mall, P4 Parking (Home Parking), Dubai, United Arab Emirates',
      value: '19081',
      icon: MapPin,
    },
    ...destinations.map((d) => ({
      label: d.location_name,
      value: d.id,
      icon: MapPin,
    })),
  ]
}

export function CarRentalForm({
  initialValues,
  onSearchComplete,
}: CarRentalFormProps = {}) {
  const { data: destinations, isLoading: destinationsLoading } =
    useCarRentalsDestinations({
      staleTime: 1000 * 60 * 10, // ✅ cache destinations for 10 min
      cacheTime: 1000 * 60 * 30,
    })

  const searchMutation = useCarRentalsSearchMutation()
  const { currency } = useCurrency()
  const router = useRouter()
  const setSearchData = useCarRentalStore((s) => s.setSearchData)
  const [isPending, startTransition] = useTransition()

  const destinationOptions = useMemo(
    () => createDestinationOptions(destinations || []),
    [destinations]
  )

  const [formData, setFormData] = useState({
    pickupLocation: initialValues?.pickupLocation || '',
    dropoffLocation: initialValues?.dropoffLocation || '',
    pickupDate: initialValues?.pickupDate || '',
    dropoffDate: initialValues?.dropoffDate || '',
    pickupTime: initialValues?.pickupTime || TIME_OPTIONS.pickupTime,
    dropoffTime: initialValues?.dropoffTime || TIME_OPTIONS.dropoffTime,
    carType: initialValues?.carType || 'economy',
    driverAge: initialValues?.driverAge || '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [apiError, setApiError] = useState('')
  const [differentDropoff, setDifferentDropoff] = useState(
    !!(
      initialValues?.dropoffLocation &&
      initialValues.dropoffLocation !== initialValues.pickupLocation
    )
  )

  // ✅ Memoized input change handler
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target
      setFormData((prev) => ({
        ...prev,
        [name]: name === 'driverAge' ? value.slice(0, 2) : value,
      }))
      if (errors[name]) {
        setErrors((prev) => {
          const copy = { ...prev }
          delete copy[name]
          return copy
        })
      }
    },
    [errors]
  )

  // ✅ Memoized location change
  const handleLocationChange = useCallback(
    (field: string) => (value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
      if (errors[field]) {
        setErrors((prev) => {
          const copy = { ...prev }
          delete copy[field]
          return copy
        })
      }
    },
    [errors]
  )

  const toggleDropoff = useCallback(() => setDifferentDropoff((v) => !v), [])

  // ✅ Optimized validation (no loops, early returns)
  const validateForm = useCallback(() => {
    const newErrors: Record<string, string> = {}

    if (!formData.pickupLocation)
      newErrors.pickupLocation = 'Please select a pickup location'
    if (differentDropoff && !formData.dropoffLocation)
      newErrors.dropoffLocation = 'Please select a drop-off location'

    if (!formData.pickupDate)
      newErrors.pickupDate = 'Please select a pickup date'
    if (!formData.dropoffDate)
      newErrors.dropoffDate = 'Please select a drop-off date'
    else if (formData.dropoffDate < formData.pickupDate)
      newErrors.dropoffDate = 'Drop-off date must be after pickup date'

    if (!formData.pickupTime)
      newErrors.pickupTime = 'Please select a pickup time'
    if (!formData.dropoffTime)
      newErrors.dropoffTime = 'Please select a drop-off time'

    const age = parseInt(formData.driverAge)
    if (!formData.driverAge) newErrors.driverAge = 'Please enter driver age'
    else if (isNaN(age) || age < 18)
      newErrors.driverAge = 'Driver must be at least 18 years old'
    else if (age > 99) newErrors.driverAge = 'Please enter a valid age'

    if (!formData.carType) newErrors.carType = 'Please select a car type'

    setErrors(newErrors)
    return newErrors
  }, [formData, differentDropoff])

  const handleApiErrorClose = useCallback(() => setApiError(''), [])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      setApiError('')

      const validationErrors = validateForm()
      if (Object.keys(validationErrors).length > 0) {
        const firstField = Object.keys(validationErrors)[0]
        document.getElementById(firstField)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
        return
      }

      startTransition(async () => {
        try {
          const response = await searchMutation.mutateAsync({
            pickup_id: formData.pickupLocation,
            dropoff_id: differentDropoff
              ? formData.dropoffLocation
              : formData.pickupLocation,
            pickup_date: formData.pickupDate,
            pickup_time: formData.pickupTime,
            dropoff_date: formData.dropoffDate,
            dropoff_time: formData.dropoffTime,
            driver_age: formData.driverAge,
            country_res: 'IN',
            currency: currency || 'USD',
          })

          if ((response as any)?.Errors?.ErrorMessage) {
            const errorMsg = (response as any).Errors.ErrorMessage
            setApiError(errorMsg)
            toast.error(errorMsg)
            return
          }

          if (response.sessionId && response?.count > 0) {
            setSearchData(formData, response)
            toast.success(
              `Found ${response.count} car rental${response.count > 1 ? 's' : ''}`
            )
            router.push('/car-rentals/results')
          } else {
            const msg =
              'No car rentals found for your search criteria. Please try again.'
            setApiError(msg)
            toast.error(msg)
          }

          onSearchComplete?.()
        } catch (err: any) {
          console.error('Search error:', err)
          const msg =
            err.message?.includes('Network Error') ||
            err.response?.status >= 500
              ? 'Network error. Please check your connection and try again.'
              : err.response?.status === 404
                ? 'No car rentals found for your search criteria.'
                : err.message || 'Failed to search car rentals.'
          setApiError(msg)
          toast.error(msg)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      })
    },
    [
      validateForm,
      formData,
      differentDropoff,
      searchMutation,
      currency,
      router,
      setSearchData,
      onSearchComplete,
      startTransition,
    ]
  )

  const minDate = useMemo(
    () =>
      new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
    []
  )

  // ✅ Loading skeleton for locations
  const renderLocationLoading = useCallback(
    () => (
      <div className="relative p-4 flex gap-2 items-center border border-gray-300 rounded-lg">
        <FiMapPin className="text-gray-400" />
        <p className="text-sm line-clamp-1">Getting locations...</p>
      </div>
    ),
    []
  )

  const isLoading = destinationsLoading || searchMutation.isPending || isPending

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl p-4 sm:p-6 shadow-lg transition-all duration-200"
    >
      {apiError && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <FiAlertCircle
            className="text-red-600 mt-0.5 flex-shrink-0"
            size={20}
          />
          <div className="flex-1">
            <h4 className="text-red-800 font-semibold text-sm mb-1">
              Search Error
            </h4>
            <p className="text-red-700 text-sm">{apiError}</p>
          </div>
          <button
            type="button"
            onClick={handleApiErrorClose}
            className="text-red-400 hover:text-red-600"
          >
            ✕
          </button>
        </div>
      )}

      {/* Form Fields */}
      <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Pickup Location */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Pick-up Location
          </label>
          {destinationsLoading ? (
            renderLocationLoading()
          ) : (
            <CustomDropdownSelect
              id="pickupLocation"
              name="pickupLocation"
              placeholder="City, airport, or address"
              options={destinationOptions}
              value={formData.pickupLocation}
              onChange={handleLocationChange('pickupLocation')}
              error={errors.pickupLocation}
              clearable
              searchable
            />
          )}
        </div>

        {/* Drop-off Location */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-gray-700">
              Drop-off Location
            </span>
            <label className="flex items-center text-sm text-gray-600">
              <input
                type="checkbox"
                checked={differentDropoff}
                onChange={toggleDropoff}
                className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500"
              />
              Different
            </label>
          </div>
          {destinationsLoading ? (
            renderLocationLoading()
          ) : (
            <CustomDropdownSelect
              id="dropoffLocation"
              name="dropoffLocation"
              placeholder="City, airport, or address"
              options={destinationOptions}
              value={
                differentDropoff
                  ? formData.dropoffLocation
                  : formData.pickupLocation
              }
              onChange={handleLocationChange('dropoffLocation')}
              error={errors.dropoffLocation}
              clearable
              searchable
              disabled={!differentDropoff}
            />
          )}
        </div>

        {/* Date fields */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pick-up Date
            </label>
            <div className="relative">
              <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                id="pickupDate"
                name="pickupDate"
                value={formData.pickupDate}
                onChange={handleChange}
                min={minDate}
                className={`pl-10 w-full rounded-lg border px-4 py-3 focus:ring-2 focus:ring-purple-500 ${
                  errors.pickupDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.pickupDate && (
                <p className="mt-1 text-xs text-red-600">{errors.pickupDate}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Drop-off Date
            </label>
            <div className="relative">
              <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                id="dropoffDate"
                name="dropoffDate"
                value={formData.dropoffDate}
                onChange={handleChange}
                min={formData.pickupDate || minDate}
                className={`pl-10 w-full rounded-lg border px-4 py-3 focus:ring-2 focus:ring-purple-500 ${
                  errors.dropoffDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.dropoffDate && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.dropoffDate}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Time & Car Type fields */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pick-up Time
            </label>
            <div className="relative">
              <FiClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="time"
                id="pickupTime"
                name="pickupTime"
                value={formData.pickupTime}
                onChange={handleChange}
                className={`pl-10 w-full rounded-lg border px-4 py-3 focus:ring-2 focus:ring-purple-500 ${
                  errors.pickupTime ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.pickupTime && (
                <p className="mt-1 text-xs text-red-600">{errors.pickupTime}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Drop-off Time
            </label>
            <div className="relative">
              <FiClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="time"
                id="dropoffTime"
                name="dropoffTime"
                value={formData.dropoffTime}
                onChange={handleChange}
                className={`pl-10 w-full rounded-lg border px-4 py-3 focus:ring-2 focus:ring-purple-500 ${
                  errors.dropoffTime ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.dropoffTime && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.dropoffTime}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Car Type
            </label>
            <div className="relative">
              <Car className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                id="carType"
                name="carType"
                value={formData.carType}
                onChange={handleChange}
                className={`pl-10 w-full rounded-lg border px-4 py-3 focus:ring-2 focus:ring-purple-500 ${
                  errors.carType ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                {CAR_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.carType && (
                <p className="mt-1 text-xs text-red-600">{errors.carType}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Driver's Age
            </label>
            <input
              type="number"
              id="driverAge"
              name="driverAge"
              placeholder="Driver's Age"
              value={formData.driverAge}
              onChange={handleChange}
              min="18"
              max="99"
              className={`w-full rounded-lg border px-4 py-3 focus:ring-2 focus:ring-purple-500 ${
                errors.driverAge ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.driverAge && (
              <p className="mt-1 text-xs text-red-600">{errors.driverAge}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-md transition-colors duration-300 shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-white" />
              <span>Searching...</span>
            </>
          ) : (
            'Search Car Rentals'
          )}
        </button>
      </div>
    </form>
  )
}
