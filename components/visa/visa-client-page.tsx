// components/visa/visa-client-page.tsx
'use client'

import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTravelStore } from '@/stores/useTravelStore'
import { getUserLocation } from '@/lib/utils/getUserLocation'
import { visaService } from '@/lib/api/visa/visaService'
import WorldMap from '@/components/WorldMap'
import { Countries } from '@/lib/utils/countries'

interface Props {
  destination: string
}

const VisaClientPage = ({ destination }: Props) => {
  console.log("Destination ", destination);
  const { passport, setPassport } = useTravelStore()
  const [destinationCode, setDestinationCode] = useState('')
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<
    'requirements' | 'global' | 'countries'
  >('requirements')

  useEffect(() => {
    setMounted(true)
  }, [])

  // 1️⃣ Detect user's passport if not set
  useEffect(() => {
    const detectPassport = async () => {
      if (!passport) {
        try {
          const loc = await getUserLocation()
          if (loc?.countryCode) {
            const userCountry = Countries.find(
              (country) => country.code === loc.countryCode
            )
            if (userCountry) {
              setPassport(userCountry.code)
            }
          }
        } catch (error) {
          console.error('Failed to detect location:', error)
        }
      }
    }
    if (mounted) detectPassport()
  }, [passport, setPassport, mounted])

  // Get destination code
  useEffect(() => {
    const getDestinationCode = () => {
      const destinationCountry = Countries.find(
        (country) => country.name.toLowerCase() === destination.toLowerCase()
      )
      if (destinationCountry) {
        setDestinationCode(destinationCountry.code)
      }
    }
    if (mounted) getDestinationCode()
  }, [destination, mounted])

  // 2️⃣ Fetch visa requirement
  const {
    data: visaData,
    isLoading: visaLoading,
    error: visaError,
  } = useQuery({
    queryKey: ['visa-requirement', passport, destinationCode],
    queryFn: () => visaService.checkVisaRequirement(passport!, destinationCode),
    enabled: !!passport && !!destinationCode && mounted,
  })

  // 3️⃣ Fetch visa map data
  const { data: mapData, isLoading: mapLoading } = useQuery({
    queryKey: ['visa-map', passport],
    queryFn: () => visaService.getVisaMap(passport!),
    enabled: !!passport && !!visaData && mounted,
  })

  // Enhanced loading state with skeleton
  if (visaLoading || !passport || !mounted) {
    return <LoadingSkeleton />
  }

  // Enhanced error state
  if (visaError) {
    return <ErrorState onRetry={() => window.location.reload()} />
  }

  const info = visaData?.data
  const rule = info?.visa_rules

  if (!info) {
    return <NoDataState />
  }

  // Enhanced Visa Rule display logic
  const { displayText, badgeColor } = getVisaDisplayInfo(rule)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/60 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3 bg-white/90 px-4 py-3 rounded-2xl shadow-sm border border-gray-100">
                <span className="text-3xl">
                  {Countries.find((c) => c.code === info.passport.code)?.flag}
                </span>
                <div>
                  <p className="text-sm text-gray-500">Traveling from</p>
                  <p className="font-semibold text-gray-900">
                    {info.passport.name}
                  </p>
                </div>
              </div>

              <div className="hidden lg:block text-gray-300">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>

              <div className="flex items-center space-x-3 bg-white/90 px-4 py-3 rounded-2xl shadow-sm border border-gray-100">
                <span className="text-3xl">
                  {
                    Countries.find((c) => c.code === info.destination.code)
                      ?.flag
                  }
                </span>
                <div>
                  <p className="text-sm text-gray-500">Traveling to</p>
                  <p className="font-semibold text-gray-900">
                    {info.destination.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 rounded-2xl text-white text-center lg:text-right">
              <p className="text-sm opacity-90">Visa Status</p>
              <p className="text-xl font-bold">{displayText}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <TabButton
              active={activeTab === 'requirements'}
              onClick={() => setActiveTab('requirements')}
              icon="📋"
              title="Visa Requirements"
            />
            <TabButton
              active={activeTab === 'global'}
              onClick={() => setActiveTab('global')}
              icon="🗺️"
              title="Global Visa Map"
            />
            <TabButton
              active={activeTab === 'countries'}
              onClick={() => setActiveTab('countries')}
              icon="🌍"
              title="All Countries"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Requirements Tab */}
        {activeTab === 'requirements' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Left Column - Visa Details */}
              <div className="xl:col-span-2 space-y-6">
                {/* Visa Status Card */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-200/60 p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Visa Requirements
                      </h2>
                      <p className="text-gray-600 mt-1">
                        Detailed entry requirements for your journey
                      </p>
                    </div>
                    <div
                      className={`px-6 py-3 rounded-2xl text-white font-bold text-lg ${badgeColor} text-center`}
                    >
                      {displayText}
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Mandatory Registration */}
                    {info?.mandatory_registration && (
                      <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                            <svg
                              className="w-6 h-6 text-amber-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                              />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-amber-900 mb-2">
                              Mandatory Registration Required
                            </h3>
                            <p className="text-amber-800 mb-4">
                              All travelers must complete the{' '}
                              <strong>
                                {info.mandatory_registration.name}
                              </strong>{' '}
                              before arrival. This is a mandatory step for
                              entry.
                            </p>
                            <a
                              href={info.mandatory_registration.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                            >
                              Complete Registration
                              <svg
                                className="w-4 h-4 ml-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Exception Rule */}
                    {info?.exception_rule && (
                      <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                            <svg
                              className="w-6 h-6 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-blue-900 mb-2">
                              Special Exception Available
                            </h3>
                            <p className="text-blue-800 mb-3">
                              {info.exception_rule.full_text ||
                                'Visa waiver available for travelers meeting specific criteria.'}
                            </p>
                            {info.exception_rule.link && (
                              <a
                                href={info.exception_rule.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                              >
                                View exception details
                                <svg
                                  className="w-4 h-4 ml-1"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Destination Information */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-200/60 p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Destination Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <InfoCard
                        icon="🏛️"
                        title="Capital & Region"
                        value={`${info.destination.capital}, ${info.destination.continent}`}
                      />
                      <InfoCard
                        icon="💰"
                        title="Currency"
                        value={`${info.destination.currency} (${info.destination.currency_code})`}
                      />
                      <InfoCard
                        icon="🕐"
                        title="Timezone"
                        value={info.destination.timezone}
                      />
                    </div>
                    <div className="space-y-6">
                      <InfoCard
                        icon="👥"
                        title="Population"
                        value={info.destination.population?.toLocaleString()}
                      />
                      <InfoCard
                        icon="🗺️"
                        title="Area"
                        value={`${info.destination.area_km2?.toLocaleString()} km²`}
                      />
                      <InfoCard
                        icon="📞"
                        title="Phone Code"
                        value={info.destination.phone_code}
                      />
                    </div>
                  </div>

                  {/* Passport Validity */}
                  <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Passport Validity Requirement
                        </p>
                        <p className="text-gray-600 text-sm">
                          {info.destination.passport_validity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Quick Actions */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-200/60 p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Quick Actions
                  </h2>
                  <div className="space-y-3">
                    {info.destination.embassy_url && (
                      <ActionButton
                        icon="🏢"
                        title="Embassy Information"
                        description="Contact details and location"
                        href={info.destination.embassy_url}
                      />
                    )}
                    <ActionButton
                      icon="💾"
                      title="Save This Information"
                      description="Download or bookmark"
                      onClick={() => window.print()}
                    />
                    <ActionButton
                      icon="📤"
                      title="Share Requirements"
                      description="Send to friends or family"
                      onClick={() =>
                        navigator.share?.({
                          title: `Visa Requirements for ${info.destination.name}`,
                          text: `Check out visa requirements for ${info.passport.name} passport holders traveling to ${info.destination.name}`,
                          url: window.location.href,
                        })
                      }
                    />
                  </div>
                </div>

                {/* Travel Advisory */}
                <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-6 text-white">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">
                        Travel Advisory
                      </h3>
                      <p className="text-blue-100 text-sm">
                        Visa requirements can change without notice. Always
                        verify with official government sources before your
                        trip.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Global Visa Map Tab */}
        {activeTab === 'global' && (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-lg border border-gray-200/60 p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Global Visa Requirements Map
                </h2>
                <p className="text-gray-600">
                  Interactive map showing visa requirements for{' '}
                  {info.passport.name} passport holders worldwide
                </p>
              </div>

              <div className="h-fit md:h-[600px] rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                {mapData ? (
                  <WorldMap colors={mapData.data.colors} />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                      <p className="text-gray-500 text-lg">
                        Loading visa map data...
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Enhanced Legend */}
              <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
                <LegendItem
                  color="bg-red-500"
                  text="Visa Required"
                  count={mapData?.data.colors.red.split(',').length}
                />
                <LegendItem
                  color="bg-blue-500"
                  text="Visa on Arrival"
                  count={mapData?.data.colors.blue.split(',').length}
                />
                <LegendItem
                  color="bg-green-500"
                  text="Visa Free"
                  count={mapData?.data.colors.green.split(',').length}
                />
                <LegendItem
                  color="bg-yellow-500"
                  text="eTA Required"
                  count={mapData?.data.colors.yellow.split(',').length}
                />
              </div>
            </div>
          </div>
        )}

        {/* All Countries Tab */}
        {activeTab === 'countries' && (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-lg border border-gray-200/60 p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Visa Requirements by Country
                </h2>
                <p className="text-gray-600">
                  Complete list of visa requirements for {info.passport.name}{' '}
                  passport holders
                </p>
              </div>

              {mapData ? (
                <CountryGrid mapData={mapData.data.colors} />
              ) : (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-500">Loading country data...</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// New Tab Button Component
const TabButton = ({
  active,
  onClick,
  icon,
  title,
}: {
  active: boolean
  onClick: () => void
  icon: string
  title: string
}) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 ${
      active
        ? 'border-blue-500 text-blue-600'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    }`}
  >
    <span className="text-lg">{icon}</span>
    <span>{title}</span>
  </button>
)

// Enhanced Country Grid Component
const CountryGrid = ({ mapData }: { mapData: any }) => {
  console.log(mapData);
  const visaCategories = [
    { color: 'red', title: 'Visa Required', countries: mapData.red.split(',') },
    {
      color: 'blue',
      title: 'Visa on Arrival',
      countries: mapData.blue.split(','),
    },
    { color: 'green', title: 'Visa Free', countries: mapData.green.split(',') },
    {
      color: 'yellow',
      title: 'eTA Required',
      countries: mapData.yellow.split(','),
    },
  ]

  return (
    <div className="space-y-8">
      {visaCategories.map((category) => (
        <div
          key={category.color}
          className="border border-gray-200 rounded-2xl overflow-hidden"
        >
          <div className={`bg-${category.color}-500 px-6 py-4`}>
            <h3 className="text-lg font-semibold text-white flex items-center justify-between">
              <span>{category.title}</span>
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                {category.countries.length} countries
              </span>
            </h3>
          </div>
          <div className="bg-white p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {category.countries.map((countryCode: string) => {
                const country = Countries.find((c) => c.code === countryCode)
                return country ? (
                  <div
                    key={countryCode}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200/60 hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-2xl">{country.flag}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {country.name}
                      </p>
                      <p className="text-xs text-gray-500">{country.code}</p>
                    </div>
                  </div>
                ) : null
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// Enhanced Legend Item with Count
const LegendItem = ({
  color,
  text,
  count,
}: {
  color: string
  text: string
  count?: number
}) => (
  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200/60">
    <div className="flex items-center space-x-3">
      <div className={`w-4 h-4 rounded ${color} shadow-sm`}></div>
      <span className="font-medium text-gray-700">{text}</span>
    </div>
    {count !== undefined && (
      <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded">
        {count}
      </span>
    )}
  </div>
)

// ... (Keep the existing helper components: InfoCard, ActionButton, getVisaDisplayInfo, LoadingSkeleton, ErrorState, NoDataState)

// export default VisaClientPage

// Helper Components
const InfoCard = ({
  icon,
  title,
  value,
}: {
  icon: string
  title: string
  value: string
}) => (
  <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl border border-gray-200/60">
    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-gray-900 font-semibold truncate">{value}</p>
    </div>
  </div>
)

const ActionButton = ({
  icon,
  title,
  description,
  href,
  onClick,
}: {
  icon: string
  title: string
  description: string
  href?: string
  onClick?: () => void
}) => {
  const className =
    'w-full flex items-center space-x-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-200/60 transition-all duration-200 group hover:shadow-sm'

  const content = (
    <>
      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm group-hover:shadow-md transition-shadow">
        {icon}
      </div>
      <div className="flex-1 text-left">
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <svg
        className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={className}>
      {content}
    </button>
  )
}

// Enhanced helper functions
const getVisaDisplayInfo = (rule: any) => {
  const primary = rule?.primary_rule
  const secondary = rule?.secondary_rule

  let displayRule = ''
  let duration = ''

  if (primary && !secondary) {
    displayRule = primary.name
    duration = primary.duration || ''
  } else if (primary && secondary) {
    const chosenDuration = primary.duration || secondary.duration || ''
    displayRule = `${primary.name} / ${secondary.name}`
    duration = chosenDuration
  }

  const displayText = duration ? `${displayRule} – ${duration}` : displayRule

  const badgeColor =
    primary?.color === 'red'
      ? 'bg-red-500'
      : primary?.color === 'blue'
        ? 'bg-blue-500'
        : primary?.color === 'green'
          ? 'bg-green-500'
          : primary?.color === 'yellow'
            ? 'bg-yellow-500'
            : 'bg-gray-500'

  return { displayText, badgeColor }
}

// Enhanced loading skeleton
const LoadingSkeleton = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="animate-pulse space-y-8">
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-lg h-64"></div>
            <div className="bg-white rounded-3xl p-8 shadow-lg h-80"></div>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-lg h-96"></div>
            <div className="bg-white rounded-3xl p-6 shadow-lg h-48"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

// Enhanced error state
const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
    <div className="max-w-md mx-auto text-center p-8">
      <div className="w-24 h-24 bg-red-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <svg
          className="w-12 h-12 text-red-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Unable to Load Visa Information
      </h2>
      <p className="text-gray-600 mb-6 leading-relaxed">
        We encountered an issue while retrieving the visa requirements. This
        could be due to network connectivity or temporary service
        unavailability.
      </p>
      <button
        onClick={onRetry}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
      >
        Try Again
      </button>
    </div>
  </div>
)

// Enhanced no data state
const NoDataState = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
    <div className="max-w-md mx-auto text-center p-8">
      <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <svg
          className="w-12 h-12 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        No Visa Information Available
      </h2>
      <p className="text-gray-600 leading-relaxed">
        We couldn't find visa requirements for the selected route. Please check
        if the destination country is correct or try again later.
      </p>
    </div>
  </div>
)

export default VisaClientPage
