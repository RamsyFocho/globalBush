'use client'
import HotelForm from '../Hero/HotelForm'

export function HotelsHeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white pt-20 lg:pt-32 pb-12 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("/hotels.jpg")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-6 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-3 lg:mb-6 text-balance leading-tight">
            Discover Your Perfect Stay
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-4 lg:mb-8 text-balance leading-relaxed max-w-2xl mx-auto px-2">
            From luxury resorts to cozy boutique hotels, find and book amazing
            accommodations worldwide
          </p>
        </div>

        {/* Search Form */}
        <div className="w-full max-w-6xl mx-auto px-2 sm:px-0">
          <HotelForm />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mt-8 sm:mt-12 lg:mt-16 max-w-4xl mx-auto">
          <div className="text-center p-2 sm:p-0">
            <div className="text-xl sm:text-2xl lg:text-4xl font-bold mb-1 sm:mb-2">
              1M+
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-blue-100">
              Hotels Worldwide
            </div>
          </div>
          <div className="text-center p-2 sm:p-0">
            <div className="text-xl sm:text-2xl lg:text-4xl font-bold mb-1 sm:mb-2">
              150+
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-blue-100">
              Countries
            </div>
          </div>
          <div className="text-center p-2 sm:p-0">
            <div className="text-xl sm:text-2xl lg:text-4xl font-bold mb-1 sm:mb-2">
              50M+
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-blue-100">
              Happy Guests
            </div>
          </div>
          <div className="text-center p-2 sm:p-0">
            <div className="text-xl sm:text-2xl lg:text-4xl font-bold mb-1 sm:mb-2">
              4.8★
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-blue-100">
              Average Rating
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
