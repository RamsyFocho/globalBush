'use client'

import Image from 'next/image'
import { TabNavigation } from './Hero/TabNavigation'
import dynamic from 'next/dynamic'
import Loading from './Hero/loading'
import { useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import FlightSearchForm from './flight-search-form/FlightSearchForm'
import HotelForm from './Hero/HotelForm'
import HolidayForm from './Hero/HolidayForm'
import { TransferSearchForm } from './transfer-search-form'
import { CarRentalForm } from './Hero/CarRentalForm'
import InsuranceForm from './Hero/InsuranceForm'
import { useTranslations } from 'next-intl'

// Dynamic header content

export function HeroSection() {
  const t = useTranslations('home')
  // Define tab configuration
  const tabs = [
    { id: 'flights', label: t('nav.flights'), iconName: 'IoAirplaneOutline' },
    { id: 'hotels', label: t('nav.hotels'), iconName: 'MdOutlineChair' },
    { id: 'holidays', label: t('tab.holidays'), iconName: 'TbBeach' },
    { id: 'transfers', label: t('nav.transfers'), iconName: 'TbTransfer' },
    { id: 'car-rentals', label: t('nav.car-rentals'), iconName: 'MdDirectionsCar' },
    { id: 'insurance', label: t('nav.insurance'), iconName: 'VscWorkspaceTrusted' },
  ]
  const getHeaderContent = (activeTab: string) => {
    const headers = {
      flights: {
        title: t('hero.headers.flight.title'),
        subtitle: t('hero.headers.flight.subtitle'),
      },
      hotels: {
        title: t('hero.headers.hotel.title'),
        subtitle: t('hero.headers.hotel.subtitle'),
      },
      holidays: {
        title: t('hero.headers.holiday.title'),
        subtitle: t('hero.headers.holiday.subtitle'),
      },
      transfers: {
        title: t('hero.headers.transfer.title'),
        subtitle: t('hero.headers.transfer.subtitle'),
      },
      'car-rentals': {
        title: t('hero.headers.car-rental.title'),
        subtitle: t('hero.headers.car-rental.subtitle'),
      },
      insurance: {
        title: t('hero.headers.insurance.title'),
        subtitle: t('hero.headers.insurance.subtitle'),
      },
    }
  
    return headers[activeTab as keyof typeof headers] || headers.flights
  }
  // Initialize from URL on first render for no flicker
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  // Initialize state from query params or default to 'flights'
  const [activeTab, setActiveTab] = useState<string>(
    searchParams?.get('tab') || 'flights'
  )

  // Sync state with query params when they change (browser back/forward)
  useEffect(() => {
    const tabFromUrl = searchParams?.get('tab')
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [searchParams])

  // Handle tab change: Update state + URL
  const handleTabChange = (newTab: string) => {
    // Update local state immediately for instant UI feedback
    setActiveTab(newTab)

    // Update URL query params
    const params = new URLSearchParams(searchParams?.toString())
    params.set('tab', newTab)
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const headerContent = getHeaderContent(activeTab)

  // Render forms: mount lazily on first visit; keep mounted thereafter hidden for instant subsequent switches
  const renderForms = (key: string) => {
    const items: { id: string; node: React.ComponentType }[] = [
      { id: 'flights', node: FlightSearchForm },
      { id: 'hotels', node: HotelForm },
      { id: 'holidays', node: HolidayForm },
      { id: 'transfers', node: TransferSearchForm },
      { id: 'car-rentals', node: CarRentalForm },
      { id: 'insurance', node: InsuranceForm },
    ]
    const item = items.find((item) => item.id === key) || items[0]

    return (
      <div
        key={item.id}
        id={`${item.id}-tabpanel`}
        role="tabpanel"
        aria-labelledby={`${item.id}-tab`}
        className={`${item.id === activeTab ? 'block' : 'hidden'} transition-all duration-150`}
      >
        <item.node />
      </div>
    )
  }

  return (
    <div className="relative min-h-[fit-content] md:min-h-screen flex items-start justify-center md:items-center">
      {/* Background image with overlay - Fixed for mobile */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/traveller.jpg"
          alt="Traveler enjoying a journey - Book flights, hotels, holidays, transfers and car rentals"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/80 to-primary/60" />
      </div>

      <section className="w-full py-4 md:pt-12 px-0 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        {/* Dynamic Header - Hidden on mobile to save space */}
        <div className="hidden md:block text-center md:text-left mb-8 px-4 sm:px-0">
          <h1 className="font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            {/*TODO:  Edit at a later time */}
            {headerContent.title.split(' ').map((word, index, array) => {
              const highlightWords = [
                'amazing' , 'incroyables',
                'perfect' , 'parfait',
                'worldwide', 'monde entier',
                'dream' , 'reve',
                'seamless' , 'sans effort',
                'complete' , 'complet',
                'best' , 'meilleur',
                'unforgettable','inoubliables'
              ]
              const shouldHighlight = highlightWords.includes(
                word.toLowerCase()
              )

              return (
                <span
                  key={index}
                  className={shouldHighlight ? 'text-yellow-400' : 'text-white'}
                >
                  {word}
                  {index < array.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </h1>
          <p className="text-white/90 text-lg sm:text-xl mt-4 max-w-2xl">
            {headerContent.subtitle}
          </p>
        </div>

        {/* Main content container - Minimal spacing for mobile */}
        <div className="bg-white/10 backdrop-blur-md rounded-none sm:rounded-2xl px-3 py-4 sm:p-6 lg:p-8 shadow-2xl mx-0 sm:mx-4">
          {/* Tabs navigation */}
          <TabNavigation
            tabs={tabs}
            activeTab={activeTab}
            onChange={handleTabChange}
          />

          {/* Tab contents (keep opened forms mounted for instant switching) */}
          <div className="transition-all">{renderForms(activeTab)}</div>
        </div>

        {/* Enhanced Trust indicators - Hidden on mobile to save space */}
        <div className="hidden  md:flex my-6 flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/90 text-sm px-4">
          {[
            { text: t('trust-indicator.check'), icon: 'check' },
            { text: t('trust-indicator.download'), icon: 'download' },
            { text: t('trust-indicator.support'), icon: 'support' },
            { text: t('trust-indicator.price'), icon: 'price' },
          ].map((item, index) => (
            <div
              key={index}
              className="flex -z-10 items-center bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg"
            >
              <svg
                className="w-4 h-4 mr-2 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
