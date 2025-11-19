import React, { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { useTranslations } from 'next-intl'


interface DestinationSidebarProps {
  onDestinationClick?: (destinationId: number) => void
}

const DestinationSidebar = ({
  onDestinationClick,
}: DestinationSidebarProps) => {

  const t = useTranslations("home.travelExplorer.destinationSidebar");
  const destinationCategories = [
    {
      id: 1,
      title: t('destination1.title'),
      subtitle: t('destination1.subtitle'),
      image:
        'https://images.unsplash.com/photo-1584731683102-f19fe190441a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Mount Cameroon
      description: t('destination1.desc'),
      destinationId: 1,
    },
    {
      id: 2,
      title: t('destination2.title'),
      subtitle: t('destination2.subtitle'),
      image:
        'https://plus.unsplash.com/premium_photo-1692897457023-7fd0a10bb6ed?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Maldives Overwater Villa
      description: t('destination2.desc'),
      destinationId: 2,
    },
    {
      id: 3,
      title: t('destination3.title'),
      subtitle: t('destination3.subtitle'),
      image:
        'https://plus.unsplash.com/premium_photo-1682587571059-cd3f416a1c29?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Burj Khalifa
      description: t('destination3.desc'),
      destinationId: 3,
    },
    {
      id: 4,
      title: 'Urban Sophistication - Singapore',
      subtitle: 'from FCFA1,200,000',
      image:
        'https://plus.unsplash.com/premium_photo-1749731849466-c0e99f944569?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Marina Bay Sands
      description: 'Enjoy modern attractions and clean cityscapes in Singapore.',
      destinationId: 4,
    },
    {
      id: 5,
      title: 'Cultural Treasures - Turkey',
      subtitle: 'from FCFA1,000,000',
      image:
        'https://plus.unsplash.com/premium_photo-1661963652315-d5a9d26637dd?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Hagia Sophia
      description: 'Step into history and tradition in Turkey.',
      destinationId: 5,
    },
    {
      id: 6,
      title: 'Aegean Adventures - Greece',
      subtitle: 'from FCFA1,300,000',
      image:
        'https://plus.unsplash.com/premium_photo-1661962428291-7ec1fd509076?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Santorini
      description: 'Explore white-washed villages and deep blue seas in Greece.',
      destinationId: 6,
    },
    {
      id: 7,
      title: 'Safari Dreams - Tanzania',
      subtitle: 'from FCFA900,000',
      image:
        'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Serengeti National Park
      description: 'Witness wildlife and natural beauty in Tanzania.',
      destinationId: 7,
    },
    {
      id: 8,
      title: 'Island Escape - Seychelles',
      subtitle: 'from FCFA2,000,000',
      image:
        'https://images.unsplash.com/photo-1670234069735-a9b32837cee4?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Anse Lazio Beach
      description: 'Unwind in the paradise that is Seychelles.',
      destinationId: 8,
    },
    {
      id: 9,
      title: 'Land of Pharaohs - Egypt',
      subtitle: 'from FCFA850,000',
      image:
        'https://images.unsplash.com/photo-1539768942893-daf53e448371?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Pyramids of Giza
      description: 'Explore the ancient wonders of Egypt.',
      destinationId: 9,
    },
    {
      id: 10,
      title: 'Tropical Paradise - Bali, Indonesia',
      subtitle: 'from FCFA1,800,000',
      image:
        'https://images.unsplash.com/photo-1671080749889-19f8a69deb2b?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Bali rice terraces
      description: 'Rejuvenate on the serene beaches of Bali.',
      destinationId: 10,
    },
    {
      id: 11,
      title: 'Italian Charm - Italy',
      subtitle: 'from FCFA1,600,000',
      image:
        'https://images.unsplash.com/photo-1499678329028-101435549a4e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Colosseum, Rome
      description: 'Experience Italy’s rich art, history, and cuisine.',
      destinationId: 11,
    },
    {
      id: 12,
      title: 'Luxury Lagoon - Bora Bora, French Polynesia',
      subtitle: 'from FCFA2,700,000',
      image:
        'https://images.unsplash.com/photo-1618272180148-f004c3dc857d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Mount Otemanu
      description: 'Bask in exclusivity and natural beauty in Bora Bora.',
      destinationId: 12,
    },
    {
      id: 13,
      title: 'Caribbean Beauty - Saint Lucia',
      subtitle: 'from FCFA2,200,000',
      image:
        'https://images.unsplash.com/photo-1676725011766-f66e62d9cd0f?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Pitons of Saint Lucia
      description: 'Discover the lush landscapes and beaches of Saint Lucia.',
      destinationId: 13,
    },
  ]
  



  // ✅ Fix: Define swiperRef with correct type
  const swiperRef = useRef<SwiperClass | null>(null)

  const handleCategoryClick = (destinationId: number) => {
    onDestinationClick?.(destinationId)
  }

  const chunkedDestinations = Array.from(
    { length: Math.ceil(destinationCategories.length / 4) },
    (_, i) => destinationCategories.slice(i * 4, i * 4 + 4)
  )

  return (
    <div className="w-full max-w-full sm:max-w-md xl:max-w-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            {/* {t('header')} */}
            Explore destinations
          </h2>
          <p className="text-gray-600">
            {/* {t('subheader')} */}
            From Douala
            </p>
        </div>
        <ArrowRight className="text-teal-600 w-6 h-6" />
      </div>

      <Swiper
        modules={[Navigation]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
        className="w-full"
      >
        {chunkedDestinations.map((group, index) => (
          <SwiperSlide key={index}>
            <div className="grid lg:grid-cols-2 gap-y-4 sm:gap-4">
              {group.map((category) => (
                <motion.div
                  key={category.id}
                  whileHover={{ y: -3 }}
                  onClick={() => handleCategoryClick(category.destinationId)}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-2 left-2">
                      <h3 className="text-white font-semibold text-sm">
                        {category.title}
                      </h3>
                      <p className="text-white/90 text-xs">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="p-3">
                    <button className="text-teal-600 font-medium hover:text-teal-700 text-sm flex items-center gap-1">
                      Explore destinations
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ✅ Custom Navigation Buttons */}
      <div className="flex justify-center gap-4 pt-4">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center gap-2"
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default DestinationSidebar
