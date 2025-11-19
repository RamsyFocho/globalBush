import { notFound } from 'next/navigation' // For handling package not found
import Image from 'next/image'

// Assuming these components and icons are from shadcn/ui and lucide-react
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, MapPin, Clock, Users, CheckCircle } from 'lucide-react'
import { packages } from '@/lib/data'
import CurrencyDisplay from '@/components/currency-display'
import WhatsAppBtn from '@/components/whatsapp-btn'
import { Breadcrumb } from '@/components/breadcrumb'

interface PackageDetailsPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return packages.map(({ slug }) => ({ slug }))
}

export default async function PackageDetailsPage({
  params,
}: PackageDetailsPageProps) {
  const { slug } = await params
  const pkg = packages.find((p) => p.slug === slug)

  if (!pkg) {
    notFound() // Next.js built-in notFound handler
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb className="max-w-4xl mx-auto" />
      <div className="max-w-4xl mt-10 mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
        <div className="relative h-96 w-full">
          <Image
            src={pkg.image || '/placeholder.svg'}
            alt={pkg.title}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">
              {pkg.rating.toFixed(1)} ({pkg.reviews} reviews)
            </span>
          </div>
          <div className="absolute top-4 left-4">
            <Badge className="bg-purple-600 text-white text-base">
              {pkg.category}
            </Badge>
          </div>
        </div>

        <div className="p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 capitalize">
            {pkg.title}
          </h1>

          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-x-4 md:space-y-0 text-gray-600 dark:text-gray-400 mb-4">
            <div className="flex items-center space-x-1">
              <MapPin className="h-5 w-5" />
              <span className="text-lg">{pkg.destination}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-5 w-5" />
              <span className="text-lg">{pkg.duration}</span>
            </div>
            {pkg.maxGuests > 0 && (
              <div className="flex items-center space-x-1">
                <Users className="h-5 w-5" />
                <span className="text-lg">Up to {pkg.maxGuests} guests</span>
              </div>
            )}
          </div>

          <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-6">
            {pkg.description}
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
            What's Included
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-gray-700 dark:text-gray-300 mb-6">
            {pkg.inclusions.map((inclusion, index) => (
              <li key={index} className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>{inclusion}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col md:flex-row items-center justify-between mt-6">
            <div className="flex md:block mb-4 md:mb-0">
              <CurrencyDisplay
                price={pkg.price}
                className="font-bold text-purple-600 dark:text-purple-400 text-3xl"
              />

              <p className="text-sm text-gray-500 dark:text-gray-400">
                {(pkg.price > 0 && pkg.category.includes('Proposal')) ||
                pkg.category.includes('Honeymoon')
                  ? 'per couple'
                  : 'per person'}
              </p>
            </div>
            <WhatsAppBtn pkg={pkg} />
          </div>
        </div>
      </div>
    </div>
  )
}
