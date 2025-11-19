import { Clock, MapPin, Star, Users } from 'lucide-react'
import { Package } from './enhanced-package-results'
import { Card, CardContent } from './ui/card'
import Image from 'next/image'
import { Badge } from './ui/badge'
import Link from 'next/link'
import CurrencyDisplay from './currency-display'

function EnhancedPackageCard({ package: pkg }: { package: Package }) {
  return (
    <Card
      key={pkg.id}
      className="group hover:shadow-lg transition-shadow overflow-hidden"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="h-72 w-full relative">
          <Image
            src={pkg.image || '/placeholder.svg'}
            alt={pkg.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium">{pkg.rating}</span>
        </div>
        <div className="absolute top-4 left-4">
          <Badge className="bg-purple-600">{pkg.category}</Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-center justify-between w-full space-x-1 text-gray-500 dark:text-gray-400 mb-2">
          <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{pkg.destination}</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 ml-auto mr-0">
            ({pkg.reviews} reviews)
          </p>
        </div>

        <h3 className="font-semibold text-lg mb-2 line-clamp-1 capitalize">
          {pkg.title}
        </h3>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
            <Clock className="h-4 w-4" />
            <span className="text-sm">{pkg.duration}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
            <Users className="h-4 w-4" />
            <span className="text-sm">Up to {pkg.maxGuests}</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2 capitalize">
          {pkg.description}
        </p>
        {/* 
          <div className="flex flex-wrap gap-1 mb-4">
               {pkg.inclusions
                    .slice(0, 3)
                    .map((inclusion) => (
                         <Badge
                              key={inclusion}
                              variant="secondary"
                              className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
                         >
                              {inclusion}
                         </Badge>
                    ))}
               {pkg.inclusions.length > 3 && (
                    <Badge
                         variant="secondary"
                         className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
                    >
                         +{pkg.inclusions.length - 3}{" "}
                         more
                    </Badge>
               )}
          </div> */}

        <div className="flex items-center justify-between">
          <div>
            <CurrencyDisplay
              price={pkg.price}
              className="font-bold text-purple-600 dark:text-purple-400 text-xl"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              per person
            </p>
          </div>
          <Link
            href={`/packages/holiday/${pkg.slug}`}
            className="underline text-primary hover:text-primary/40"
          >
            View more
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export default EnhancedPackageCard
