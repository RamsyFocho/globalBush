'use client'

import Image from 'next/image'
import { ArrowRight, Plane, ChevronLeft, ChevronRight } from 'lucide-react'
import { addDays, format } from 'date-fns'
import { useCallback } from 'react'
import { AirlineType, AirportType } from '@/lib/travelopro/flight-module/types'
import { useFlightSearchStore } from '@/stores/flight-search-store'
import { useTranslations } from 'next-intl'

// Swiper v11 imports
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { COMMON_DESTINATIONS } from '@/lib/constants'
import { motion } from 'framer-motion'

type Props = {
  airlines: AirlineType[]
  airports: AirportType[]
}

const getAirport = (airports: AirportType[], code: string) =>
  airports.find((a) => a.AirportCode === code)

const getAirline = (airlines: AirlineType[], airlineCode: string) =>
  airlines.find((a) => a.AirLineCode === airlineCode)

// --- Mock sample prices (XAF) ---
const SAMPLE_PRICES: Record<string, number> = {
  CDG: 550000, // Paris
  BRU: 520000, // Brussels
  IST: 480000, // Istanbul
  LHR: 600000, // London
  FRA: 530000, // Frankfurt
  DXB: 400000, // Dubai
  ADD: 250000, // Addis Ababa
  CAI: 280000, // Cairo
  JNB: 350000, // Johannesburg
  LOS: 180000, // Lagos
  ACC: 200000, // Accra
  ABJ: 220000, // Abidjan
  CMN: 450000, // Casablanca
  MAD: 470000, // Madrid
  FCO: 490000, // Rome
  DOH: 420000, // Doha
}

// Format price with XAF currency
const formatPrice = (amount: number) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currencySign: 'standard',
    currency: 'XAF',
    maximumFractionDigits: 0,
  }).format(amount)

// Custom navigation buttons
function CustomNavButtons() {
  const swiper = useSwiper()
  return (
    <div className="space-x-5 flex justify-center items-center py-2 ml-auto">
      <button
        onClick={() => swiper.slidePrev()}
        className="p-3 rounded-full bg-gray-200 hover:bg-primary hover:text-white shadow-md transition z-10"
      >
        <ChevronLeft className="w-6 h-6 text-gray-800 dark:text-white" />
      </button>
      <button
        onClick={() => swiper.slideNext()}
        className="p-3 rounded-full bg-gray-200 hover:bg-primary hover:text-white shadow-md transition z-10"
      >
        <ChevronRight className="w-6 h-6 dark:text-white" />
      </button>
    </div>
  )
}

