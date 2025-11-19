'use client'

import Image from 'next/image'

export function CarRentalHeroSection() {
  return (
    <div className="relative pt-8  flex items-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/traveller.jpg"
          alt="Car Rental - Book vehicles worldwide"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 to-primary/70" />
      </div>

      <section className="w-full px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
            Rent Your{' '}
            <span className="text-yellow-400">Perfect</span>{' '}
            Vehicle
          </h1>
          <p className="hidden md:block text-white/90 text-xl sm:text-2xl max-w-3xl mx-auto">
            Compare prices from top rental companies and find the best deals worldwide
          </p>
        </div>

       
      </section>
    </div>
  )
}

