'use client'

import type { Metadata } from 'next'
import { Breadcrumb } from '@/components/breadcrumb'
import { VisaServicesContent } from '@/components/visa-services-content'
import {
  StructuredData,
  organizationSchema,
} from '@/components/structured-data'
import { generateMetadata, seoPages } from '@/lib/seo/metadata'
import { Countries } from '@/lib/utils/countries'
import { useState, useMemo, useRef, useEffect } from 'react'
import PassportRanking from '@/components/visa/PassportRanking'
import VisaFaq from '@/components/visa/visa-faq'
import { useTravelStore } from '@/stores/useTravelStore'
import { useRouter } from 'next/navigation'
import CustomPassportRanking from '@/components/visa/custom-passport-ranking'
//export const metadata: Metadata = generateMetadata(seoPages.visa)

interface Country {
  code: string
  name: string[]
}

function VisaForm() {
  const { setPassport } = useTravelStore()
  const router = useRouter()

  const countries: Country[] = Countries || []
  const [citizenSearch, setCitizenSearch] = useState('')
  const [destinationSearch, setDestinationSearch] = useState('')
  const [selectedCitizen, setSelectedCitizen] = useState<Country | null>(null)
  const [selectedDestination, setSelectedDestination] =
    useState<Country | null>(null)
  const [showCitizenDropdown, setShowCitizenDropdown] = useState(false)
  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false)

  const citizenRef = useRef<HTMLDivElement>(null)
  const destinationRef = useRef<HTMLDivElement>(null)

  // Filter countries based on search inputs
  const filteredCitizenCountries = useMemo(() => {
    if (!citizenSearch) return countries
    return countries.filter((country) =>
      country.name.toLowerCase().includes(citizenSearch.toLowerCase())
    )
  }, [countries, citizenSearch])

  const filteredDestinationCountries = useMemo(() => {
    if (!destinationSearch) return countries
    return countries.filter((country) =>
      country.name.toLowerCase().includes(destinationSearch.toLowerCase())
    )
  }, [countries, destinationSearch])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        citizenRef.current &&
        !citizenRef.current.contains(event.target as Node)
      ) {
        setShowCitizenDropdown(false)
      }
      if (
        destinationRef.current &&
        !destinationRef.current.contains(event.target as Node)
      ) {
        setShowDestinationDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleCitizenSelect = (country: Country) => {
    setSelectedCitizen(country)
    setCitizenSearch(country.name)
    setShowCitizenDropdown(false)
  }

  const handleDestinationSelect = (country: Country) => {
    setSelectedDestination(country)
    setDestinationSearch(country.name)
    setShowDestinationDropdown(false)
  }

  const handleCitizenSearchChange = (value: string) => {
    setCitizenSearch(value)
    setSelectedCitizen(null)
    setShowCitizenDropdown(true)
  }

  const handleDestinationSearchChange = (value: string) => {
    setDestinationSearch(value)
    setSelectedDestination(null)
    setShowDestinationDropdown(true)
  }

  const handleCheckRequirements = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedCitizen || !selectedDestination) {
      alert(
        'Please select both your citizenship country and destination country'
      )
      return
    }

    if (selectedCitizen.code === selectedDestination.code) {
      alert('Please select different countries for citizenship and destination')
      return
    }

    // Add your form submission logic here
    console.log('Citizen country code:', selectedCitizen.code)
    console.log('Destination country:', selectedDestination)

    // You can redirect to results page or show modal here
    setPassport(selectedCitizen.code)
    router.push(`/visa/visa-requirement/${selectedDestination.name}`)
  }

  const clearCitizenField = () => {
    setCitizenSearch('')
    setSelectedCitizen(null)
    setShowCitizenDropdown(false)
  }

  const clearDestinationField = () => {
    setDestinationSearch('')
    setSelectedDestination(null)
    setShowDestinationDropdown(false)
  }

  return (
    <form onSubmit={handleCheckRequirements} className="w-full">
      <div className="flex flex-col md:flex-row gap-4 items-stretch">
        {/* Citizens of - Searchable Input */}
        <div className="flex-1" ref={citizenRef}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            for citizens of
          </label>
          <div className="relative">
            <div className="flex items-center">
              <input
                type="text"
                value={citizenSearch}
                onChange={(e) => handleCitizenSearchChange(e.target.value)}
                onFocus={() => setShowCitizenDropdown(true)}
                placeholder="Type to search countries..."
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[44px] pr-10"
                required
              />
              {citizenSearch && (
                <button
                  type="button"
                  onClick={clearCitizenField}
                  className="absolute right-3 text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              )}
            </div>

            {showCitizenDropdown && filteredCitizenCountries.length > 0 && (
              <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {filteredCitizenCountries.map((country) => (
                  <div
                    key={`citizen-${country.code}`}
                    className="p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors duration-150"
                    onClick={() => handleCitizenSelect(country)}
                  >
                    <div className="font-medium text-gray-900">
                      {country.name}
                    </div>
                    <div className="text-sm text-gray-500">{country.code}</div>
                  </div>
                ))}
              </div>
            )}

            {showCitizenDropdown &&
              citizenSearch &&
              filteredCitizenCountries.length === 0 && (
                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  <div className="p-3 text-gray-500 text-center">
                    No countries found
                  </div>
                </div>
              )}
          </div>
        </div>

        {/* Traveling to - Searchable Input */}
        <div className="flex-1" ref={destinationRef}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            traveling to
          </label>
          <div className="relative">
            <div className="flex items-center">
              <input
                type="text"
                value={destinationSearch}
                onChange={(e) => handleDestinationSearchChange(e.target.value)}
                onFocus={() => setShowDestinationDropdown(true)}
                placeholder="Type to search countries..."
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[44px] pr-10"
                required
              />
              {destinationSearch && (
                <button
                  type="button"
                  onClick={clearDestinationField}
                  className="absolute right-3 text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              )}
            </div>

            {showDestinationDropdown &&
              filteredDestinationCountries.length > 0 && (
                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {filteredDestinationCountries.map((country) => (
                    <div
                      key={`destination-${country.code}`}
                      className="p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors duration-150"
                      onClick={() => handleDestinationSelect(country)}
                    >
                      <div className="font-medium text-gray-900">
                        {country.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {country.code}
                      </div>
                    </div>
                  ))}
                </div>
              )}

            {showDestinationDropdown &&
              destinationSearch &&
              filteredDestinationCountries.length === 0 && (
                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  <div className="p-3 text-gray-500 text-center">
                    No countries found
                  </div>
                </div>
              )}
          </div>
        </div>

        {/* Check Requirements Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition duration-200 min-h-[44px] whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!selectedCitizen || !selectedDestination}
          >
            Check requirements
          </button>
        </div>
      </div>

      {/* Debug info - remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <div className="mt-4 p-2 bg-gray-100 rounded text-xs">
          <div>
            Selected Citizen:{' '}
            {selectedCitizen
              ? `${selectedCitizen.name} (${selectedCitizen.code})`
              : 'None'}
          </div>
          <div>
            Selected Destination:{' '}
            {selectedDestination
              ? `${selectedDestination.name} (${selectedDestination.code})`
              : 'None'}
          </div>
        </div>
      )}
    </form>
  )
}

export default function VisaPage() {
  return (
    <>
      <StructuredData data={organizationSchema} />

      {/* Header Section with Background Image */}
      <div
        className="relative bg-cover bg-center bg-no-repeat py-16"
        style={{
          backgroundImage: 'url("/Visa-Hero.jpg")',
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="container relative mx-auto px-4">
          {/* <Breadcrumb className="mb-6 text-white" />*/}

          {/* Centered Content */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="max-w-3xl mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">
                Country Embassy Entry Visa Requirements and Passport Ranking

              </h1>
              <p className="text-xl text-white/90">
                Sometimes a journey of a thousand miles begins with a visa.
                Check your destination and apply online for any visa in the
                world.
              </p>
            </div>

            {/* Centered Visa Requirements Form */}
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-4xl">
              <VisaForm />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-4 py-8">
        <PassportRanking />
        <VisaServicesContent />
        <CustomPassportRanking
          weights={{
            'Visa-free': 2,
            'Visa on arrival': 1,
            'Visa required': 0,
            eVisa: 1,
            eTA: 1,
            'Tourist card': 0,
            'Freedom of movement': 3,
            'Not admitted': -1,
          }}
        />
        <VisaFaq />
      </div>
    </>
  )
}
