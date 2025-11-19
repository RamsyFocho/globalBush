'use client'
import {
  Car,
  Shield,
  Wifi,
  Palmtree,
  Ticket,
  Heart,
  Bus,
  Hotel,
  Plane,
  Briefcase,
  Camera,
  Gift,
} from 'lucide-react'
import marketplaceHeroBg from '@/assets/marketplace/marketplace-hero-bg.jpg'
import airportTransferImg from '@/assets/marketplace/airport-transfer.jpg'
import travelInsuranceImg from '@/assets/marketplace/travel-insurance.jpg'
import carRentalImg from '@/assets/marketplace/car-rental.jpg'
import esimImg from '@/assets/marketplace/esim.jpg'
import hotelImg from '@/assets/marketplace/hotel.jpg'
import holidayImg from '@/assets/marketplace/holiday.jpg'
import activitiesImg from '@/assets/marketplace/activities.jpg'
import weddingImg from '@/assets/marketplace/wedding.jpg'
import businessTravelImg from '@/assets/marketplace/business-travel.jpg'
import photographyImg from '@/assets/marketplace/photography.jpg'
import groupTravelImg from '@/assets/marketplace/group-travel.jpg'
import { ServiceCard } from '@/components/market-place/ServiceCard'
import { ReviewCard } from '@/components/market-place/ReviewCard'

const Marketplace = () => {
 const comfortUpgrades = [
  {
    title: 'Airport Transfers',
    description:
      'Book reliable airport transfers to your destination. Professional drivers, comfortable vehicles.',
    icon: Bus,
    image: airportTransferImg,
    price: '15,000 CFA',
    buttonText: 'Book Transfer',
    link: '/transfers',
  },
  {
    title: 'Travel Insurance',
    description:
      'Comprehensive travel protection. Medical emergencies, trip cancellations, and lost luggage covered.',
    icon: Shield,
    image: travelInsuranceImg,
    price: '9,000 CFA',
    buttonText: 'Get Covered',
    link: '/insurance',
  },
]

const tripEssentials = [
  {
    title: 'Car Rentals',
    description:
      'Explore on your own terms with flexible car rental options worldwide.',
    icon: Car,
    image: carRentalImg,
    price: '18,000 CFA/day',
    buttonText: 'Rent a Car',
    link: '/car-rentals',
  },
  {
    title: 'eSIM Data Plans',
    description:
      'Stay connected worldwide with instant eSIM activation in 150+ countries.',
    icon: Wifi,
    image: esimImg,
    price: '3,000 CFA',
    buttonText: 'Get eSIM',
    link: '/e-sim',
  },
  {
    title: 'Hotels & Stays',
    description:
      'Find your perfect accommodation from budget hostels to luxury resorts.',
    icon: Hotel,
    image: hotelImg,
    price: '30,000 CFA/night',
    buttonText: 'Book Stay',
    link: '/hotels',
  },
]

  const experiences = [
    {
      title: 'Holiday Packages',
      description:
        'All-inclusive vacation packages to paradise destinations. Flights, hotels, and activities included.',
      icon: Palmtree,
      image: holidayImg,
      buttonText: 'Browse Packages',
      link: '/packages/holiday',
    },
    {
      title: 'Activities & Tours',
      description:
        'Discover local experiences, guided tours, and adventure activities worldwide.',
      icon: Ticket,
      image: activitiesImg,
      buttonText: 'Explore Activities',
      link: '/packages/activity',
    },
    {
      title: 'Wedding Travel',
      description:
        'Plan your destination wedding or honeymoon with our specialized travel services.',
      icon: Heart,
      image: weddingImg,
      buttonText: 'Plan Wedding',
      link: '/packages/wedding',
    },
  ]

  const specialServices = [
    {
      title: 'Business Travel',
      description:
        'Corporate travel solutions with dedicated support and flexible booking options.',
      icon: Briefcase,
      image: businessTravelImg,
      buttonText: 'Learn More',
      link: '/flights',
    },
    {
      title: 'Photography Tours',
      description:
        "Guided photography expeditions to the world's most photogenic locations.",
      icon: Camera,
      image: photographyImg,
      buttonText: 'View Tours',
      link: '/packages/activity',
    },
    {
      title: 'Group Travel',
      description:
        'Special rates and planning assistance for group trips and family vacations.',
      icon: Gift,
      image: groupTravelImg,
      buttonText: 'Get Quote',
      link: '/flights',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 animate-fade-in overflow-hidden">
          {/* Background Image Container */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${marketplaceHeroBg.src})`,
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/95"></div>
          </div>

          {/* Content */}
          <div className="container relative mx-auto px-4 z-10">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-scale-in">
                <span className="text-primary">Marketplace.</span>{' '}
                <span className="text-foreground">
                  Where travel becomes truly yours.
                </span>
              </h1>
              <p
                className="text-xl text-muted-foreground animate-fade-in"
                style={{ animationDelay: '0.2s' }}
              >
                Everything you need for your perfect trip, all in one place.
                From transfers to activities, we've got you covered.
              </p>
            </div>
          </div>
        </section>

        {/* Comfort Upgrades Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold mb-2">
                <span className="text-primary">Recommended for you.</span>{' '}
                <span className="text-foreground">Top comfort upgrades.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {comfortUpgrades.map((service, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                  <ServiceCard {...service} variant="featured" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trip Essentials Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold mb-2">
                <span className="text-primary">Trip essentials.</span>{' '}
                <span className="text-foreground">
                  Travel-ready in minutes.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tripEssentials.map((service, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.15}s` }}>
                  <ServiceCard {...service} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experiences Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold mb-2">
                <span className="text-primary">Unforgettable experiences.</span>{' '}
                <span className="text-foreground">
                  Create lasting memories.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {experiences.map((service, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.15}s` }}>
                  <ServiceCard {...service} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Special Services Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold mb-2">
                <span className="text-primary">Special services.</span>{' '}
                <span className="text-foreground">Tailored to your needs.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {specialServices.map((service, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.15}s` }}>
                  <ServiceCard {...service} />
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Customer Reviews Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 animate-fade-in text-center">
              <h2 className="text-3xl font-bold mb-2">
                <span className="text-primary">Customer stories.</span>{' '}
                <span className="text-foreground">
                  Real experiences, real feedback.
                </span>
              </h2>
              <p className="text-muted-foreground mt-4">
                See what our travelers say about their marketplace experiences
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                className="animate-fade-in"
                style={{ animationDelay: '0.1s' }}
              >
                <ReviewCard
                  name="Sarah Johnson"
                  location="New York, USA"
                  rating={5}
                  review="The airport transfer service was exceptional! Professional driver, clean car, and right on time. Made my trip to Paris so much smoother."
                  date="2 weeks ago"
                />
              </div>
              <div
                className="animate-fade-in"
                style={{ animationDelay: '0.2s' }}
              >
                <ReviewCard
                  name="Michael Chen"
                  location="Singapore"
                  rating={5}
                  review="Booked travel insurance through the marketplace and had to use it when my flight was cancelled. Claims process was super easy and fast. Highly recommend!"
                  date="1 month ago"
                />
              </div>
              <div
                className="animate-fade-in"
                style={{ animationDelay: '0.3s' }}
              >
                <ReviewCard
                  name="Emma Wilson"
                  location="London, UK"
                  rating={5}
                  review="The holiday package to Bali was amazing! Everything was well organized - flights, hotel, and activities. Best vacation planning experience ever."
                  date="3 weeks ago"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Marketplace
