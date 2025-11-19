'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'

import { MapPin } from 'lucide-react'
import { DataSortFilter } from '@/components/data-sort-filter'
import { packageSortOptions, sortData, filterData } from '@/lib/utils/sorting'
import { toast } from 'react-toastify'
import { useCurrency } from '@/context/CurrencyContext'
import EnhancedPackageCard from './enhanced-package-card'
import { packages } from '@/lib/data'

// types.ts (or similar file for your interface)
export interface Package {
  id: string
  title: string
  destination: string
  duration: string
  durationDays: number
  price: number
  image: string
  rating: number
  reviews: number
  inclusions: string[]
  description: string
  maxGuests: number
  slug: string
  category: string
}

export function EnhancedPackageResults() {
  const [currentSort, setCurrentSort] = useState('price-asc')
  const { formatCurrency } = useCurrency()
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({})

  const filteredAndSortedPackages = useMemo(() => {
    const filtered = filterData(packages, activeFilters)
    const sortOption = packageSortOptions.find(
      (option) => option.value === currentSort
    )
    return sortOption ? sortData(filtered, sortOption) : filtered
  }, [activeFilters, currentSort])

  const handleFilterClear = (filterKey: string) => {
    const newFilters = { ...activeFilters }
    delete newFilters[filterKey]
    setActiveFilters(newFilters)
  }

  const handleClearAllFilters = () => {
    setActiveFilters({})
  }

  return (
    <div className="space-y-6">
      <DataSortFilter
        sortOptions={packageSortOptions}
        currentSort={currentSort}
        onSortChange={setCurrentSort}
        activeFilters={activeFilters}
        onFilterClear={handleFilterClear}
        onClearAllFilters={handleClearAllFilters}
        resultCount={filteredAndSortedPackages.length}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedPackages.map((pkg) => (
          <EnhancedPackageCard key={pkg.id + pkg.title} package={pkg} />
        ))}
      </div>

      {filteredAndSortedPackages.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            No packages found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search criteria or filters to find more options.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={handleClearAllFilters}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  )
}
