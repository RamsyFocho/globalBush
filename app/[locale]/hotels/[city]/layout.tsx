// app/hotels/[city]/layout.tsx
import type { Metadata } from "next"

interface LayoutProps {
  children: React.ReactNode
  params: Promise<{ city: string }>
}

export async function generateMetadata({ params }: Omit<LayoutProps, "children">): Promise<Metadata> {
  
  const paramsObj = await params;
  const city = paramsObj.city ? decodeURIComponent(paramsObj.city) : "Hotels"

  const slugCity = encodeURIComponent(city.toLowerCase().replace(/\s+/g, '-'))

  const title = `Cheap Hotels in ${city} | Compare Prices & deals | Global Bush Travel`
  const description = `Book affordable hotels in ${city}. Compare prices, read reviews, and get the best deals with Global Bush Travel.`

  return {
    title,
    description,
    keywords: [
      `${city} hotels`,
      `cheap hotels in ${city}`,
      `${city} hotels`,
      `Affordable hotels in ${city}`,
      `Best hotels in ${city}`,
      `Hotels near ${city}`,
      `book hotels in ${city}`,
      "hotel booking",
      "hotel deals",
      "cheap hotels",
      "luxury hotels",
      "Global Bush Travel"
    ],
    openGraph: {
      title,
      description,
      url: `https://globalbushtravel.com/hotels/${slugCity}`,
      siteName: "Global Bush Travel",
      images: [
        {
          url: "https://globalbushtravel.com/og-image.png",
          width: 1200,
          height: 630,
          alt: `Hotels in ${city}, Cameroon - Global Bush Travel`
        }
      ],
      locale: "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://globalbushtravel.com/og-image.png"]
    },
    alternates: {
      canonical: `https://globalbushtravel.com/hotels/${slugCity}`
    }
  }
}

export default function HotelLayout({ children, params }: LayoutProps) {
  return <>{children}</>
}