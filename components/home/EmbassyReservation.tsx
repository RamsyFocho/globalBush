'use client'
import Image from 'next/image'
import {
  FaPlane,
  FaHotel,
  FaCheckCircle,
  FaClock,
  FaShieldAlt,
  FaPaperPlane,
} from 'react-icons/fa'

const EmbassyReservation = () => {
  const features = [
    'For Visa Applications',
    'For Leave Approval',
    'For Business Travel Planning',
  ]

  const benefits = [
    { icon: FaPaperPlane, text: 'Official Documentation', color: 'blue' },
    { icon: FaClock, text: 'Instant Delivery', color: 'green' },
    { icon: FaShieldAlt, text: '100% Acceptance Rate', color: 'purple' },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            For Embassy Purposes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get officially recognized flight and hotel reservations for all your
            travel documentation needs
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Flight Reservation Card */}
          <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100">
            {/* Card Header with Image */}
            <div className="relative h-48 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]"></div>
              </div>

              {/* Main Background Image/Pattern */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

              {/* Optional: Replace with actual flight image */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <div className="text-white text-8xl">
                  <FaPlane />
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute top-4 right-4">
                <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  Flight Tickets
                </span>
              </div>
              <div className="absolute bottom-6 left-6 z-10">
                <FaPlane className="text-white text-4xl mb-2" />
                <h3 className="text-2xl font-bold text-white">
                  Flight Ticket Reservation
                </h3>
              </div>

              {/* Image Placeholder - Uncomment and replace with actual image */}

              <Image
                src="/images/embassy-reservation/flight-reservation.jpg"
                alt="Flight Ticket Reservation for Embassy"
                fill
                className="object-cover opacity-80"
                priority
              />
            </div>

            {/* Card Content */}
            <div className="p-6">
              <div className="space-y-3 mb-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 group-hover:translate-x-1 transition-transform duration-200"
                  >
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <FaCheckCircle className="text-blue-600 text-sm" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
                Get Flight Reservation
              </button>
            </div>
          </div>

          {/* Hotel Reservation Card */}
          <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100">
            {/* Card Header with Image */}
            <div className="relative h-48 bg-gradient-to-br from-green-500 via-green-600 to-green-700 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]"></div>
              </div>

              {/* Main Background Image/Pattern */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

              {/* Optional: Replace with actual hotel image */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <div className="text-white text-8xl">
                  <FaHotel />
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute top-4 right-4">
                <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  Hotel Bookings
                </span>
              </div>
              <div className="absolute bottom-6 left-6 z-10">
                <FaHotel className="text-white text-4xl mb-2" />
                <h3 className="text-2xl font-bold text-white">
                  Hotel Reservations
                </h3>
              </div>

              {/* Image Placeholder - Uncomment and replace with actual image */}

              <Image
                src="/images/embassy-reservation/hotel.jpg"
                alt="Hotel Reservation for Embassy"
                fill
                className="object-cover opacity-80"
                priority
              />
            </div>

            {/* Card Content */}
            <div className="p-6">
              <div className="space-y-3 mb-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 group-hover:translate-x-1 transition-transform duration-200"
                  >
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <FaCheckCircle className="text-green-600 text-sm" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
                Get Hotel Reservation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EmbassyReservation
