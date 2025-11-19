'use client'

import Script from 'next/script'
import React, { useState, useMemo, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Heart,
  Info,
  MapPin,
  Clock,
  Calendar,
  Search,
  Sparkles,
  Filter,
  X,
  Loader2,
  Users,
  Check,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from 'lucide-react'
import Image from 'next/image'
import { toast } from 'react-toastify'
import { useQuery } from '@tanstack/react-query'

import { useSightseeingStore } from '@/stores/sightseeingStore'
import { clientApi } from '@/lib/api/activity/clientApi'
import { ActivityCardSkeleton } from '@/components/activity/activity-card-skeleton'
import WishlistSidebar from '@/components/activity/wishlist-sidebar'
import SafeHtml from '@/components/Hotel/SafeHtml'
import { Activity, ActivityOption } from '@/lib/activity-types'
import { useRouter } from 'next/navigation'
import HolidayForm from '@/components/Hero/HolidayForm'
import { generateActivityStructuredData } from '@/lib/seo/structuredData'

// Option Selection Modal Component
interface OptionModalProps {
  isOpen: boolean
  onClose: () => void
  activity: Activity
  onSelectOptionCode: (activity: Activity, selectedOption: string) => void
}

const OptionModal: React.FC<OptionModalProps> = ({
  isOpen,
  onClose,
  activity,
  onSelectOptionCode,
}) => {
  const [selectedOptionCode, setSelectedOptionCode] = useState<string | null>(
    null
  )

  if (!isOpen) return null

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)
  }

  const formatDuration = (duration: string) => {
    if (duration.includes('HOUR')) {
      return duration.replace('HOUR', 'Hours')
    } else if (duration.includes('DAY')) {
      return duration.replace('DAY', 'Days')
    }
    return duration
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{activity.name}</h2>
            <p className="text-gray-600 text-sm mt-1">
              Choose an option for this activity
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options List */}
        <div className="p-6 space-y-4">
          {activity.options?.map((option, index) => {
            const price = option?.rates?.[0]?.totalFares?.amount || 'N/A'
            const currency = option?.rates?.[0]?.totalFares?.currency || ''
            const isSelected = selectedOptionCode === option.code

            // Extract dynamic data from the option object
            const duration = option.duration
            const operationDates = option.rates?.[0]?.operationDates || []
            const rateSessions = option.rates?.[0]?.rateSessions || []
            const fareBreakdown = option.rates?.[0]?.fareBreakdown || []
            const cancellationPolicies =
              operationDates[0]?.cancellationPolicies || []

            // Calculate available dates count
            const availableDatesCount = operationDates.length

            // Format duration for display
            const formatDuration = (dur: string) => {
              if (dur.includes('DAY')) {
                const days = dur.split(' ')[0]
                return `${days} Day${parseFloat(days) > 1 ? 's' : ''}`
              }
              if (dur.includes('HOUR')) {
                const hours = dur.split(' ')[0]
                return `${hours} Hour${parseFloat(hours) > 1 ? 's' : ''}`
              }
              return dur
            }

            // Get date range for display
            const getDateRange = () => {
              if (operationDates.length === 0) return null
              const firstDate = operationDates[0].from
              const lastDate = operationDates[operationDates.length - 1].to
              return `${firstDate} to ${lastDate}`
            }

            // Get cancellation policy info
            const getCancellationInfo = () => {
              if (cancellationPolicies.length === 0) return null
              const policy = cancellationPolicies[0]
              const cancelDate = new Date(policy.dateFrom).toLocaleDateString()
              const cancelAmount = formatPrice(parseFloat(policy.amount))
              return `Free cancellation until ${cancelDate} (${cancelAmount} ${policy.currency} fee after)`
            }

            // Get fare breakdown details
            const getFareDetails = () => {
              if (fareBreakdown.length === 0) return null

              const adultFare = fareBreakdown.find(
                (fare) => fare.paxType === 'ADULT'
              )
              const childFares = fareBreakdown.filter(
                (fare) =>
                  fare.paxType === 'CHILD' && parseFloat(fare.amount) > 0
              )
              const infantFares = fareBreakdown.filter(
                (fare) =>
                  fare.paxType === 'CHILD' && parseFloat(fare.amount) === 0
              )

              const details = []

              if (adultFare) {
                details.push(
                  `Adult: ${formatPrice(parseFloat(adultFare.amount))} ${adultFare.currency}`
                )
              }

              if (childFares.length > 0) {
                childFares.forEach((child) => {
                  const ageRange =
                    child.ageTo === '999'
                      ? `Child (${child.ageFrom}+)`
                      : `Child (${child.ageFrom}-${child.ageFrom})`
                  details.push(
                    `${ageRange}: ${formatPrice(parseFloat(child.amount))} ${child.currency}`
                  )
                })
              }

              if (infantFares.length > 0) {
                details.push(`Infant (0-${infantFares[0].ageTo}): Free`)
              }

              return details
            }

            const fareDetails = getFareDetails()
            const dateRange = getDateRange()
            const cancellationInfo = getCancellationInfo()

            return (
              <div
                key={option.code}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
                onClick={() => setSelectedOptionCode(option.code)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">
                        {option.name}
                      </h3>
                      {isSelected && (
                        <Check className="w-4 h-4 text-purple-600" />
                      )}
                    </div>

                    <div className="space-y-3 text-sm text-gray-600">
                      {/* Duration and Availability */}
                      <div className="flex flex-wrap gap-4">
                        {duration && (
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-blue-500" />
                            <span className="font-medium">
                              {formatDuration(duration)}
                            </span>
                          </div>
                        )}

                        {availableDatesCount > 0 && (
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-green-500" />
                            <span>
                              {availableDatesCount} available date
                              {availableDatesCount > 1 ? 's' : ''}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Date Range */}
                      {dateRange && (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-orange-500" />
                          <span className="text-xs bg-orange-50 px-2 py-1 rounded">
                            Available: {dateRange}
                          </span>
                        </div>
                      )}

                      {/* Rate Sessions (Available Times) */}
                      {rateSessions.length > 0 && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-purple-500" />
                          <span>
                            Available times:{' '}
                            {rateSessions
                              .map((session) => session.name)
                              .join(', ')}
                          </span>
                        </div>
                      )}

                      {/* Price Information */}
                      {price !== 'N/A' && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-purple-600 text-lg">
                              {currency} {formatPrice(parseFloat(price))}
                            </span>
                            <span className="text-xs text-gray-500">
                              total per booking
                            </span>
                          </div>

                          {/* Fare Breakdown */}
                          {fareDetails && fareDetails.length > 0 && (
                            <div className="bg-gray-50 rounded-lg p-3 space-y-1">
                              <p className="text-xs font-medium text-gray-700 mb-1">
                                Price breakdown:
                              </p>
                              {fareDetails.map((detail, idx) => (
                                <div
                                  key={idx}
                                  className="flex justify-between text-xs"
                                >
                                  <span className="text-gray-600">
                                    {detail.split(':')[0]}:
                                  </span>
                                  <span className="font-medium">
                                    {detail.split(':')[1]}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Cancellation Policy */}
                      {cancellationInfo && (
                        <div className="flex items-start gap-2">
                          <div className="w-4 h-4 mt-0.5">
                            <svg
                              className="w-4 h-4 text-green-500"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          </div>
                          <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                            {cancellationInfo}
                          </span>
                        </div>
                      )}

                      {/* Additional Option Information */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {/* Rate Information */}
                        {option.rates?.[0]?.rateCode && (
                          <div className="flex justify-between">
                            <span className="text-gray-500">Rate Type:</span>
                            <span className="font-medium">
                              {option.rates[0].rateCode}
                            </span>
                          </div>
                        )}

                        {option.rates?.[0]?.rateClass && (
                          <div className="flex justify-between">
                            <span className="text-gray-500">Rate Class:</span>
                            <span className="font-medium">
                              {option.rates[0].rateClass}
                            </span>
                          </div>
                        )}

                        {/* Duration Constraints */}
                        {option.rates?.[0]?.minimumDuration && (
                          <div className="flex justify-between">
                            <span className="text-gray-500">Min Duration:</span>
                            <span className="font-medium">
                              {formatDuration(option.rates[0].minimumDuration)}
                            </span>
                          </div>
                        )}

                        {option.rates?.[0]?.maximumDuration && (
                          <div className="flex justify-between">
                            <span className="text-gray-500">Max Duration:</span>
                            <span className="font-medium">
                              {formatDuration(option.rates[0].maximumDuration)}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Option Code (for reference) */}
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-400">Option Code:</span>
                          <code className="bg-gray-100 px-2 py-1 rounded text-gray-600 font-mono">
                            {option.code}
                          </code>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 rounded-b-2xl">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={() => {
                const selectedOption = selectedOptionCode
                if (selectedOption) {
                  onSelectOptionCode(activity, selectedOption)
                }
              }}
              className="flex-1 bg-purple-600 hover:bg-purple-700"
            >
              <Info className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mobile Filter Sidebar Component
interface MobileFilterSidebarProps {
  isOpen: boolean
  onClose: () => void
  selectedCity: string
  setSelectedCity: (city: string) => void
  selectedType: string
  setSelectedType: (type: string) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  selectedDuration: string
  setSelectedDuration: (duration: string) => void
  priceRange: number[]
  setPriceRange: (range: number[]) => void
  selectedDays: string[]
  toggleDay: (day: string) => void
  clearFilters: () => void
  cityOptions: string[]
  typeOptions: string[]
  categoryOptions: string[]
  durationOptions: string[]
  dayOptions: string[]
  dynamicPriceRange: number[]
  formatPrice: (price: number) => string
}

const MobileFilterSidebar: React.FC<MobileFilterSidebarProps> = ({
  isOpen,
  onClose,
  selectedCity,
  setSelectedCity,
  selectedType,
  setSelectedType,
  selectedCategory,
  setSelectedCategory,
  selectedDuration,
  setSelectedDuration,
  priceRange,
  setPriceRange,
  selectedDays,
  toggleDay,
  clearFilters,
  cityOptions,
  typeOptions,
  categoryOptions,
  durationOptions,
  dayOptions,
  dynamicPriceRange,
  formatPrice,
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Sidebar */}
      <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Filters</h2>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear All
              </Button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* City filter */}
          <div>
            <label className="font-semibold flex items-center gap-2 text-gray-700">
              <MapPin className="w-4 h-4" /> Destination
            </label>
            <select
              className="w-full border rounded-xl p-3 mt-2"
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value)
                onClose() // Close sidebar after selection
              }}
            >
              <option value="">All destinations</option>
              {cityOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Type filter */}
          <div>
            <label className="font-semibold flex items-center gap-2 text-gray-700">
              <Sparkles className="w-4 h-4" /> Activity Type
            </label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {typeOptions.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setSelectedType(selectedType === t ? '' : t)
                    onClose() // Close sidebar after selection
                  }}
                  className={`p-2 rounded-lg border-2 text-sm ${
                    selectedType === t
                      ? 'bg-purple-100 border-purple-500 text-purple-800'
                      : 'border-gray-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Category filter - REFACTORED */}
          <div>
            <label className="font-semibold flex items-center gap-2 text-gray-700">
              <Sparkles className="w-4 h-4" /> Activity Category
            </label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {categoryOptions.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(
                      selectedCategory === category ? '' : category
                    )
                    onClose() // Close sidebar after selection
                  }}
                  className={`p-2 rounded-lg border-2 text-sm ${
                    selectedCategory === category
                      ? 'bg-purple-100 border-purple-500 text-purple-800'
                      : 'border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Duration filter */}
          <div>
            <label className="font-semibold flex items-center gap-2 text-gray-700">
              <Clock className="w-4 h-4" /> Duration
            </label>
            <select
              className="w-full border rounded-xl p-3 mt-2"
              value={selectedDuration}
              onChange={(e) => {
                setSelectedDuration(e.target.value)
                onClose() // Close sidebar after selection
              }}
            >
              <option value="">Any duration</option>
              {durationOptions.map((d) => (
                <option key={d} value={d}>
                  {d === 'HOUR' ? 'Hours' : 'Days'}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Filter - Stays open until user closes */}
          <div>
            <label className="font-semibold flex items-center gap-2 text-gray-700">
              Price Range ({formatPrice(priceRange[0])} -{' '}
              {formatPrice(priceRange[1])})
            </label>
            <div className="space-y-2 mt-2">
              <input
                type="range"
                min={dynamicPriceRange[0]}
                max={dynamicPriceRange[1]}
                step="1000"
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([priceRange[0], parseInt(e.target.value)])
                }
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>{formatPrice(priceRange[0])}</span>
                <span>{formatPrice(priceRange[1])}</span>
              </div>
            </div>
          </div>

          {/* Days filter */}
          {dayOptions.length > 0 && (
            <div>
              <label className="font-semibold flex items-center gap-2 text-gray-700">
                <Calendar className="w-4 h-4" /> Available Days
              </label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {dayOptions.map((day) => (
                  <button
                    key={day}
                    onClick={() => {
                      toggleDay(day)
                      onClose() // Close sidebar after selection
                    }}
                    className={`p-2 rounded-lg border text-sm ${
                      selectedDays.includes(day)
                        ? 'bg-green-100 border-green-500 text-green-800'
                        : 'border-gray-200'
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Modern Pagination Component
interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  totalItems: number
  itemsPerPage: number
  siblingCount?: number
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
  siblingCount = 1,
}) => {
  // Generate page numbers with ellipsis
  const paginationRange = useMemo(() => {
    const totalPageNumbers = siblingCount + 5

    if (totalPages <= totalPageNumbers) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages)

    const shouldShowLeftDots = leftSiblingIndex > 2
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
      return [...leftRange, '...', totalPages]
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount
      const rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => totalPages - rightItemCount + i + 1
      )
      return [1, '...', ...rightRange]
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      )
      return [1, '...', ...middleRange, '...', totalPages]
    }

    return []
  }, [currentPage, totalPages, siblingCount])

  if (totalPages <= 1) return null

  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 px-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
      {/* Items counter */}
      <div className="text-sm text-gray-600">
        Showing <span className="font-semibold">{startItem}</span> to{' '}
        <span className="font-semibold">{endItem}</span> of{' '}
        <span className="font-semibold">{totalItems}</span> results
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-2">
        {/* Previous button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-1">
          {paginationRange.map((pageNumber, index) => {
            if (pageNumber === '...') {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="px-3 py-2 text-gray-500"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </span>
              )
            }

            const page = pageNumber as number
            return (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`min-w-[40px] h-10 px-3 rounded-lg border transition-all duration-200 ${
                  currentPage === page
                    ? 'bg-purple-600 border-purple-600 text-white shadow-lg transform scale-105'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-purple-300'
                }`}
              >
                {page}
              </button>
            )
          })}
        </div>

        {/* Next button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Page size selector (optional) */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>
          Page {currentPage} of {totalPages}
        </span>
      </div>
    </div>
  )
}

// Items per page selector component
interface ItemsPerPageSelectorProps {
  itemsPerPage: number
  onChange: (value: number) => void
  options?: number[]
}

const ItemsPerPageSelector: React.FC<ItemsPerPageSelectorProps> = ({
  itemsPerPage,
  onChange,
  options = [9, 18, 27, 36],
}) => {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-gray-600">Show:</span>
      <select
        value={itemsPerPage}
        onChange={(e) => onChange(Number(e.target.value))}
        className="border rounded-lg px-3 py-1 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span className="text-gray-600">per page</span>
    </div>
  )
}

// Metadata is defined in layout.tsx (server component) for this route segment

// Generate JSON-LD for the activities page
function generateActivitiesJsonLd(activities: Activity[] = []) {
  const activitiesJsonLd = activities.map((activity, index) => {
    const option = activity.options?.[0]
    const price = option?.rates?.[0]?.totalFares?.amount || '0'
    const currency = option?.rates?.[0]?.totalFares?.currency || 'USD'
    const image =
      activity.content?.media?.images?.[0] || '/placeholder-activity.jpg'

    return generateActivityStructuredData({
      name: activity.name,
      description:
        activity.content?.description || 'Experience this amazing activity',
      image: image.startsWith('http')
        ? image
        : `${process.env.NEXT_PUBLIC_SITE_URL}${image}`,
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/packages/activity/details?activity_code=${activity.code}`,
      location: {
        name: activity.country?.destinations?.[0]?.name || 'Various Locations',
        address: activity.country?.destinations?.[0]?.name || '',
      },
      offers: {
        price: price.toString(),
        priceCurrency: currency,
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/packages/activity/details?activity_code=${activity.code}`,
      },
      duration: option?.duration || '',
      activityType: activity.type ? [activity.type] : [],
    })
  })

  return JSON.stringify(activitiesJsonLd)
}

const hasDatePassed = (dateString: string): boolean => {
  const [year, month, day] = dateString.split('-').map(Number)
  const inputDate = new Date(year, month - 1, day) // Create date at midnight
  const today = new Date()
  today.setHours(0, 0, 0, 0) // Normalize to midnight

  return inputDate < today
}

export default function EnhancedSightseeingPage() {
  const {
    searchFilters,
    setSessionId,
    setSearchResults,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useSightseeingStore()

  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [isWishlistOpen, setWishlistOpen] = useState(false)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(9)

  // State for option modal
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(
    null
  )
  const [isOptionModalOpen, setIsOptionModalOpen] = useState(false)

  // ✅ FIX: Set appropriate price range based on actual data
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedDuration, setSelectedDuration] = useState('')
  const [priceRange, setPriceRange] = useState([0, 200000]) // Increased max range
  const [selectedDays, setSelectedDays] = useState<string[]>([])

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [
    query,
    selectedCity,
    selectedType,
    selectedCategory,
    selectedDuration,
    priceRange,
    selectedDays,
    sortBy,
  ])

  // React Query for data fetching
  const {
    data: activitiesResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['sightseeingActivities', searchFilters],
    queryFn: async () => {
      if (!searchFilters) {
        return { activities: [], sessionId: '' }
      }

      try {
        if (hasDatePassed(searchFilters.from_date)) {
          console.log('Modifiying past date====')
          // Today's date
          const today = new Date()
          const tomorrow = new Date(today)
          tomorrow.setDate(tomorrow.getDate() + 1)

          const formattedToday = today.toISOString().split('T')[0]
          const formattedTomorrow = tomorrow.toISOString().split('T')[0]

          searchFilters.from_date = formattedToday
          searchFilters.to_date = formattedTomorrow
        }

        console.log('Payload ===>>', searchFilters)

        const response = await clientApi.search(searchFilters)
        return response
      } catch (error) {
        console.error('API error:', error)
        throw error
      }
    },
    refetchOnWindowFocus: false,
  })
  console.log('Activities >>====>> ', activitiesResponse)
  // Separate useEffect for store updates
  useEffect(() => {
    if (activitiesResponse) {
      const activities =
        activitiesResponse.activities ||
        (activitiesResponse.activity ? [activitiesResponse.activity] : [])
      const sessionId = activitiesResponse.sessionId || ''
      setSearchResults(activities)
      setSessionId(sessionId)
    }
  }, [activitiesResponse, setSearchResults, setSessionId])

  // Safe data extraction
  const searchResults = useMemo(() => {
    if (!activitiesResponse) {
      return []
    }

    let activities = []

    if (Array.isArray(activitiesResponse)) {
      activities = activitiesResponse
    } else if (Array.isArray(activitiesResponse.activities)) {
      activities = activitiesResponse.activities
    } else if (activitiesResponse.activity) {
      activities = [activitiesResponse.activity]
    } else if (Array.isArray(activitiesResponse.data)) {
      activities = activitiesResponse.data
    }

    return activities
  }, [activitiesResponse])

  const router = useRouter()

  // HANDLE OPTION SELECTION AND REDIRECT
  const handleSelectOption = (activity: Activity, selectedOption: string) => {
    setIsOptionModalOpen(false)
    setSelectedActivity(null)

    const encodedActivity = encodeURIComponent(activity.code)
    const encodedOption = encodeURIComponent(selectedOption)
    router.push(
      `/packages/activity/details?activity_code=${encodedActivity}&option_code=${encodedOption}`
    )
  }

  // OPEN OPTION MODAL
  const handleOpenOptionModal = (activity: Activity) => {
    setSelectedActivity(activity)
    setIsOptionModalOpen(true)
  }

  // ✅ FIX: Calculate dynamic price range based on actual data
  const dynamicPriceRange = useMemo(() => {
    if (searchResults.length === 0) return [0, 200000]

    const prices = searchResults
      .flatMap(
        (activity) =>
          activity.options?.map((option) => {
            const priceStr = option?.rates?.[0]?.totalFares?.amount
            return priceStr && priceStr !== 'N/A' ? parseFloat(priceStr) : 0
          }) || []
      )
      .filter((price) => price > 0)

    if (prices.length === 0) return [0, 200000]

    const minPrice = Math.floor(Math.min(...prices) * 0.9) // 10% below min
    const maxPrice = Math.ceil(Math.max(...prices) * 1.1) // 10% above max

    return [minPrice, maxPrice]
  }, [searchResults])

  // Update price range when data loads
  useEffect(() => {
    if (searchResults.length > 0 && dynamicPriceRange[1] > priceRange[1]) {
      setPriceRange(dynamicPriceRange)
    }
  }, [searchResults, dynamicPriceRange])

  // Derived data for filters
  const cityOptions = useMemo(() => {
    const citySet = new Set<string>()
    searchResults.forEach((activity) => {
      if (activity?.country?.destinations) {
        activity.country.destinations.forEach((d: any) => {
          if (d.name) citySet.add(d.name)
        })
      }
    })
    return Array.from(citySet)
  }, [searchResults])

  const durationOptions = useMemo(() => {
    const durations = new Set<string>()
    searchResults.forEach((activity) => {
      activity.options?.forEach((opt: any) => {
        if (opt.duration) {
          if (opt.duration.includes('HOUR')) durations.add('HOUR')
          if (opt.duration.includes('DAY')) durations.add('DAY')
        }
      })
    })
    return Array.from(durations)
  }, [searchResults])

  const typeOptions = useMemo(() => {
    const types = new Set<string>()
    searchResults.forEach((activity) => {
      if (activity.type) types.add(activity.type)
    })
    return Array.from(types)
  }, [searchResults])

  // ✅ REFACTORED: Category filter logic
  const categoryOptions = useMemo(() => {
    const categorySet = new Set<string>()
    searchResults.forEach((activity) => {
      // Check if activity has categories array
      if (Array.isArray(activity.content?.categories)) {
        activity.content.categories.forEach((category: string) => {
          if (category && typeof category === 'string') {
            categorySet.add(category)
          }
        })
      }
    })
    return Array.from(categorySet).sort()
  }, [searchResults])

  const dayOptions = useMemo(() => {
    const days = new Set<string>()
    searchResults.forEach((activity) => {
      activity.operationDays?.forEach((day: any) => {
        if (day.name) days.add(day.name)
      })
    })
    return Array.from(days)
  }, [searchResults])

  // Reset filters
  const clearFilters = () => {
    setSelectedCity('')
    setSelectedType('')
    setSelectedCategory('')
    setSelectedDuration('')
    setPriceRange(dynamicPriceRange) // Reset to dynamic range
    setSelectedDays([])
    setQuery('')
    setCurrentPage(1)
  }

  // Toggle day selection
  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    )
  }

  // ✅ FIX: Corrected filtering logic with proper category filtering
  const filteredActivities = useMemo(() => {
    if (!searchResults || searchResults.length === 0) {
      return []
    }

    const filtered = searchResults.filter((activity) => {
      if (!activity) return false

      // Match query
      const matchesQuery =
        !query ||
        activity.name?.toLowerCase().includes(query.toLowerCase()) ||
        activity.content?.description
          ?.toLowerCase()
          .includes(query.toLowerCase())

      // Match city
      const matchesCity =
        !selectedCity ||
        activity.country?.destinations?.some((d: any) =>
          d.name?.toLowerCase().includes(selectedCity.toLowerCase())
        )

      // Match type
      const matchesType = !selectedType || activity.type === selectedType

      // ✅ REFACTORED: Category filtering - check if activity has the selected category in its categories array
      const matchesCategory =
        !selectedCategory ||
        (Array.isArray(activity.content?.categories) &&
          activity.content.categories.includes(selectedCategory))

      // Match duration
      const matchesDuration =
        !selectedDuration ||
        activity.options?.some((opt: any) =>
          opt.duration?.includes(selectedDuration)
        )

      // ✅ FIX: Proper price handling with dynamic range
      const matchesPrice =
        activity.options?.some((option) => {
          const priceStr = option?.rates?.[0]?.totalFares?.amount
          const price =
            priceStr && priceStr !== 'N/A' ? parseFloat(priceStr) : 0
          return price >= priceRange[0] && price <= priceRange[1]
        }) || false

      // Match days
      const matchesDays =
        selectedDays.length === 0 ||
        activity.operationDays?.some((day: any) =>
          selectedDays.includes(day.name)
        )

      const shouldInclude =
        matchesQuery &&
        matchesCity &&
        matchesType &&
        matchesCategory &&
        matchesDuration &&
        matchesPrice &&
        matchesDays

      return shouldInclude
    })

    // Sorting
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'price') {
        const priceA = parseFloat(
          a.options?.[0]?.rates?.[0]?.totalFares?.amount || '0'
        )
        const priceB = parseFloat(
          b.options?.[0]?.rates?.[0]?.totalFares?.amount || '0'
        )
        return priceA - priceB
      }
      if (sortBy === 'duration') {
        const durationA = a.options?.[0]?.duration || ''
        const durationB = b.options?.[0]?.duration || ''
        return durationA.localeCompare(durationB)
      }
      return a.name?.localeCompare(b.name || '') || 0
    })

    return sorted
  }, [
    searchResults,
    query,
    sortBy,
    selectedCity,
    selectedType,
    selectedCategory,
    selectedDuration,
    priceRange,
    selectedDays,
  ])

  // Pagination calculations
  const paginatedActivities = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredActivities.slice(startIndex, endIndex)
  }, [filteredActivities, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage)

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    // Scroll to top of results section
    const resultsSection = document.getElementById('show')
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Handle items per page change
  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage)
    setCurrentPage(1) // Reset to first page when changing items per page
  }

  // Format currency display
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)
  }

  // Generate JSON-LD for the activities
  const activitiesJsonLd = useMemo(() => {
    return generateActivitiesJsonLd(searchResults)
  }, [searchResults])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Option Selection Modal */}
      {selectedActivity && (
        <OptionModal
          isOpen={isOptionModalOpen}
          onClose={() => {
            setIsOptionModalOpen(false)
            setSelectedActivity(null)
          }}
          activity={selectedActivity}
          onSelectOptionCode={handleSelectOption}
        />
      )}

      {/* Mobile Filter Sidebar */}
      <MobileFilterSidebar
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDuration={selectedDuration}
        setSelectedDuration={setSelectedDuration}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        selectedDays={selectedDays}
        toggleDay={toggleDay}
        clearFilters={clearFilters}
        cityOptions={cityOptions}
        typeOptions={typeOptions}
        categoryOptions={categoryOptions}
        durationOptions={durationOptions}
        dayOptions={dayOptions}
        dynamicPriceRange={dynamicPriceRange}
        formatPrice={formatPrice}
      />

      {/* Structured Data for SEO */}
      <Script
        id="activities-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: activitiesJsonLd }}
      />

      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black/20 -z-10"></div>
        <div className="relative px-6 py-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            Discover Amazing Travel Experiences
          </h1>
          <p className="text-xl mb-8 text-blue-100">
            Find and book the best activities, tours, and experiences for your
            next adventure. Explore top destinations worldwide!
          </p>
        </div>
        <HolidayForm redirectPage={false} />
      </div>

      <WishlistSidebar
        isOpen={isWishlistOpen}
        onClose={() => setWishlistOpen(false)}
      />

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-4 lg:p-6 w-full max-w-7xl mx-auto">
  {/* Mobile Filter Toggle */}
  <Button
    onClick={() => setShowMobileFilters(true)}
    className="lg:hidden fixed bottom-6 right-6 z-50 rounded-full p-4 shadow-2xl"
    size="lg"
  >
    <Filter className="w-5 h-5" />
  </Button>

  {/* Desktop Sidebar filters */}
  <aside className="hidden lg:block w-full lg:w-80 flex-shrink-0 space-y-6 bg-white rounded-2xl shadow-xl p-6 h-fit sticky top-6">
    <div className="flex justify-between items-center">
      <h2 className="text-xl font-bold">Filters</h2>
      <Button variant="outline" size="sm" onClick={clearFilters}>
        Clear All
      </Button>
    </div>

    {/* City filter */}
    <div>
      <label className="font-semibold flex items-center gap-2 text-gray-700">
        <MapPin className="w-4 h-4" /> Destination
      </label>
      <select
        className="w-full border rounded-xl p-3 mt-2 text-sm lg:text-base"
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.target.value)}
      >
        <option value="">All destinations</option>
        {cityOptions.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>

    {/* Type filter */}
    <div>
      <label className="font-semibold flex items-center gap-2 text-gray-700">
        <Sparkles className="w-4 h-4" /> Activity Type
      </label>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {typeOptions.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedType(selectedType === t ? '' : t)}
            className={`p-2 rounded-lg border-2 text-xs lg:text-sm ${
              selectedType === t
                ? 'bg-purple-100 border-purple-500 text-purple-800'
                : 'border-gray-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>

    {/* Category filter */}
    <div>
      <label className="font-semibold flex items-center gap-2 text-gray-700">
        <Sparkles className="w-4 h-4" /> Activity Category
      </label>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {categoryOptions.map((category) => (
          <button
            key={category}
            onClick={() =>
              setSelectedCategory(
                selectedCategory === category ? '' : category
              )
            }
            className={`p-2 rounded-lg border-2 text-xs lg:text-sm ${
              selectedCategory === category
                ? 'bg-purple-100 border-purple-500 text-purple-800'
                : 'border-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>

    {/* Duration filter */}
    <div>
      <label className="font-semibold flex items-center gap-2 text-gray-700">
        <Clock className="w-4 h-4" /> Duration
      </label>
      <select
        className="w-full border rounded-xl p-3 mt-2 text-sm lg:text-base"
        value={selectedDuration}
        onChange={(e) => setSelectedDuration(e.target.value)}
      >
        <option value="">Any duration</option>
        {durationOptions.map((d) => (
          <option key={d} value={d}>
            {d === 'HOUR' ? 'Hours' : 'Days'}
          </option>
        ))}
      </select>
    </div>

    {/* Price Range Filter */}
    <div>
      <label className="font-semibold flex items-center gap-2 text-gray-700 text-sm lg:text-base">
        Price Range ({formatPrice(priceRange[0])} - {formatPrice(priceRange[1])})
      </label>
      <div className="space-y-2 mt-2">
        <input
          type="range"
          min={dynamicPriceRange[0]}
          max={dynamicPriceRange[1]}
          step="1000"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], parseInt(e.target.value)])
          }
          className="w-full"
        />
        <div className="flex justify-between text-xs lg:text-sm text-gray-600">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
      </div>
    </div>

    {/* Days filter */}
    {dayOptions.length > 0 && (
      <div>
        <label className="font-semibold flex items-center gap-2 text-gray-700">
          <Calendar className="w-4 h-4" /> Available Days
        </label>
        <div className="grid grid-cols-3 gap-2 mt-2">
          {dayOptions.map((day) => (
            <button
              key={day}
              onClick={() => toggleDay(day)}
              className={`p-2 rounded-lg border text-xs lg:text-sm ${
                selectedDays.includes(day)
                  ? 'bg-green-100 border-green-500 text-green-800'
                  : 'border-gray-200'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>
    )}
  </aside>

  {/* Main Results */}
  <div className="flex-1 min-w-0 space-y-4 lg:space-y-6">
    {/* Responsive Results Header */}
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 lg:p-6 shadow-lg space-y-4 lg:space-y-6 w-full border border-gray-200">
      {/* Summary + Wishlist */}
      <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h2 className="text-lg lg:text-xl xl:text-2xl font-bold text-gray-900 break-words">
            {filteredActivities.length} of {searchResults.length} Activities
          </h2>
          <p className="text-sm text-gray-600 mt-1 break-words">
            in {searchFilters?.cities?.name}
          </p>
          <p className="text-xs lg:text-sm text-gray-500 mt-1">
            Price range: {formatPrice(priceRange[0])} – {formatPrice(priceRange[1])}
          </p>
        </div>

        <Button
          onClick={() => setWishlistOpen(true)}
          className="flex items-center gap-2 bg-white text-gray-700 rounded-full px-3 lg:px-4 py-2 shadow-sm hover:bg-gray-50 transition flex-shrink-0 border border-gray-300 w-fit self-end xs:self-auto"
          size="sm"
        >
          <Heart className="w-4 h-4 lg:w-5 lg:h-5" />
          <span className="text-sm font-medium hidden xs:inline">
            Wishlist
          </span>
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative w-full">
        <Search className="absolute left-3 lg:left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 lg:w-5 lg:h-5" />
        <Input
          placeholder="Search activities..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 lg:pl-12 pr-4 py-2.5 lg:py-3 text-sm lg:text-base rounded-full border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Sort + Items Per Page */}
      <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-3 lg:gap-4">
        <div className="flex items-center gap-2 lg:gap-3 w-full xs:w-auto">
          <label
            htmlFor="sortBy"
            className="text-xs lg:text-sm text-gray-700 font-medium whitespace-nowrap flex-shrink-0"
          >
            Sort by:
          </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full xs:w-32 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="name">Name</option>
            <option value="price">Price</option>
            <option value="duration">Duration</option>
          </select>
        </div>

        <div className="w-full xs:w-auto">
          <ItemsPerPageSelector
            itemsPerPage={itemsPerPage}
            onChange={handleItemsPerPageChange}
          />
        </div>
      </div>
    </div>

    {/* Loader */}
    {isLoading && (
      <div className="grid gap-4 lg:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <ActivityCardSkeleton key={idx} />
        ))}
      </div>
    )}

    {/* Error */}
    {isError && (
      <div className="text-center py-8 lg:py-12 bg-white rounded-2xl shadow-lg">
        <p className="text-red-500 font-semibold text-sm lg:text-base">
          Error loading activities. Try again later.
        </p>
      </div>
    )}

    {/* No Results but data exists */}
    {!isLoading &&
      !isError &&
      filteredActivities.length === 0 &&
      searchResults.length > 0 && (
        <div className="text-center py-8 lg:py-12 bg-white rounded-2xl shadow-lg">
          <Search className="h-8 w-8 lg:h-12 lg:w-12 text-gray-400 mx-auto mb-3 lg:mb-4" />
          <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-2">
            No activities match your current filters
          </h3>
          <p className="text-gray-600 text-sm lg:text-base mb-4 px-4">
            Try adjusting the price range or other filters. Current range:{' '}
            {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
          </p>
          <Button onClick={clearFilters} variant="outline" size="sm" className="text-sm">
            Reset to default range
          </Button>
        </div>
      )}

    {/* No data at all */}
    {!isLoading && !isError && searchResults.length === 0 && (
      <div className="text-center py-8 lg:py-12 bg-white rounded-2xl shadow-lg">
        <MapPin className="h-8 w-8 lg:h-12 lg:w-12 text-gray-400 mx-auto mb-3 lg:mb-4" />
        <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-2">
          No activities available
        </h3>
        <p className="text-gray-600 text-sm lg:text-base px-4">
          There are no activities matching your current search criteria.
        </p>
      </div>
    )}

    {/* Results */}
    {!isLoading && !isError && filteredActivities.length > 0 && (
      <>
        <div className="grid gap-4 lg:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          {paginatedActivities.map((activity, index) => {
            const option = activity.options?.[0]
            const price = option?.rates?.[0]?.totalFares?.amount || 'N/A'
            const currency =
              option?.rates?.[0]?.totalFares?.currency || ''
            const img =
              activity.content?.media?.images?.[0] ||
              '/placeholder-activity.jpg'

            const inWishlist = isInWishlist(activity.code)
            const opDays =
              activity.operationDays
                ?.map((d: any) => d.name.slice(0, 3))
                .join(', ') || ''

            // Check if activity has multiple options
            const hasMultipleOptions = (activity.options?.length || 0) > 1

            return (
              <Card
                key={activity.code}
                className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden group flex flex-col h-full"
              >
                {/* Image Section */}
                <CardHeader className="relative p-0 flex-shrink-0">
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <Image
                      src={img}
                      alt={`${activity.name} - ${activity.type} experience in ${activity.country?.destinations?.[0]?.name || 'this location'} | GlobalBushTravel`}
                      width={400}
                      height={250}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority={index < 3}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />

                    {/* Wishlist Button */}
                    <button
                      onClick={() =>
                        inWishlist
                          ? removeFromWishlist(activity.code)
                          : addToWishlist(activity)
                      }
                      className={`absolute top-2 right-2 p-1.5 lg:p-2 rounded-full shadow-lg transition-all ${
                        inWishlist
                          ? 'bg-red-500 text-white animate-pulse'
                          : 'bg-white/90 hover:bg-white text-gray-600'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4 lg:w-5 lg:h-5"
                        fill={inWishlist ? 'currentColor' : 'none'}
                      />
                    </button>

                    {/* Badges */}
                    <div className="absolute bottom-2 left-2 flex flex-wrap gap-1 lg:gap-2">
                      <span className="bg-black/70 text-white px-2 py-1 rounded-full text-xs backdrop-blur-sm">
                        {activity.type}
                      </span>
                      {hasMultipleOptions && (
                        <span className="bg-purple-600 text-white px-2 py-1 rounded-full text-xs backdrop-blur-sm">
                          {activity.options?.length} Options
                        </span>
                      )}
                    </div>
                  </div>
                </CardHeader>

                {/* Content Section */}
                <CardContent className="p-3 lg:p-4 flex flex-col flex-grow">
                  {/* Title and Description */}
                  <div className="flex-grow">
                    <h2
                      className="font-bold text-base lg:text-lg line-clamp-2 group-hover:text-purple-600 transition-colors mb-2"
                      itemProp="name"
                    >
                      {activity.name}
                    </h2>

                    <div
                      className="text-xs lg:text-sm text-gray-600 line-clamp-3 mb-3 leading-relaxed"
                      itemProp="description"
                    >
                      <SafeHtml
                        html={
                          activity.content?.description ||
                          `Experience this amazing ${activity.type || 'activity'} in ${activity.country?.destinations?.[0]?.name || 'a beautiful location'}`
                        }
                      />
                    </div>

                    {/* Features Section */}
                    {activity.content?.fearures?.length > 0 && (
                      <div className="mb-3">
                        <div className="space-y-2">
                          {activity.content.fearures
                            .slice(0, 2)
                            .map((item, index) => (
                              <div
                                key={index}
                                className="border border-gray-200 rounded-lg p-2 lg:p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                              >
                                <h3 className="font-semibold text-purple-700 text-xs lg:text-sm mb-1 lg:mb-2 flex items-center gap-1 lg:gap-2">
                                  <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                                  <span className="line-clamp-1">{item.type}</span>
                                </h3>

                                <div className="space-y-1 text-xs">
                                  {/* Included Items */}
                                  {item.included.length > 0 && (
                                    <div className="flex items-center gap-1 text-green-700">
                                      <Check className="w-3 h-3 flex-shrink-0" />
                                      <span className="line-clamp-1">
                                        {item.included[0]}
                                        {item.included.length > 1 &&
                                          ` +${item.included.length - 1} more`}
                                      </span>
                                    </div>
                                  )}

                                  {/* Excluded Items */}
                                  {item.included.length === 0 &&
                                    item.excluded.length > 0 && (
                                      <div className="flex items-center gap-1 text-red-700">
                                        <X className="w-3 h-3 flex-shrink-0" />
                                        <span className="line-clamp-1">
                                          {item.excluded[0]}
                                          {item.excluded.length > 1 &&
                                            ` +${item.excluded.length - 1} more`}
                                        </span>
                                      </div>
                                    )}
                                </div>
                              </div>
                            ))}

                          {/* Show more indicator */}
                          {activity.content.fearures.length > 2 && (
                            <div className="text-center">
                              <span className="text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                                +{activity.content.fearures.length - 2} more features
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Meta Information */}
                  <div className="flex items-center gap-2 text-xs lg:text-sm text-gray-500 mb-3 pt-2 border-t border-gray-100">
                    {option?.duration && (
                      <span className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-full">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs">
                          {option.rates[0].operationDates.length > 1
                            ? option.rates[0].operationDates.length + ' Days'
                            : option.rates[0].operationDates.length + ' Day'}
                        </span>
                      </span>
                    )}
                    {opDays && (
                      <span className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                        <Calendar className="w-3 h-3" />
                        <span className="text-xs">{opDays}</span>
                      </span>
                    )}
                  </div>

                  {/* Price and CTA */}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                    <div className="flex flex-col">
                      <div itemScope itemType="https://schema.org/Offer">
                        <meta
                          itemProp="price"
                          content={price !== 'N/A' ? price : '0'}
                        />
                        <meta
                          itemProp="priceCurrency"
                          content={currency}
                        />
                        <span className="text-lg lg:text-xl font-bold text-purple-600">
                          {price !== 'N/A'
                            ? `${currency} ${formatPrice(parseFloat(price))}`
                            : 'Price on request'}
                        </span>
                        {hasMultipleOptions && (
                          <p className="text-xs text-gray-500 mt-1">
                            Starting from
                          </p>
                        )}
                      </div>
                      {!hasMultipleOptions && option?.duration && (
                        <p className="text-xs text-gray-500 mt-1">
                          {option.duration.includes('HOUR')
                            ? option.duration.replace('HOUR', 'Hours')
                            : option.duration.replace('DAY', 'Days')}
                        </p>
                      )}
                    </div>

                    <Button
                      className="bg-purple-600 hover:bg-purple-700 text-white whitespace-nowrap text-xs lg:text-sm px-3 lg:px-4 py-1.5 lg:py-2"
                      onClick={() => {
                        if (hasMultipleOptions) {
                          handleOpenOptionModal(activity)
                        } else {
                          const singleOption = activity.options?.[0]
                          if (singleOption) {
                            handleSelectOption(
                              activity,
                              singleOption.code
                            )
                          }
                        }
                      }}
                    >
                      <Info className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2" />
                      {hasMultipleOptions ? 'Options' : 'View'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Modern Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={filteredActivities.length}
          itemsPerPage={itemsPerPage}
          siblingCount={1}
        />
      </>
    )}
  </div>
</div>
    </div>
  )
}
