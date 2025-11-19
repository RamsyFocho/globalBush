'use client'

import React, { useState, useMemo, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useRouter } from 'next/navigation'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Description } from '@radix-ui/react-toast'

const visaServices = [
  {
    image: '/images/visa/italy.jpg',
    title: 'Italy',
    description:
      'We help you prepare and organize all required documents for your visa application.',
  },
  {
    image: '/images/visa/france.jpg',
    title: 'France',
    description:
      'We help you prepare and organize all required documents for your visa application.',
  },
  {
    image: '/images/visa/dubai.jpg',
    title: 'Dubai',
    description:
      'Our experienced team ensures your application is processed quickly and efficiently.',
  },
  {
    image: '/images/visa/tanzania.jpg',
    title: 'Tanzania',
    description:
      'Your personal information and documents are handled with the utmost security.',
  },
  {
    image: '/images/visa/turkey.jpg',
    title: 'Turkey',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },
  {
    image: '/images/visa/cmr.jpg',
    title: 'Cameroon',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },
  {
    image: '/images/visa/maldives.jpg',
    title: 'Maldives',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },
  {
    image: '/images/visa/seychelle.jpg',
    title: 'Seychelles',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },
  {
    image: '/images/visa/netherland.jpg',
    title: 'Netherland',
    description:
      'We help you prepare and organize all required documents for your visa application.',
  },
  {
    image: '/images/visa/belgium.jpg',
    title: 'Belgium',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },
  {
    image: '/images/visa/hungary.jpg',
    title: 'Hungary',
    description:
      'We help you prepare and organize all required documents for your visa application.',
  },
  {
    image: '/images/visa/singa.jpg',
    title: 'Singapore',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },

  {
    image: '/images/visa/egypt.jpg',
    title: 'Egypt',
    description:
      'Your personal information and documents are handled with the utmost security.',
  },

  {
    image: '/images/visa/india.jpg',
    title: 'India',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },

  {
    image: '/images/visa/greece.jpg',
    title: 'Greece',
    description:
      'Your personal information and documents are handled with the utmost security.',
  },
  {
    image: '/images/visa/Switzerland.jpg',
    title: 'Switzerland',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },
  {
    image: '/images/visa/lucia.jpg',
    title: 'ST Lucia',
    description:
      'Your personal information and documents are handled with the utmost security.',
  },
  {
    image: '/images/visa/germany.jpg',
    title: 'Germany',
    description:
      'We help you prepare and organize all required documents for your visa application.',
  },

  {
    image: '/images/visa/bora.jpg',
    title: 'Bora Bora',
    description:
      'Get personalized advice from our visa experts throughout the process.',
  },
  {
    image: '/images/visa/spain.jpg',
    title: 'Spain',
    description:
      'We help you prepare and organize all required documents for your visa application.',
  },
]

const ITEMS_PER_PAGE = 4

export function VisaServicesContent() {
  interface FormData {
    name: string
    phoneNumber: string
  }

  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [pendingTitle, setPendingTitle] = useState<string | null>(null)

  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const filteredServices = useMemo(() => {
    return visaServices.filter((service) =>
      service.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  const totalPages = Math.ceil(filteredServices.length / ITEMS_PER_PAGE)

  const paginatedServices = filteredServices.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1)
  }

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (container) {
      const scrollAmount = 300
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>()

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/visa/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Name: data.name,
          MobileNumber: data.phoneNumber,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        console.error(result.error)
        alert('Submission failed: ' + result.error)
        return
      }

      console.log('Success:', result)
      setIsModalOpen(false)
      if (pendingTitle) {
        router.push(`/visa/${pendingTitle}`)
      }
    } catch (error) {
      console.error('API Error:', error)
      alert('An unexpected error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const navigateToPage = (title: string) => {
    setPendingTitle(title)
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-8">
      {/* Search Field */}
      {/* <div className="flex justify-center">
        <Input
          type="text"
          placeholder="Search by country..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-full max-w-md"
        />
      </div> */}

      {/* Mobile Scrollable View */}
      {/* <div className="lg:hidden relative">
        <div className="flex items-center">
          <Button
            size="icon"
            variant="ghost"
            className="absolute left-0 z-10 bg-white"
            onClick={() => scroll('left')}
          >
            <ChevronLeft />
          </Button>

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto space-x-4 scrollbar-hide px-8 py-4"
          >
            {filteredServices.map((service, index) => (
              <Card
                key={index}
                className="flex-shrink-0 w-64 flex flex-col overflow-hidden rounded-lg shadow-sm border"
              >
                <div className="w-full h-48 overflow-hidden">
                  <img
                    src={service.image || '/placeholder.svg'}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-4 flex flex-col items-center justify-between flex-grow">
                  <h3 className="font-bold text-lg mb-4 text-center tracking-widest uppercase">
                    {service.title}
                  </h3>
                  <Button
                    variant="outline"
                    className="text-purple-600 border-purple-600 hover:bg-purple-600"
                    onClick={() => navigateToPage(service.title)}
                  >
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Know more
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="absolute right-0 z-10 bg-white"
            onClick={() => scroll('right')}
          >
            <ChevronRight />
          </Button>
        </div>
      </div> */}

      {/* Desktop Paginated Grid */}
      {/* <div className="hidden lg:grid lg:grid-cols-4 gap-6">
        {paginatedServices.length > 0 ? (
          paginatedServices.map((service, index) => (
            <Card
              key={index}
              className="flex flex-col overflow-hidden rounded-lg shadow-sm border"
            >
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={service.image || '/placeholder.svg'}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-4 flex flex-col items-center justify-between flex-grow">
                <h3 className="font-bold text-lg mb-4 text-center tracking-widest uppercase">
                  {service.title}
                </h3>
                <Button
                  variant="outline"
                  className="text-purple-600 border-purple-600 hover:bg-purple-600"
                  onClick={() => navigateToPage(service.title)}
                >
                  <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                  Know more
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No countries matched your search.
          </p>
        )}
      </div> */}

      {/* Pagination for Desktop */}
      {/* {totalPages > 1 && (
        <div className="hidden lg:flex justify-center items-center gap-4">
          <Button
            variant="outline"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <span className="text-sm font-medium text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )} */}

      {/* Visa Application Form */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-2xl">
            Start Your Visa Application
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">
              Ready to apply for your visa?
            </h3>
            <p className="text-gray-600 mb-6">
              Our visa experts will guide you through the entire process, from
              document preparation to submission. Get started today and let us
              handle the complexities for you.
            </p>
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              Start Application
            </Button>
          </div>
        </CardContent>
      </Card> */}

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h2 className="text-lg font-bold mb-4">Fill the Form</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Name</label>
                <input
                  {...register('name', {
                    required: 'Name is required',
                  })}
                  className="border w-full p-2 rounded"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium">
                  Mobile Number
                </label>
                <input
                  type="text"
                  {...register('phoneNumber', {
                    required: 'Phone Number is required',
                  })}
                  className="border w-full p-2 rounded"
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-sm">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                  disabled={isLoading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={`px-4 py-2 rounded text-white ${
                    isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600'
                  }`}
                  disabled={isLoading}
                >
                  {isLoading ? 'Submitting...' : 'Submit & Continue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
