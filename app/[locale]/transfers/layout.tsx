import type { Metadata } from 'next'
// import { Inter } from 'next/font/google'
// import './globals.css'

// const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Airport Transfers & Taxi Services - Best Price Guarantee | Global Bush Travel',
    template: '%s | Global Bush Travel Transfers'
  },
  description: 'Book reliable airport transfers, taxi services, and private car hires. Fixed prices, 24/7 customer support, and professional drivers. Best price guarantee for your transportation needs.',
  keywords: 'airport transfers, taxi service, airport taxi, private car hire, transportation, airport shuttle, hotel transfers, reliable taxi',
  
  openGraph: {
    title: 'Airport Transfers & Taxi Services - Best Price Guarantee',
    description: 'Book reliable airport transfers, taxi services, and private car hires. Fixed prices, 24/7 customer support.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Global Bush Travel',
    images: [
      {
        url: '/images/transfer-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Global Bush Travel - Airport Transfers & Taxi Services'
      }
    ],
  },
  
  twitter: {
    card: 'summary_large_image',
    title: 'Airport Transfers & Taxi Services - Best Price Guarantee',
    description: 'Book reliable airport transfers, taxi services, and private car hires.',
    images: ['/images/transfer-og-image.jpg'],
    creator: '@globalbushtravel',
  },
  
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  
  alternates: {
    canonical: 'https://globalbushtravel.com/transfers',
    languages: {
      'en-US': 'https://globalbushtravel.com/transfers',
      'fr-FR': 'https://globalbushtravel.com/fr/transfers',
    },
  },
  
  category: 'travel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Global Bush Travel',
    description: 'Professional airport transfer and transportation services',
    url: 'https://globalbushtravel.com',
    logo: 'https://globalbushtravel.com/images/logo.png',
    telephone: '+1-234-567-8900',
    email: 'info@globalbushtravel.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Travel Street',
      addressLocality: 'City',
      addressRegion: 'State',
      postalCode: '12345',
      addressCountry: 'US'
    },
    sameAs: [
      'https://www.facebook.com/globalbushtravel',
      'https://www.twitter.com/globalbushtravel',
      'https://www.instagram.com/globalbushtravel'
    ],
    offers: {
      '@type': 'AggregateOffer',
      offerCount: '1000',
      lowPrice: '25.00',
      highPrice: '200.00',
      priceCurrency: 'USD',
      description: 'Airport transfer services from $25',
      areaServed: ['Worldwide'],
      businessFunction: 'https://schema.org/Transport'
    }
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Airport Transfer Services',
    description: 'Professional airport transfer services including private cars, taxis, and shuttle services',
    provider: {
      '@type': 'Organization',
      name: 'Global Bush Travel'
    },
    areaServed: {
      '@type': 'Country',
      name: 'Worldwide'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Transfer Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Airport to Hotel Transfer',
            description: 'Private transfer from airport to your hotel'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Hotel to Airport Transfer',
            description: 'Private transfer from your hotel to airport'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Private Car Service',
            description: 'Luxury private car with professional driver'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Group Shuttle Service',
            description: 'Shared shuttle service for groups'
          }
        }
      ]
    }
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://globalbushtravel.com'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Transfers',
        item: 'https://globalbushtravel.com/transfers'
      }
    ]
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book an airport transfer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can book airport transfers easily through our website or mobile app. Simply enter your pickup location, destination, date, and time, and choose from available vehicle options.'
        }
      },
      {
        '@type': 'Question',
        name: 'Are your transfer prices fixed?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, all our transfer prices are fixed. The price you see during booking is the price you pay, with no hidden charges or surge pricing.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you provide meet and greet services?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we offer meet and greet services where our driver will meet you at the arrivals hall with a name sign for easy identification.'
        }
      },
      {
        '@type': 'Question',
        name: 'What happens if my flight is delayed?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We monitor flight arrivals in real-time. If your flight is delayed, your driver will adjust the pickup time accordingly at no extra cost.'
        }
      },
      {
        '@type': 'Question',
        name: 'Can I cancel or modify my booking?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, you can cancel or modify your booking free of charge up to 24 hours before your scheduled pickup time.'
        }
      }
    ]
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/images/hero-transfer.jpg" as="image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon?<generated>" type="image/<generated>" sizes="<generated>" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Additional meta tags for transfers */}
        <meta name="geo.region" content="WORLD" />
        <meta name="geo.placename" content="Global Services" />
        <meta name="geo.position" content="0;0" />
        <meta name="ICBM" content="0, 0" />
        
        {/* Mobile specific */}
        <meta name="theme-color" content="#0066CC" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="GB Travel" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}