'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Mail, User, Home, Car } from 'lucide-react'
import { Suspense } from 'react'

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const confirmationNumber = searchParams.get('confirmationNumber')
  const customerEmail = searchParams.get('customerEmail')

  if (!confirmationNumber || !customerEmail) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="pt-6 text-center space-y-4">
            <div className="text-6xl">😕</div>
            <h2 className="text-2xl font-bold">No Booking Found</h2>
            <p className="text-gray-600">
              We couldn't find your booking confirmation. This may happen if:
            </p>
          
            <div className="flex flex-col gap-2 pt-4">
              <Button onClick={() => router.push('/car-rentals')} size="lg">
                Search for Cars
              </Button>
              <Button 
                onClick={() => router.push('/')} 
                variant="outline"
              >
                Return to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full shadow-lg">
        <div className="pt-8 pb-8">
          <div className="flex flex-col items-center text-center space-y-6">
            {/* Success Icon */}
            <div className="relative">
              <div className="absolute inset-0 bg-green-500 rounded-full opacity-20 animate-ping"></div>
              <div className="relative bg-green-100 p-4 rounded-full">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
              </div>
            </div>

            {/* Success Message */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-green-900">
                Booking Confirmed!
              </h1>
              <p className="text-green-700 text-lg">
                Your car rental has been successfully booked
              </p>
            </div>

            {/* Confirmation Number */}
            <div className="w-full max-w-md space-y-3 bg-green-200/10 p-6 rounded-lg">
              <p className="text-sm text-green-700 font-medium">
                Confirmation Number
              </p>
              <Badge className="text-xl px-6 py-3 bg-green-600 hover:bg-green-700">
                {confirmationNumber}
              </Badge>
              <p className="text-xs text-gray-600 mt-2">
                Please save this number for your records
              </p>
            </div>

            {/* Email Confirmation Notice */}
            <div className="w-full max-w-md bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                📧 A confirmation email with all booking details has been sent to{' '}
                <span className="font-semibold">{customerEmail}</span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 w-full max-w-md">
              <Button 
                onClick={() => router.push('/')} 
                variant="outline" 
                size="lg"
                className="flex-1"
              >
                <Home className="h-4 w-4 mr-2" />
                Return to Home
              </Button>
              <Button 
                onClick={() => router.push('/car-rentals')} 
                size="lg"
                className="flex-1"
              >
                <Car className="h-4 w-4 mr-2" />
                Book Another Car
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CarRentalConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  )
}
