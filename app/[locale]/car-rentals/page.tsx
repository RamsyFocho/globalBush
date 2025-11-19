// app/car-rentals/page.tsx
'use client'
import { CarRentalForm } from '@/components/Hero/CarRentalForm'
import { CarRentalHeroSection } from '@/components/car-rentals/car-rental-hero-section'
import { TrendingCarLocations } from '@/components/car-rentals/trending-car-locations'
import { PopularCarTypes } from '@/components/car-rentals/popular-car-types'
import { WhyRentWithUs } from '@/components/car-rentals/why-rent-with-us'
import { DollarSign, Shield, Clock, Car } from 'lucide-react'

/**
 * Car Rentals Page - Main search page
 * 
 * This page only shows the search form.
 * Search is handled in the form itself, and results are shown on /car-rentals/results
 */
export default function CarRentalsPage() {
  return (
    <main className="min-h-screen">
      <CarRentalHeroSection />
       {/* <CarRentalForm /> */}
      <div className=" relative min-h-[70vh]" id="car-rentals-search-form py-4">
        {/* Background with overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-950/90 to-primary/70" />

        {/* <section
          className="w-full px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto pt-4"
          
        >          */}

          {/* Search Form */}
          <div className="w-full bg-white/10 backdrop-blur-md rounded-2xl md:p-6 lg:p-8 shadow-2xl max-w-5xl mx-0 md:mx-auto">
            <CarRentalForm />
          </div>
        {/* </section> */}
         {/* Trust indicators */}
        <div className="-z-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/90 text-sm pt-4">
          {[
            { text: 'Best price guarantee', icon: DollarSign },
            { text: 'Free cancellation', icon: Shield },
            { text: '24/7 roadside assistance', icon: Clock },
            { text: 'Instant confirmation', icon: Car },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="-z-10 flex items-center bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg"
              >
                <Icon className="w-5 h-5 mr-2 text-yellow-400" />
                <span>{item.text}</span>
              </div>
            )
          })}
        </div>
      </div>
      
      <TrendingCarLocations />
      <PopularCarTypes />
      <WhyRentWithUs />
    </main>
  )
}
