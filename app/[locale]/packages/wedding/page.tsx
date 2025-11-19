import React from 'react'
import Image from 'next/image'

export default function WeddingInIstanbulPage() {
  // --- Data for the page sections ---
  const bosphorusWedding = {
    videoSrc: '/videos/vid-2.mp4',
    alt: 'Wedding with Bosphorus View',
    description:
      "Experience romantic and unforgettable weddings with Istanbul's unique Bosphorus view.",
  }

  const yachtWedding = {
    videoSrc: '/videos/yatch.mp4',
    alt: 'Dream Weddings on a Yacht in Istanbul',
    description:
      'Celebrate your special day with breathtaking views of the Bosphorus, aboard a luxurious yacht in Istanbul.',
  }

  const culturalWedding = {
    videoSrc: '/videos/vid-1.mp4',
    alt: 'Cultural Weddings in Istanbul',
    description:
      'Celebrate your traditions with a wedding that perfectly reflects your culture, all in beautiful Istanbul.',
  }

  const selectedWeddings = [
    {
      name: 'Ghazaleh & Kamyar',
      year: 'Couples of 2024',
      image: '/images/wedding/a.jpg',
    },
    {
      name: 'Ellanora & Furkan',
      year: 'Couples of 2024',
      image: '/images/wedding/b.jpg',
    },
    {
      name: 'Parastu & Faraz',
      year: 'Couples of 2024',
      image: '/images/wedding/c.jpg',
    },
  ]

  const heroVideoId = 'sJNEsiDsL6M'

  // --- Updated Testimonials Data with image paths ---
  const testimonials = [
    {
      quote:
        "Our wedding in Istanbul was an absolute dream come true! Global Bush handled every detail flawlessly, from the stunning Bosphorus view venue to the exquisite catering. We couldn't have asked for a more perfect day.",
      name: 'Sarah & John D.',
      location: 'Singapore, Indonesia',
      image: '/images/marriage/couple-1.jpg', // Placeholder image 1
    },
    {
      quote:
        'Choosing Global Bush for our yacht wedding was the best decision we made. The experience was magical, with breathtaking views and impeccable service. Our guests are still talking about how unique and beautiful it was!',
      name: 'Aisha & Omar K.',
      location: 'Dubai, UAE',
      image: '/images/marriage/couple-2.jpg', // Using the image you provided
    },
    {
      quote:
        'We wanted a wedding that truly reflected our cultural heritage, and Global Bush delivered beyond our expectations. They understood our traditions perfectly and incorporated them into every aspect of our celebration in Istanbul. Thank our wedding planner for making our day so special!',
      name: 'Priya & Raj S.',
      location: 'Maldives',
      image: '/images/marriage/couple-3.jpg', // Placeholder image 3
    },
  ]

  const aboutUsImage = '/images/wedding/about.png'

  // --- Wedding Package Data for PackageCard component ---
  const weddingPackagesData = [
    {
      id: 101,
      title: 'Exclusive Hotel Experience',
      name: 'PROPOSE IN MALDIVES HOTEL?',
      description:
        'A luxurious and intimate proposal setting in a stunning Maldives hotel, complete with personalized touches.',
      image: [
        '/images/packages/maldives-hotel.jpg',
        '/images/packages/maldives-hotel-2.jpg',
      ],
      link: '/packages/maldives-hotel',
    },
    {
      id: 102,
      title: 'Gourmet Dining Proposal',
      name: 'Romantic Restaurant Marriage Proposal',
      description:
        'An elegant and memorable proposal at a fine dining restaurant, designed for true romantics.',
      image: [
        '/images/packages/restaurant-proposal.jpg',
        '/images/packages/restaurant-proposal-2.jpg',
      ],
      link: '/packages/restaurant-proposal',
    },
    {
      id: 103,
      title: 'Bosphorus Yacht Elegance',
      name: 'ISTANBUL YACHT MARRIAGE PROPOSAL ZARA & EFE',
      description:
        'Propose on a private yacht cruising the magnificent Bosphorus, an iconic Istanbul experience.',
      image: [
        '/images/packages/istanbul-yacht.jpg',
        '/images/packages/istanbul-yacht-2.jpg',
      ],
      link: '/packages/istanbul-yacht',
    },
    {
      id: 104,
      title: 'Panoramic City View',
      name: 'PROPOSING WITH BOSPORUS VIEW HAPPY & ME',
      description:
        "A breathtaking proposal with panoramic views of Istanbul's Bosphorus, creating an unforgettable moment.",
      image: [
        '/images/packages/bosphorus-view-proposal.jpg',
        '/images/packages/bosphorus-view-proposal-2.jpg',
      ],
      link: '/packages/bosphorus-view',
    },
  ]

  // --- WhatsApp Configuration for the final CTA button ---
  const whatsappPhoneNumber = '237677246624'
  const ctaWhatsappMessage = encodeURIComponent(
    "Hello, I'm interested in your Wedding Packages in Istanbul. Could you please provide more details?"
  )
  const ctaWhatsappLink = `https://wa.me/${whatsappPhoneNumber}?text=${ctaWhatsappMessage}`
  // --- END WhatsApp Configuration ---

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[90vh] flex items-center justify-center text-center overflow-hidden">
        {/* Background Video */}
        <iframe
          className="absolute top-1/2 left-1/2 w-full h-full object-cover transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          src={`https://www.youtube.com/embed/${heroVideoId}?autoplay=1&mute=1&loop=1&playlist=${heroVideoId}&controls=0&modestbranding=1&showinfo=0&rel=0&iv_load_policy=3`}
          title="Make Your Dream Wedding in Istanbul"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>

        {/* Hero Content */}
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <a
            href={`https://www.youtube.com/watch?v=${heroVideoId}`} // Link to the full YouTube video
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-gray-900 font-bold rounded-full text-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
          >
            Watch on Youtube
          </a>
        </div>
      </section>

      {/* Weddings with a Bosphorus View Section (Local Video) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12">
          Weddings with a Bosphorus View
        </h2>
        <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-xl overflow-hidden mb-8 shadow-xl">
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            src={bosphorusWedding.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            title={bosphorusWedding.alt}
          >
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="text-lg text-center max-w-3xl mx-auto leading-relaxed">
          {bosphorusWedding.description}
        </p>
      </section>

      {/* Dream Weddings on a Yacht in Istanbul Section (Local Video) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12">
          Dream Weddings on a Yacht in Istanbul
        </h2>
        <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-xl overflow-hidden mb-8 shadow-xl">
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            src={yachtWedding.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            title={yachtWedding.alt}
          >
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="text-lg text-center max-w-3xl mx-auto leading-relaxed">
          {yachtWedding.description}
        </p>
      </section>

      {/* Cultural Weddings Made Just for You in Istanbul Section (Local Video) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12">
          Cultural Weddings Made Just for You in Istanbul
        </h2>
        <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-xl overflow-hidden mb-8 shadow-xl">
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            src={culturalWedding.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            title={culturalWedding.alt}
          >
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="text-lg text-center max-w-3xl mx-auto leading-relaxed">
          {culturalWedding.description}
        </p>
      </section>

      {/* Selected Weddings of 2024 Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-inner">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16">
          Selected Weddings of 2024
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {selectedWeddings.map((wedding, idx) => (
            <div key={idx} className="text-center">
              <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-md mb-4">
                <Image
                  src={wedding.image}
                  alt={wedding.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold">{wedding.name}</h3>
              <p className="text-gray-600 dark:text-gray-300">{wedding.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials from couples Section - Beautified with images */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12">
          Testimonials from our Happy Couples
        </h2>
        <p className="text-lg text-center max-w-3xl mx-auto leading-relaxed mb-12 sm:mb-16">
          Hear directly from the brides and grooms who trusted us to make their
          dream wedding in Istanbul a reality. Their joy is our greatest reward!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col justify-between items-center text-center"
            >
              <div className="relative w-24 h-24 mb-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  sizes="96px" // Fixed size for avatar-like images
                  className="rounded-full object-cover border-4 border-gray-200 dark:border-gray-700 shadow-md"
                />
              </div>
              <p className="text-gray-700 dark:text-gray-200 italic mb-4">
                "{testimonial.quote}"
              </p>
              <div className="mt-auto">
                {' '}
                {/* Pushes content to the bottom if cards have varying heights */}
                <p className="font-bold text-gray-900 dark:text-white text-xl">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-inner flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Us</h2>
          <p className="text-lg leading-relaxed mb-4">
            At Global Bush Travel and Tourism Agency, we turn travel dreams into
            unforgettable realities. Our journey began with a deep passion for
            culture, exploration, and creating meaningful experiences for every
            traveler. Founded by a dynamic team with rich backgrounds in
            hospitality, event coordination, and tourism, Global Bush was built
            on a shared vision: to connect people with the beauty, diversity,
            and adventure the world—and especially Africa—has to offer.
          </p>
          <p className="text-lg leading-relaxed mb-4">
            For us, travel is more than just movement—it's about experiencing
            new cultures, discovering hidden gems, and making lifelong memories.
            Every tour, trip, or event we organize is carefully crafted with
            attention to detail, personalized service, and a genuine love for
            what we do.
          </p>
          <p className="text-lg leading-relaxed">
            Whether you’re planning a luxury getaway, cultural adventure, group
            tour, or special event, we approach it with the same dedication and
            care as if we were planning it for ourselves. Let Global Bush be
            your trusted guide. Your dream journey starts here.
          </p>
        </div>
        <div className="lg:w-1/2 relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-xl">
          <Image
            src={aboutUsImage}
            alt="About Us | Global Bush"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Wedding Packages in Istanbul CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          Our Wedding packages
        </h2>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          Discover all-inclusive wedding packages around the world for a
          seamless and unforgettable celebration.
        </p>
        <a
          href={ctaWhatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 bg-gray-900 text-white font-bold rounded-full text-lg shadow-lg hover:bg-gray-700 transform hover:scale-105 transition-all duration-300 mb-4"
        >
          Whatsapp us
        </a>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Or contact us directly: {whatsappPhoneNumber}
        </p>
      </section>
    </div>
  )
}
