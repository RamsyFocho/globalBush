'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCurrency } from '@/context/CurrencyContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { CarRentalBookingResponse } from '@/lib/types'
import { 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  User,
  Car,
  DollarSign,
  Download,
  Printer,
  Share2,
  Clock,
  RefreshCw,
  XCircle,
  Loader2
} from 'lucide-react'
import Image from 'next/image'
import { formatCurrency } from '@/lib/utils'
import { toast } from '@/hooks/use-toast'
import { useCarRentalCancelMutation, useCarRentalBookingDetails } from '@/lib/react-query/car-rentals.query'

interface Props {
  bookingData: CarRentalBookingResponse
  onBookingUpdate?: (data: CarRentalBookingResponse) => void
}

export function CarRentalConfirmation({ bookingData, onBookingUpdate }: Props) {
  const router = useRouter()
  const { formatCurrency } = useCurrency()
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [isCancelled, setIsCancelled] = useState(false)
  
  const cancelMutation = useCarRentalCancelMutation()
  const { refetch: refetchDetails, isFetching } = useCarRentalBookingDetails(
    bookingData.confirmationNumber,
    false
  )
  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // Create a JSON blob for download
    const dataStr = JSON.stringify(bookingData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `booking-${bookingData.confirmationNumber}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleShare = async () => {
    const shareText = `Car Rental Booking Confirmed!\nConfirmation: ${bookingData.confirmationNumber}\nCar: ${bookingData.rental.carDetails.carModel}\nPickup: ${bookingData.rental.pickup.dateTime}`
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Car Rental Booking Confirmation',
          text: shareText,
        })
      } catch (error) {
        console.log('Share cancelled')
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText)
      toast({
        title: 'Copied to clipboard!',
        description: 'Booking details copied to clipboard',
      })
    }
  }

  const handleRefreshDetails = async () => {
    try {
      const result = await refetchDetails()
      if (result.data) {
        onBookingUpdate?.(result.data)
        toast({
          title: 'Details Refreshed',
          description: 'Booking details have been updated',
        })
      }
    } catch (error) {
      toast({
        title: 'Refresh Failed',
        description: 'Could not refresh booking details',
        variant: 'destructive',
      })
    }
  }

  const handleCancelBooking = async () => {
    try {
      const response = await cancelMutation.mutateAsync({
        confirmation_id: bookingData.confirmationNumber
      })

      if (response.status === 'success' || response.status === 'CANCELLED') {
        setIsCancelled(true)
        toast({
          title: 'Booking Cancelled',
          description: response.message || 'Your booking has been successfully cancelled',
        })
        setShowCancelDialog(false)
        
        // Clear session storage
        sessionStorage.removeItem('carRentalBookingConfirmation')
      } else {
        throw new Error(response.message || 'Cancellation failed')
      }
    } catch (error) {
      console.error('Cancellation error:', error)
      toast({
        title: 'Cancellation Failed',
        description: error instanceof Error ? error.message : 'Could not cancel booking',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6">
      {/* Success/Cancelled Header */}
      <Card className={isCancelled ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"}>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-4">
            {isCancelled ? (
              <XCircle className="h-16 w-16 text-red-600" />
            ) : (
              <CheckCircle2 className="h-16 w-16 text-green-600" />
            )}
            <div>
              <h1 className={`text-2xl md:text-3xl font-bold ${isCancelled ? 'text-red-900' : 'text-green-900'}`}>
                {isCancelled ? 'Booking Cancelled' : 'Booking Confirmed!'}
              </h1>
              <p className={`mt-2 ${isCancelled ? 'text-red-700' : 'text-green-700'}`}>
                {isCancelled 
                  ? 'Your car rental booking has been cancelled' 
                  : 'Your car rental has been successfully booked'}
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <p className={`text-sm ${isCancelled ? 'text-red-700' : 'text-green-700'}`}>
                Confirmation Number
              </p>
              <Badge className={`text-lg px-4 py-2 ${isCancelled ? 'bg-red-600' : 'bg-green-600'}`}>
                {bookingData.confirmationNumber}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-2 justify-center print:hidden">
              <Button 
                onClick={handleRefreshDetails} 
                variant="outline" 
                size="sm"
                disabled={isFetching || isCancelled}
              >
                {isFetching ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4 mr-2" />
                )}
                Refresh
              </Button>
              <Button onClick={handlePrint} variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button onClick={handleDownload} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button onClick={handleShare} variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              {!isCancelled && (
                <Button 
                  onClick={() => setShowCancelDialog(true)} 
                  variant="destructive" 
                  size="sm"
                  disabled={cancelMutation.isPending}
                >
                  {cancelMutation.isPending ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-2" />
                  )}
                  Cancel Booking
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customer Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Customer Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <User className="h-5 w-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium">{bookingData.customerName}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{bookingData.customerEmailId}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <p className="font-medium">{bookingData.customerContactNumber}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Booking Date</p>
                <p className="font-medium">{bookingData.booking_date}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vehicle Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Car className="h-5 w-5" />
            Vehicle Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative w-full md:w-48 h-32 bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={bookingData.rental.carDetails.carImage}
                alt={bookingData.rental.carDetails.carModel}
                fill
                className="object-contain"
              />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-xl font-semibold">
                  {bookingData.rental.carDetails.carModel}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="relative w-20 h-8">
                    <Image
                      src={bookingData.rental.vendor.vendorImage}
                      alt={bookingData.rental.vendor.name}
                      fill
                      className="object-contain"
                      onError={(e) => {
                        // Fallback to text if image fails
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>
                  <Badge variant="outline">{bookingData.rental.vendor.name}</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pickup & Dropoff Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pickup */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="h-5 w-5 text-green-600" />
              Pickup
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex items-center gap-2 text-green-600 font-medium mb-1">
                <Calendar className="h-4 w-4" />
                <span>{bookingData.rental.pickup.dateTime}</span>
              </div>
              <p className="font-semibold">{bookingData.rental.pickup.locationName}</p>
              <p className="text-sm text-gray-600 mt-1">
                {bookingData.rental.pickup.address}
              </p>
            </div>
            <Separator />
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>{bookingData.rental.pickup.telephone}</span>
            </div>
          </CardContent>
        </Card>

        {/* Dropoff */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="h-5 w-5 text-red-600" />
              Drop-off
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex items-center gap-2 text-red-600 font-medium mb-1">
                <Calendar className="h-4 w-4" />
                <span>{bookingData.rental.dropoff.dateTime}</span>
              </div>
              <p className="font-semibold">{bookingData.rental.dropoff.locationName}</p>
              <p className="text-sm text-gray-600 mt-1">
                {bookingData.rental.dropoff.address}
              </p>
            </div>
            <Separator />
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>{bookingData.rental.dropoff.telephone}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Payment Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Rental Amount</span>
              <span className="font-medium">
                {formatCurrency(parseFloat(bookingData.rental.fee.rateTotalAmount), bookingData.rental.fee.currencyCode)}
              </span>
            </div>
            {parseFloat(bookingData.rental.fee.insuranceAmount) > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Insurance</span>
                <span className="font-medium">
                  {formatCurrency(parseFloat(bookingData.rental.fee.insuranceAmount), bookingData.rental.fee.currencyCode)}
                </span>
              </div>
            )}
            {parseFloat(bookingData.rental.fee.extrasAmount) > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Extras</span>
                <span className="font-medium">
                  {formatCurrency(parseFloat(bookingData.rental.fee.extrasAmount), bookingData.rental.fee.currencyCode)}
                </span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between text-lg font-semibold">
              <span>Total Amount</span>
              <span className="text-primary">
                {formatCurrency(parseFloat(bookingData.rental.fee.rateTotalAmount), bookingData.rental.fee.currencyCode)}
              </span>
            </div>
            {parseFloat(bookingData.rental.fee.estimatedDeposit) > 0 && (
              <>
                <div className="flex justify-between text-sm text-orange-600">
                  <span>Estimated Deposit Required</span>
                  <span className="font-medium">
                    {formatCurrency(parseFloat(bookingData.rental.fee.estimatedDeposit), bookingData.rental.fee.currencyCode)}
                  </span>
                </div>
              </>
            )}
            {parseFloat(bookingData.rental.fee.remainingAmount) > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Remaining Amount</span>
                <span className="font-medium">
                  {formatCurrency(parseFloat(bookingData.rental.fee.remainingAmount), bookingData.rental.fee.currencyCode)}
                </span>
              </div>
            )}
          </div>

          {/* Extras Details */}
          {bookingData.rental.extrasDetails && bookingData.rental.extrasDetails.length > 0 && (
            <>
              <Separator />
              <div>
                <h4 className="font-semibold mb-2">Additional Extras</h4>
                <ul className="space-y-1">
                  {bookingData.rental.extrasDetails.map((extra: any, index: number) => (
                    <li key={index} className="text-sm text-gray-600">
                      • {extra.name || extra.description}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Warnings */}
      {bookingData.warning && bookingData.warning.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900">Important Information</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {bookingData.warning.map((warning: any, index: number) => (
                <li key={index} className="text-sm text-orange-800">
                  • {typeof warning === 'string' ? warning : warning.message || warning.text}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Important Notes */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-900">Important Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-blue-800">
          <p>• Please arrive at least 15 minutes before your pickup time</p>
          <p>• Bring a valid driver's license and credit card for the security deposit</p>
          <p>• Check the vehicle for any damage before driving off</p>
          <p>• Contact the rental location if you need to modify or cancel your booking</p>
          <p>• Keep this confirmation number for your records</p>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center print:hidden">
        <Button onClick={() => window.location.href = '/'} variant="outline" size="lg">
          Return to Home
        </Button>
        <Button onClick={() => window.location.href = '/car-rentals'} size="lg">
          Book Another Car
        </Button>
      </div>

      {/* Cancellation Confirmation Dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Booking?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this booking? This action cannot be undone.
              <div className="mt-4 space-y-2 text-sm">
                <p><strong>Confirmation Number:</strong> {bookingData.confirmationNumber}</p>
                <p><strong>Car:</strong> {bookingData.rental.carDetails.carModel}</p>
                <p><strong>Pickup:</strong> {bookingData.rental.pickup.dateTime}</p>
                <p className="mt-2 text-orange-600 font-medium">
                  Please check the cancellation policy for any applicable fees.
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={cancelMutation.isPending}>
              Keep Booking
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelBooking}
              disabled={cancelMutation.isPending}
              className="bg-red-600 hover:bg-red-700"
            >
              {cancelMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Cancelling...
                </>
              ) : (
                'Yes, Cancel Booking'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