export default function FeaturedFlightsCarousel({ airlines, airports }: Props) {

 const t = useTranslations('home')

  const { setJourneyType, updateSegment, setCabin } = useFlightSearchStore()

  const origin = getAirport(airports, 'DLA')

  const availableDestinations = COMMON_DESTINATIONS.filter((dest) =>
    getAirport(airports, dest.code)
  )

  const handleBookNow = useCallback(
    (destinationCode: string) => {
      const originAirport = getAirport(airports, 'DLA')
      const destinationAirport = getAirport(airports, destinationCode)
      if (!originAirport || !destinationAirport) return

      setJourneyType('Return')

      const today = new Date()
      const returnDate = addDays(today, 4)

      updateSegment(0, {
        from: originAirport,
        to: destinationAirport,
        departureDate: today,
        returnDate: returnDate,
      })

      setCabin({
        passengers: { adults: 1, children: 0, infants: 0 },
        class: 'Economy',
      })

      const params = new URLSearchParams({
        journeyType: 'Return',
        OriginDestinationInfo: JSON.stringify([
          {
            departureDate: format(today, 'yyyy-MM-dd'),
            airportOriginCode: 'DLA',
            airportDestinationCode: destinationCode,
            returnDate: format(returnDate, 'yyyy-MM-dd'),
          },
        ]),
        class: 'Economy',
        adults: '1',
        children: '0',
        infants: '0',
      })

      window.location.href = `/flights?${params.toString()}`
    },
    [airports, setJourneyType, updateSegment, setCabin]
  )

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-10 lg:mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 lg:mb-4"
        >
          {t('flight-section.header')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto"
        >
          {t('flight-section.subheader')}
        </motion.p>
      </div>

      {availableDestinations.length > 0 ? (
        <>
          {/* Desktop & tablet: 1 card per slide */}
          <div className="hidden sm:block">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 6000, disableOnInteraction: false }}
              className="w-full"
              breakpoints={{
                640: { slidesPerView: 2 }, // tablets
                1024: { slidesPerView: 3 }, // laptops
                1280: { slidesPerView: 4 }, // desktops
              }}
            >
              {availableDestinations.map((destination, index) => {
                const airport = getAirport(airports, destination.code)
                const airline = getAirline(airlines, destination.airline)
                const price = SAMPLE_PRICES[destination.code]

                return (
                  <SwiperSlide key={index}>
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group rounded-lg flex flex-col"
                    >
                      {/* Destination Image */}
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={`/images/popular-locations/${destination.code}.jpg`}
                          alt={airport?.City || destination.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/40 backdrop-blur-sm mb-3">
                            <Plane className="w-3 h-3 mr-1" />
                            <span className="text-xs font-medium">
                              Round Trip
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-bold text-lg">Douala</span>
                            <ArrowRight className="h-4 w-4" />
                            <span className="font-bold text-lg">
                              {airport?.City || destination.name}
                            </span>
                          </div>
                          {airline && (
                            <p className="text-sm text-white">
                              with {airline.AirLineName}
                            </p>
                          )}
                          {price && (
                            <div className="text-3xl mt-1 font-black text-white">
                              {formatPrice(price)}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="p-4 flex justify-between flex-1">
                        <div className="flex items-center justify-between">
                          {airline && (
                            <Image
                              src={airline.AirLineLogo}
                              alt={airline.AirLineName}
                              width={72}
                              height={60}
                              className="object-cover"
                            />
                          )}
                        </div>
                        <button
                          onClick={() => handleBookNow(destination.code)}
                          className="mt-4 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-md transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 whitespace-nowrap"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                )
              })}

              <CustomNavButtons />
            </Swiper>
          </div>

          {/* Mobile: 2 cards stacked vertically */}
          <div className="block sm:hidden">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 6000, disableOnInteraction: false }}
              className="w-full"
            >
              {availableDestinations
                .reduce((rows: any[][], dest, i) => {
                  if (i % 2 === 0) rows.push([dest])
                  else rows[rows.length - 1].push(dest)
                  return rows
                }, [])
                .map((group, slideIndex) => (
                  <SwiperSlide key={slideIndex}>
                    <div className="flex flex-col gap-6">
                      {group.map((destination, index) => {
                        const airport = getAirport(airports, destination.code)
                        const airline = getAirline(
                          airlines,
                          destination.airline
                        )
                        const price = SAMPLE_PRICES[destination.code]

                        return (
                          <div key={index}>
                            <div
                              key={index}
                              className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group rounded-lg flex flex-col"
                            >
                              {/* Destination Image */}
                              <div className="relative h-48 w-full overflow-hidden">
                                <Image
                                  src={`/images/popular-locations/${destination.code}.jpg`}
                                  alt={airport?.City || destination.name}
                                  fill
                                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/40 backdrop-blur-sm mb-3">
                                    <Plane className="w-3 h-3 mr-1" />
                                    <span className="text-xs font-medium">
                                      Round Trip
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="font-bold text-lg">
                                      Douala
                                    </span>
                                    <ArrowRight className="h-4 w-4" />
                                    <span className="font-bold text-lg">
                                      {airport?.City || destination.name}
                                    </span>
                                  </div>
                                  {airline && (
                                    <p className="text-sm text-white">
                                      with {airline.AirLineName}
                                    </p>
                                  )}
                                  {price && (
                                    <div className="text-3xl mt-1 font-black text-white">
                                      {formatPrice(price)}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Footer */}
                              <div className="p-4 flex justify-between flex-1">
                                <div className="flex items-center justify-between">
                                  {airline && (
                                    <Image
                                      src={airline.AirLineLogo}
                                      alt={airline.AirLineName}
                                      width={72}
                                      height={60}
                                      className="object-cover"
                                    />
                                  )}
                                </div>
                                <button
                                  onClick={() =>
                                    handleBookNow(destination.code)
                                  }
                                  className="mt-4 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-md transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 whitespace-nowrap"
                                >
                                  Book Now
                                </button>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </SwiperSlide>
                ))}
              <CustomNavButtons />
            </Swiper>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <Plane className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('flight-section.not-found')}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            {t('flight-section.not-found-message')}
          </p>
        </div>
      )}
    </div>
  )
}
