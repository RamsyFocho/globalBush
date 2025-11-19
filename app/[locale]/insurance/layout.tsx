import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Global Bush Travel Insurance - Worldwide Coverage & 24/7 Support',
    template: '%s | Global Bush Travel Insurance'
  },
  description: 'Get comprehensive travel insurance coverage worldwide. Instant certificates, 24/7 emergency assistance, visa refusal protection, and competitive prices. Secure your journey today!',
  keywords: [
    'travel insurance',
    'global travel insurance',
    'international travel insurance',
    'worldwide coverage',
    'visa refusal insurance',
    'emergency medical travel insurance',
    'comprehensive travel insurance',
    'cheap travel insurance',
    'best travel insurance',
    'travel medical insurance',
    'trip cancellation insurance',
    'travel insurance quotes',
    'instant travel insurance',
    '24/7 travel assistance',
    'global bush travel',
    'international healthcare coverage',
    'multi-trip insurance',
    'family travel insurance',
    'business travel insurance',
    'adventure travel insurance'
  ].join(', '),
  authors: [{ name: 'Global Bush Travel Insurance' }],
  creator: 'Global Bush Travel Insurance',
  publisher: 'Global Bush Travel Insurance',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://globalbushtravel.com/insurance'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'fr-FR': '/fr-FR',
      'de-DE': '/de-DE',
      'es-ES': '/es-ES',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://globalbushtravel.com/insurance',
    siteName: 'Global Bush Travel Insurance',
    title: 'Global Bush Travel Insurance - Worldwide Coverage & 24/7 Support',
    description: 'Comprehensive travel insurance with instant certificates, 24/7 emergency assistance, and visa refusal protection. Secure your global adventures today!',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Global Bush Travel Insurance - Secure Your Journey Worldwide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Bush Travel Insurance - Worldwide Coverage & 24/7 Support',
    description: 'Get comprehensive travel insurance coverage worldwide with instant certificates and 24/7 support.',
    creator: '@globalbushtravel',
    images: ['/og-image.jpg'],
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
    google: 'your-google-search-console-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  category: 'travel insurance',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}