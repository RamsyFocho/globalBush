'use client'
import React, { useState } from 'react'
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Star,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Info,
  Check,
  X,
  CheckCircle,
  XCircle,
  ChevronDown,
} from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSightseeingStore } from '@/stores/sightseeingStore'
import { useQuery } from '@tanstack/react-query'
import { clientApi } from '@/lib/api/activity/clientApi'
import { toast } from 'react-toastify'
import { Breadcrumb } from '@/components/breadcrumb'

const ActivityDetailsPage = () => {
  const searchParams = useSearchParams()
  const activityCode = searchParams.get('activity_code')
  const optionCode = searchParams.get('option_code')
  const { sessionId, searchFilters, selectedActivity, setBookingReq } =
    useSightseeingStore()
  const [isExpanded, setIsExpanded] = useState(false)

  const payload = {
    session_id: sessionId,
    activity_code: activityCode,
    option_code: optionCode,
  }
  // console.log("building Booking payload init =>",{
  //   session_id:sessionId,
  //   option_code:optionCode,
  //   paxes: searchFilters?.paxes,
  //   selectedActivity,
  //   from: searchFilters?.from_date,
  //   to: searchFilters?.to_date,
  // })

  // Fetch details with React Query
  const { data, isLoading, error } = useQuery({
    queryKey: ['activity-details', activityCode, optionCode, sessionId],
    queryFn: () => clientApi.details(payload),
    enabled: !!activityCode && !!optionCode && !!sessionId,
  })
  const router = useRouter()

  // States
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedRate, setSelectedRate] = useState(null)
  const [answers, setAnswers] = useState([])

  const [bookingStep, setBookingStep] = useState('selection')

  const activity = data?.activity
  const selectedOption =
    activity?.options?.find((o: any) => o.code === optionCode) ||
    activity?.options?.[0]
  const images = activity?.content?.media?.images || []
  const rates = selectedOption?.rates || []
  console.log('Rates ====>>', rates)
  const routes = activity?.content?.routes || []
  const operationDays = activity?.operationDays || []
  const duration = selectedOption?.duration || ''
  const meetingPoint =
    activity?.content?.location?.startingPoints?.[0]?.meetingPoint
  const meetingAddress = meetingPoint
    ? `${meetingPoint.address || ''} ${meetingPoint.city || ''}`.trim() ||
      'To be confirmed'
    : 'To be confirmed'
  const questions = selectedOption?.questions

  const minFare = (() => {
    if (!rates || rates.length === 0) return null
    let best = null as null | { amount: string; currency: string }
    rates.forEach((r: any) => {
      if (r?.totalFares?.amount) {
        if (
          !best ||
          parseFloat(r.totalFares.amount) < parseFloat(best.amount)
        ) {
          best = {
            amount: r.totalFares.amount,
            currency: r.totalFares.currency,
          }
        }
      }
    })
    return best
  })()

  // console.log(questions)
  // console.log('====Activity Data====', data)
  // console.log('minFare ===>>', minFare)
  // console.log('activity ===>>', activity)
  // console.log(
  //   'activity?.country?.destinations?.[0]?.name ===>>',
  //   activity?.country?.destinations?.[0]?.name
  // )

  const formatCurrency = (
    amount: string | number | null | undefined,
    currency?: string
  ): string => {
    if (!amount) return 'N/A'
    const formatted = parseFloat(amount as any).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    return `${formatted} ${currency || ''}`
  }

  const formatDate = (dateString: string | null | undefined): string => {
    if (!dateString) return 'N/A'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch {
      return dateString
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleBooking = () => {
    if (!selectedRate) {
      alert('Please select a time slot')
      return
    }
    setBookingStep('details')
  }

  const confirmBooking = () => {
    if (answers.length != questions.length) {
      toast.warning('Please provide your answers')
      return
    }
    // alert(`Booking confirmed!\nTime: ${selectedRate.rateSessions?.[0]?.name || 'N/A'}\nHotel: ${answers}`);
    // console.log("Creds =>>", {
    //   answers,
    //   rateKey: selectedRate?.rateKey,
    //   optionCode,
    //   sessionId,
    //   paxes: searchFilters?.paxes,
    //   from: searchFilters?.from_date,
    //   to: searchFilters?.to_date,
    //   selectedActivity,z
    // });
    setBookingReq({
      answers,
      questions: activity.options[0].questions,
      rateKey: selectedRate?.rateKey,
      optionCode,
      sessionId,
      paxes: searchFilters?.paxes,
      from: searchFilters?.from_date,
      to: searchFilters?.to_date,
      selectedActivity,
      // >>>>>>>>>>>>>>>>>>>
      destination: activity?.country?.destinations?.[0]?.name || '', // Not available in provided data
      totalAmount: minFare?.amount || 0, // Not available in provided data
      currency: minFare?.currency || '', // Not available
      // <<<<<<<<<<<<<<<<<<
    })

    console.log('bookingReq ===>>', {
      answers,
      questions: activity.options[0].questions,
      rateKey: selectedRate?.rateKey,
      optionCode,
      sessionId,
      paxes: searchFilters?.paxes,
      from: searchFilters?.from_date,
      to: searchFilters?.to_date,
      selectedActivity,
      // >>>>>>>>>>>>>>>>>>>
      destination: activity?.country?.destinations?.[0]?.name || '', // Not available in provided data
      totalAmount: minFare?.amount || 0, // Not available in provided data
      currency: minFare?.currency || '', // Not available
    })

    setBookingStep('selection')
    setAnswers([])
    setSelectedRate(null)
    router.push('/packages/activity/booking')
  }

  const parseDescription = (desc: string) => {
    if (!desc) return ''
    return desc.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading activity details...</p>
        </div>
      </div>
    )
  }

  if (error || !activity) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <X className="w-8 h-8 text-red-600" />
          </div>
          <p className="mt-4 text-gray-600">Failed to load activity details</p>
          <p className="mt-2 text-red-600 font-bold">{data.error}</p>

          <div className="flex gap-4">
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => router.push('/packages/activity')}
              className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Go back
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-fuchsia-50">
      {/* breadcrumb */}
      <Breadcrumb className="mb-4" />
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {activity?.name || 'Tour Activity'}
              </h1>
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-purple-600" />
                <span>
                  {activity?.country?.destinations?.[0]?.name || 'Location'},{' '}
                  {activity?.country?.name || 'Country'}
                </span>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-purple-600 fill-purple-600" />
              <span className="font-semibold text-purple-700">
                Premium Tour
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            {images.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="relative aspect-video">
                  <img
                    src={images[currentImageIndex]}
                    alt={`Tour image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                      >
                        <ChevronLeft className="w-6 h-6 text-purple-600" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                      >
                        <ChevronRight className="w-6 h-6 text-purple-600" />
                      </button>
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-all ${
                              idx === currentImageIndex
                                ? 'bg-white w-8'
                                : 'bg-white/60 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About This Tour
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {parseDescription(activity?.content?.description)}
              </p>
            </div>

            {/* Route & Points of Interest */}
            {routes.length > 0 && routes[0]?.points && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    Tour Route
                  </h2>
                </div>
                <div className="space-y-4">
                  {routes[0].points.map((point, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white font-bold">
                          {point.order || idx + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {point.pointOfInterest?.description ||
                            'Point of Interest'}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {point.pointOfInterest?.address || ''}{' '}
                          {point.pointOfInterest?.city || ''}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {routes[0].duration && (
                  <div className="mt-4 pt-4 border-t border-purple-100">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock className="w-5 h-5 text-purple-600" />
                      <span className="font-medium">
                        Duration: {routes[0].duration.replace('.0', '')}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
            {/* features here is represented as fearures */}
            <div className="space-y-4 text-sm text-gray-800">
              {activity?.content?.fearures.map((item, index) => (
                <div
                  key={index}
                  className="border border-gray-300 rounded-md p-4 bg-white shadow-sm"
                >
                  <h3 className="font-semibold text-purple-700 mb-2">
                    {item.type}
                  </h3>

                  {item.included.length > 0 && (
                    <div className="space-y-1">
                      {item.included.map((inc, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="text-green-600 w-4 h-4 mt-1" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.excluded.length > 0 && (
                    <div className="space-y-1 mt-2">
                      {item.excluded.map((exc, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <XCircle className="text-red-600 w-4 h-4 mt-1" />
                          <span>{exc}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* Important Information */}
            {activity?.content?.importantInfo &&
              activity.content.importantInfo.length > 0 && (
                <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl shadow-lg p-6 border border-purple-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Info className="w-6 h-6 text-purple-600" />
                    <h2 className="text-2xl font-bold text-gray-900">
                      Important Information
                    </h2>
                  </div>
                  <div className="space-y-2">
                    {activity.content.importantInfo.map((info, idx) => (
                      <p
                        key={idx}
                        className="text-gray-700"
                        dangerouslySetInnerHTML={{ __html: info }}
                      />
                    ))}
                  </div>
                </div>
              )}
          </div>

          {/* Sidebar - Booking */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Pricing Card */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-purple-100">
                <div className="text-center mb-6">
                  <p className="text-sm text-gray-600 mb-2">Starting from</p>
                  <p className="text-4xl font-bold text-purple-700">
                    {minFare
                      ? formatCurrency(minFare.amount, minFare.currency)
                      : 'N/A'}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">per person</p>
                </div>

                {bookingStep === 'selection' && (
                  <>
                    <div className="space-y-3 mb-6">
                      <label className="text-sm font-semibold text-gray-700 block">
                        Select a Rate
                      </label>

                      {rates.map((rate: any, idx: number) => {
                        const session =
                          rate?.rateSessions?.[0]?.name ||
                          rate?.rateSessions?.[0]?.code ||
                          'Standard Rate'
                        const operationDates = rate?.operationDates || []
                        const totalFares = rate?.totalFares
                        const fareBreakdown = rate?.fareBreakdown || []
                        const cancellationPolicies =
                          operationDates[0]?.cancellationPolicies || []

                        // Extract fare types
                        const adultFare = fareBreakdown.find(
                          (f: any) => f.paxType === 'ADULT'
                        )
                        const childFares = fareBreakdown.filter(
                          (f: any) =>
                            f.paxType === 'CHILD' && parseFloat(f.amount) > 0
                        )
                        const infantFares = fareBreakdown.filter(
                          (f: any) =>
                            f.paxType === 'CHILD' && parseFloat(f.amount) === 0
                        )

                        // Get date range
                        const getDateRange = () => {
                          if (operationDates.length === 0) return null
                          const start = operationDates[0]?.from
                          const end =
                            operationDates[operationDates.length - 1]?.to
                          if (start === end) return formatDate(start)
                          return `${formatDate(start)} - ${formatDate(end)}`
                        }

                        const dateRange = getDateRange()
                        const availableDatesCount = operationDates.length

                        return (
                          <div
                            key={rate?.rateKey || idx}
                            className={`border rounded-lg transition-all ${
                              selectedRate?.rateKey === rate.rateKey
                                ? 'border-gray-400 bg-gray-25'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            {/* Clean Header */}
                            <button
                              onClick={() => setIsExpanded(!isExpanded)}
                              className="w-full p-4 text-left"
                            >
                              <div className="flex items-start justify-between gap-4">
                                {/* Left Content */}
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-3">
                                    <div
                                      className={`w-3 h-3 rounded-full border-2 ${
                                        selectedRate?.rateKey === rate.rateKey
                                          ? 'bg-gray-800 border-gray-800'
                                          : 'border-gray-300'
                                      }`}
                                    />
                                    <h4 className="font-medium text-gray-900 text-base">
                                      {session}
                                    </h4>
                                  </div>

                                  <div className="space-y-1 ml-5">
                                    {dateRange && (
                                      <p className="text-sm text-gray-600">
                                        {dateRange}
                                      </p>
                                    )}

                                    {availableDatesCount > 0 && (
                                      <p className="text-xs text-gray-500">
                                        {availableDatesCount} available date
                                        {availableDatesCount > 1 ? 's' : ''}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {/* Right Content */}
                                <div className="flex items-center gap-4">
                                  <div className="text-right">
                                    <div className="text-lg font-semibold text-gray-900">
                                      {totalFares
                                        ? formatCurrency(
                                            totalFares.amount,
                                            totalFares.currency
                                          )
                                        : 'N/A'}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      Total
                                    </div>
                                  </div>

                                  <ChevronDown
                                    className={`w-5 h-5 text-gray-400 transition-transform ${
                                      isExpanded ? 'rotate-180' : ''
                                    }`}
                                  />
                                </div>
                              </div>
                            </button>

                            {/* Expandable Content */}
                            {isExpanded && (
                              <div className="px-4 pb-4 border-t border-gray-100">
                                <div className="pt-4 space-y-4">
                                  {/* Fare Breakdown */}
                                  {(adultFare || childFares.length > 0) && (
                                    <div>
                                      <h5 className="text-xs font-medium text-gray-700 mb-3 uppercase tracking-wide">
                                        Price Breakdown
                                      </h5>
                                      <div className="space-y-2">
                                        {adultFare && (
                                          <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                              Adult
                                            </span>
                                            <span className="font-medium">
                                              {formatCurrency(
                                                adultFare.amount,
                                                adultFare.currency
                                              )}
                                            </span>
                                          </div>
                                        )}

                                        {childFares.map(
                                          (child: any, index: number) => (
                                            <div
                                              key={index}
                                              className="flex justify-between text-sm"
                                            >
                                              <span className="text-gray-600">
                                                Child ({child.ageFrom}-
                                                {child.ageTo})
                                              </span>
                                              <span className="font-medium">
                                                {formatCurrency(
                                                  child.amount,
                                                  child.currency
                                                )}
                                              </span>
                                            </div>
                                          )
                                        )}

                                        {infantFares.length > 0 && (
                                          <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                              Infant (0-{infantFares[0].ageTo})
                                            </span>
                                            <span className="font-medium text-gray-500">
                                              Free
                                            </span>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}

                                  {/* Rate Details */}
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    {rate?.rateCode && (
                                      <div>
                                        <span className="text-gray-600 text-xs block mb-1">
                                          Rate Code
                                        </span>
                                        <p className="font-medium">
                                          {rate.rateCode}
                                        </p>
                                      </div>
                                    )}

                                    {rate?.minimumDuration && (
                                      <div>
                                        <span className="text-gray-600 text-xs block mb-1">
                                          Duration
                                        </span>
                                        <p className="font-medium">
                                          {rate.minimumDuration}
                                        </p>
                                      </div>
                                    )}
                                  </div>

                                  {/* Cancellation Policy */}
                                  {cancellationPolicies.length > 0 && (
                                    <div>
                                      <h5 className="text-xs font-medium text-gray-700 mb-2 uppercase tracking-wide">
                                        Cancellation Policy
                                      </h5>
                                      <div className="text-sm text-gray-600 space-y-1">
                                        <p>
                                          Free cancellation until{' '}
                                          {formatDate(
                                            cancellationPolicies[0].dateFrom
                                          )}
                                        </p>
                                        <p className="font-medium">
                                          Fee:{' '}
                                          {formatCurrency(
                                            cancellationPolicies[0].amount,
                                            cancellationPolicies[0].currency
                                          )}{' '}
                                          after
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                  {/* Select Button */}
                                  <button
                                    onClick={() => {
                                      setSelectedRate(rate)
                                      setIsExpanded(false)
                                    }}
                                    className={`w-full py-3 px-4 text-sm font-medium rounded border transition-colors ${
                                      selectedRate?.rateKey === rate.rateKey
                                        ? 'bg-gray-800 text-white border-gray-800'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                    }`}
                                  >
                                    {selectedRate?.rateKey === rate.rateKey
                                      ? 'Selected'
                                      : 'Select Rate'}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    <button
                      onClick={handleBooking}
                      className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      Continue
                    </button>
                  </>
                )}

                {bookingStep === 'details' && (
                  <div className="space-y-4">
                    <button
                      onClick={() => setBookingStep('selection')}
                      className="flex items-center gap-2 text-purple-700 hover:text-purple-800 font-medium"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back to selection
                    </button>
                    {questions &&
                      questions.map((question, index) => (
                        <div key={index}>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            {question.code} {question.required ? '*' : ''}
                          </label>
                          <input
                            type="text"
                            value={answers[index]}
                            onChange={(e) => {
                              const updatedanswers = [...answers]
                              updatedanswers[index] = e.target.value
                              setAnswers(updatedanswers)
                              console.log('Inputed answers ==>', answers)
                            }}
                            placeholder={question.text || 'Your answers'}
                            required={!!question.required}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                          />
                        </div>
                      ))}

                    {answers.some((ans) => ans !== '') ? (
                      <button
                        onClick={confirmBooking}
                        className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
                      >
                        Proceed to Booking
                      </button>
                    ) : null}
                  </div>
                )}
              </div>

              {/* Quick Info */}
              <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg p-6 border border-purple-100">
                <h3 className="font-bold text-gray-900 mb-4">
                  Quick Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Tour Guide
                      </p>
                      <p className="text-sm text-gray-600">
                        {activity?.content?.guidingOption?.included
                          ? 'Included'
                          : 'Not included'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Operating Days
                      </p>
                      <p className="text-sm text-gray-600">
                        {operationDays
                          .map((d) => d.name.slice(0, 3))
                          .join(', ')}
                      </p>
                    </div>
                  </div>
                  {duration && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          Duration
                        </p>
                        <p className="text-sm text-gray-600">{duration}</p>
                      </div>
                    </div>
                  )}
                  {meetingAddress && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          Meeting Point
                        </p>
                        <p className="text-sm text-gray-600">
                          {meetingAddress}
                        </p>
                      </div>
                    </div>
                  )}
                  {selectedOption?.providerInformation?.name && (
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          Provider
                        </p>
                        <p className="text-sm text-gray-600">
                          {selectedOption.providerInformation.name}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ActivityDetailsPage
