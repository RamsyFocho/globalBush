'use client'
import React, { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import {
  User,
  CreditCard,
  PlusCircle,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Check,
  Plane,
  MapPin,
  FileText,
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'
// Email sending is handled server-side in the API route

interface BookingFormProps {
  sessionId: string
  productData: any
  searchData: any
}

// Updated steps to include confirmation and booking results
const steps = [
  {
    id: 1,
    title: 'Passenger Details',
    icon: User,
    description: 'Your contact information',
  },
  {
    id: 2,
    title: 'Flight Details',
    icon: Plane,
    description: 'Flight information',
  },
  {
    id: 3,
    title: 'Extras & Confirmation',
    icon: PlusCircle,
    description: 'Additional services and confirmation',
  },
  {
    id: 4,
    title: 'Payment',
    icon: CreditCard,
    description: 'Secure card information',
  },
  {
    id: 5,
    title: 'Booking Confirmed',
    icon: Check,
    description: 'Your booking details',
  },
]

const titleOptions = ['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Prof']
const cardTypes = ['VISA', 'MASTERCARD']

const transferTypeCheck = (pickUpType?: string, dropOffType?: string) => {
  if (!pickUpType || !dropOffType) return 'N/A'
  if (pickUpType === 'AP' && dropOffType === 'AC') return 'Airport → Hotel'
  if (pickUpType === 'AP' && dropOffType === 'AP') return 'Airport → Airport'
  if (pickUpType === 'AC' && dropOffType === 'AP') return 'Hotel → Airport'
  if (pickUpType === 'AC' && dropOffType === 'AC') return 'Hotel → Hotel'
  return 'Transfer'
}

// Interface for booking results
interface BookingResult {
  status: string
  confirmationNumber: string
  customerName: string
  transferDescription: {
    supplierName: string
    outboundDetails: {
      transferDetails: {
        origin: string
        destination: string
        pickupDate: string
        pickupTime: string
        numUnits: string
        Vehicle: string
        vehicleImage: string
      }
      companyDetails: {
        name: string
        contactNumber: string
        emergencyContactNumber: string
        openingHours: string
      }
    }
    returnDetails?: {
      transferDetails: {
        origin: string
        destination: string
        pickupDate: string
        pickupTime: string
        numUnits: string
        Vehicle: string
        vehicleImage: string
      }
      companyDetails: {
        name: string
        contactNumber: string
        emergencyContactNumber: string
        openingHours: string
      }
    }
  }
}

export function BookingForm({
  sessionId,
  productData,
  searchData,
}: BookingFormProps) {
  let accomodationInfo = JSON.parse(
    localStorage.getItem('accomodationDetails') || '{}'
  )

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [extras, setExtras] = useState<
    Array<{ code: string; quantity: number }>
  >([])
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null)

  const transferType = useMemo(() => {
    const pickup = searchData?.pickup_location_type
    const dropoff = searchData?.dropoff_location_type

    if (!pickup || !dropoff) return null

    if (pickup === 'AP' && dropoff === 'AC') return 'airport-hotel'
    if (pickup === 'AC' && dropoff === 'AP') return 'hotel-airport'
    if (pickup === 'AP' && dropoff === 'AP') return 'airport-airport'
    if (pickup === 'AC' && dropoff === 'AC') return 'hotel-hotel'

    return 'other'
  }, [searchData])

  // Enhanced form schema with both arrival and departure flight details
  const formSchema = useMemo(() => {
    const baseSchema = z.object({
      pax_details: z.object({
        lead_title: z.string().min(1, 'Title is required'),
        lead_first_name: z
          .string()
          .min(2, 'First name must be at least 2 characters'),
        lead_last_name: z
          .string()
          .min(2, 'Last name must be at least 2 characters'),
        phone: z
          .string()
          .min(10, 'Phone number must be at least 10 characters'),
        email_id: z.string().email('Invalid email address'),
        address01: z.string().min(5, 'Address is required'),
        address02: z.string().optional(),
        zip_code: z.string().min(3, 'ZIP code is required'),
      }),
      // Always include both flight objects, but make them optional based on transfer type
      arrival_airline: z
        .object({
          airport_code: z
            .string()
            .min(3, 'Airport code is required')
            .max(3, 'Airport code must be 3 characters'),
          airline_code: z
            .string()
            .min(2, 'Airline code is required')
            .max(3, 'Airline code must be 2-3 characters'),
          airline_number: z
            .string()
            .min(1, 'Flight number is required')
            .max(10, 'Flight number is too long'),
        })
        .optional(),
      departure_airline: z
        .object({
          airport_code: z
            .string()
            .min(3, 'Airport code is required')
            .max(3, 'Airport code must be 3 characters'),
          airline_code: z
            .string()
            .min(2, 'Airline code is required')
            .max(3, 'Airline code must be 2-3 characters'),
          airline_number: z
            .string()
            .min(1, 'Flight number is required')
            .max(10, 'Flight number is too long'),
        })
        .optional(),
      payment_details: z.object({
        card_type: z.string().min(1, 'Card type is required'),
        card_no: z
          .string()
          .min(16, 'Card number must be 16 digits')
          .max(16, 'Card number must be 16 digits'),
        card_cvv: z
          .string()
          .min(3, 'CVV must be 3-4 digits')
          .max(4, 'CVV must be 3-4 digits'),
        expiry_date: z
          .string()
          .regex(/^\d{4}-\d{2}$/, 'Expiry date must be in YYYY-MM format'),
        card_holder_name: z.string().min(2, 'Cardholder name is required'),
      }),
      remark: z.string().optional(),
    })

    return baseSchema
  }, [transferType])

  type FormData = z.infer<typeof formSchema>

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pax_details: {
        lead_title: '',
        lead_first_name: '',
        lead_last_name: '',
        phone: '',
        email_id: '',
        address01: '',
        zip_code: '',
      },
      arrival_airline:
        transferType === 'airport-hotel'
          ? {
              airport_code: accomodationInfo?.originCode || '',
              airline_code: '',
              airline_number: '',
            }
          : undefined,
      departure_airline:
        transferType === 'hotel-airport'
          ? {
              airport_code: accomodationInfo?.originCode || '',
              airline_code: '',
              airline_number: '',
            }
          : undefined,
      payment_details: {
        card_type: '',
        card_no: '',
        card_cvv: '',
        expiry_date: '',
        card_holder_name: '',
      },
      remark: '',
    },
  })

  const addExtra = () => setExtras([...extras, { code: '', quantity: 1 }])
  const removeExtra = (index: number) =>
    setExtras(extras.filter((_, i) => i !== index))
  const updateExtra = (
    index: number,
    field: string,
    value: string | number
  ) => {
    const updated = [...extras]
    updated[index] = { ...updated[index], [field]: value }
    setExtras(updated)
  }

  const getFieldsForStep = (step: number) => {
    switch (step) {
      case 1:
        return ['pax_details'] as const
      case 2:
        const flightFields: (keyof FormData)[] = []
        if (transferType === 'airport-hotel')
          flightFields.push('arrival_airline')
        if (transferType === 'hotel-airport')
          flightFields.push('departure_airline')
        // For round trips or other types, include both
        if (
          transferType === 'airport-airport' ||
          transferType === 'hotel-hotel'
        ) {
          flightFields.push('arrival_airline', 'departure_airline')
        }
        return flightFields
      case 3:
        return [] as const // No form validation for extras step
      case 4:
        return ['payment_details'] as const
      case 5:
        return [] as const // Results step
      default:
        return []
    }
  }

  const nextStep = async () => {
    // For step 3, check if terms are accepted before proceeding
    if (currentStep === 3 && !termsAccepted) {
      toast({
        title: 'Confirmation Required',
        description: 'Please accept the terms and conditions to continue.',
        variant: 'destructive',
      })
      return
    }

    const fieldsToValidate = getFieldsForStep(currentStep)

    // Only validate if there are fields to validate
    if (fieldsToValidate.length > 0) {
      const isValid = await form.trigger(fieldsToValidate)
      if (!isValid) {
        toast({
          title: 'Validation Error',
          description: 'Please check the highlighted fields and try again.',
          variant: 'destructive',
        })
        return
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, steps.length))
  }

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      let accomodation_details

      // For airport-hotel transfers, accommodation is the dropoff location
      if (transferType === 'airport-hotel') {
        accomodation_details = {
          accomodation_name: accomodationInfo?.endName || 'Hotel/Accommodation',
          accomodation_address01:
            accomodationInfo?.endDetails || 'Address not provided',
          accomodation_address02: 'Hotel details from search location',
        }
      }
      // Hotel → Airport (hotel = pickup)
      else if (transferType === 'hotel-airport') {
        accomodation_details = {
          accomodation_name:
            accomodationInfo?.originName || 'Hotel/Accommodation',
          accomodation_address01:
            accomodationInfo?.originDetails || 'Address not provided',
          accomodation_address02: 'Hotel details from search location',
        }
      }

      // Prepare flight details - only include what's relevant for the transfer type
      let departure_airline
      let arrival_airline

      if (transferType === 'hotel-airport' && data.departure_airline) {
        departure_airline = {
          airport_code: data.departure_airline.airport_code,
          airline_code: data.departure_airline.airline_code,
          airline_number: data.departure_airline.airline_number,
        }
      }

      if (transferType === 'airport-hotel' && data.arrival_airline) {
        arrival_airline = {
          airport_code: data.arrival_airline.airport_code,
          airline_code: data.arrival_airline.airline_code,
          airline_number: data.arrival_airline.airline_number,
        }
      }

      // For round trips, include both
      if (
        (transferType === 'airport-airport' ||
          transferType === 'hotel-hotel') &&
        data.arrival_airline &&
        data.departure_airline
      ) {
        arrival_airline = {
          airport_code: data.arrival_airline.airport_code,
          airline_code: data.arrival_airline.airline_code,
          airline_number: data.arrival_airline.airline_number,
        }
        departure_airline = {
          airport_code: data.departure_airline.airport_code,
          airline_code: data.departure_airline.airline_code,
          airline_number: data.departure_airline.airline_number,
        }
      }

      const bookingData = {
        session_id: sessionId,
        product_id: productData.general.productId,
        booking_type_id: productData.general.bookingTypeId,
        client_reference: `TRF-${Math.random()
          .toString(36)
          .substring(2, 9)
          .toUpperCase()}`,
        pax_details: data.pax_details,
        payment_details: data.payment_details,
        remark: data.remark,
        ...(accomodation_details && { accomodation_details }),
        ...(departure_airline && { departure_airline }),
        ...(arrival_airline && { arrival_airline }),
        extras: extras.length > 0 ? extras : undefined,
      }

      console.log('Final Booking Payload:', bookingData)

      const response = await fetch('/api/transfers/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        toast({
          title: 'Booking Failed',
          description: `Error: ${errorData.message || errorData.error}`,
          variant: 'destructive',
        })
        throw new Error(
          errorData.message ||
            errorData.error ||
            `Server error: ${response.status}`
        )
      }

      const result = await response.json()
      console.log(result)

      // Email confirmation is sent by the server after successful booking

      // Set the booking result and move to results step
      setBookingResult(result)
      setCurrentStep(5) // Move to booking results step

      toast({
        title: 'Booking Submitted Successfully!',
        description: 'You will receive a confirmation email shortly.',
      })
    } catch (error) {
      console.error('Booking submission error:', error)
      toast({
        title: 'Booking Failed',
        description: `Error while booking: ${error}`,
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = (currentStep / steps.length) * 100

  const formatCurrency = (amount: number, currency?: string) => {
    if (isNaN(amount)) return 'Price not available'
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency || 'USD',
      }).format(amount)
    } catch (error) {
      return `${amount} ${currency || ''}`
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Date not specified'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch (error) {
      return dateString
    }
  }

  const formatTime = (timeString?: string) => {
    if (!timeString) return 'Time not specified'
    try {
      return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    } catch (error) {
      return timeString
    }
  }

  const BookingSummary = () => (
    <Card className="h-fit sticky top-24">
      <CardHeader className="bg-muted/50">
        <CardTitle className="text-lg">Booking Summary</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium">Vehicle:</span>
            <span>{productData?.general?.productType}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Provider:</span>
            <span>{productData?.general?.transferCompany}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Route:</span>
            <span className="text-right font-semibold">
              {transferTypeCheck(
                searchData?.pickup_location_type,
                searchData?.dropoff_location_type
              )}
            </span>
          </div>
          {(searchData?.arrival_date || searchData?.departure_date) && (
            <div className="flex items-center justify-between">
              <span className="font-medium">Travel Date:</span>
              <span>
                {formatDate(
                  searchData?.arrival_date || searchData?.departure_date
                )}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="font-medium">Passengers:</span>
            <span>
              {searchData?.adults || 0} Adults
              {parseInt(searchData?.children || '0') > 0 &&
                `, ${searchData.children} Children`}
              {parseInt(searchData?.infants || '0') > 0 &&
                `, ${searchData.infants} Infants`}
            </span>
          </div>
          {productData?.general?.transferTime && (
            <div className="flex items-center justify-between">
              <span className="font-medium">Duration:</span>
              <span>Approx. {productData.general.transferTime} min</span>
            </div>
          )}
          <div className="pt-4 border-t">
            <div className="flex items-center justify-between text-lg font-bold">
              <span>Total Price:</span>
              <span className="text-primary">
                {formatCurrency(
                  parseFloat(productData?.pricing?.price || '0'),
                  productData?.pricing?.currency
                )}
              </span>
            </div>
            {productData?.pricing?.oldPrice &&
              parseFloat(productData.pricing.oldPrice) >
                parseFloat(productData.pricing.price || '0') && (
                <div className="flex items-center justify-between text-sm text-green-600">
                  <span>You save:</span>
                  <span>
                    {formatCurrency(
                      parseFloat(productData.pricing.oldPrice) -
                        parseFloat(productData.pricing.price || '0'),
                      productData.pricing.currency
                    )}
                  </span>
                </div>
              )}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  // Booking Results Component
  const BookingResults = () => {
    if (!bookingResult) return null
    console.log('Booking Result ==>> ', bookingResult)
    console.log('Booking Result ==>> ', bookingResult.status)
    return (
      <Card>
        <CardHeader className="bg-green-50 border-b">
          <CardTitle className="flex items-center gap-2 text-2xl text-green-700">
            <Check className="h-6 w-6" />
            Booking Confirmed!
          </CardTitle>
          <CardDescription className="text-lg">
            Your transfer has been successfully booked
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {/* Confirmation Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Confirmation Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <Badge
                    variant="outline"
                    className="bg-green-100 text-green-800"
                  >
                    {bookingResult.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Confirmation Number:</span>
                  <span className="font-bold">
                    {bookingResult.confirmationNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Customer:</span>
                  <span>{bookingResult.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Supplier:</span>
                  <span>{bookingResult.transferDescription.supplierName}</span>
                </div>
              </div>
            </div>

            {/* Outbound Transfer */}
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Outbound Transfer</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">From:</span>
                  <span className="text-right">
                    {
                      bookingResult.transferDescription.outboundDetails
                        .transferDetails.origin
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">To:</span>
                  <span className="text-right">
                    {
                      bookingResult.transferDescription.outboundDetails
                        .transferDetails.destination
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>
                    {formatDate(
                      bookingResult.transferDescription.outboundDetails
                        .transferDetails.pickupDate
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Time:</span>
                  <span>
                    {formatTime(
                      bookingResult.transferDescription.outboundDetails
                        .transferDetails.pickupTime
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Vehicle:</span>
                  <span>
                    {
                      bookingResult.transferDescription.outboundDetails
                        .transferDetails.Vehicle
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Return Transfer if exists */}
          {bookingResult.transferDescription.returnDetails &&
          bookingResult.transferDescription.returnDetails.length > 0 ? (
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Return Transfer</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">From:</span>
                    <span className="text-right">
                      {
                        bookingResult.transferDescription.returnDetails
                          .transferDetails.origin
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">To:</span>
                    <span className="text-right">
                      {
                        bookingResult.transferDescription.returnDetails
                          .transferDetails.destination
                      }
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Date:</span>
                    <span>
                      {formatDate(
                        bookingResult.transferDescription.returnDetails
                          .transferDetails.pickupDate
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Time:</span>
                    <span>
                      {formatTime(
                        bookingResult.transferDescription.returnDetails
                          .transferDetails.pickupTime
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Vehicle:</span>
                    <span>
                      {
                        bookingResult.transferDescription.returnDetails
                          .transferDetails.Vehicle
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // error Ui
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">No Return Transfer</h3>
              <p className="text-red-500">No return transfer found</p>
            </div>
          )}

          {/* Contact Information */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Contact Number:</span>
                  <span>
                    {
                      bookingResult.transferDescription.outboundDetails
                        .companyDetails.contactNumber
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Opening Hours:</span>
                  <span>
                    {
                      bookingResult.transferDescription.outboundDetails
                        .companyDetails.openingHours
                    }
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Emergency Contact:</span>
                  <span className="text-red-600 font-medium">
                    {
                      bookingResult.transferDescription.outboundDetails
                        .companyDetails.emergencyContactNumber
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Image */}
          {bookingResult.transferDescription.outboundDetails.transferDetails
            .vehicleImage && (
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Vehicle</h3>
              <div className="flex justify-center">
                <img
                  src={
                    bookingResult.transferDescription.outboundDetails
                      .transferDetails.vehicleImage
                  }
                  alt="Vehicle"
                  className="max-w-md w-full h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">What's Next?</h3>
            <ul className="space-y-1 text-sm">
              <li>• You will receive a confirmation email with all details</li>
              <li>
                • Save your confirmation number:{' '}
                <strong>{bookingResult.confirmationNumber}</strong>
              </li>
              <li>• Contact the supplier if you have any questions</li>
              <li>
                • Keep the emergency contact number handy during your travel
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="container max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm font-medium text-gray-900">
            Step {currentStep} of {steps.length}
          </div>
          <Badge variant="outline" className="text-xs">
            {steps[currentStep - 1]?.title}
          </Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="flex justify-between mb-8">
        {steps.map((step) => {
          const Icon = step.icon
          const isCompleted = currentStep > step.id
          const isCurrent = currentStep === step.id
          return (
            <div
              key={step.id}
              className="flex flex-col items-center text-center flex-1"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-colors ${
                  isCompleted
                    ? 'bg-green-500 text-white'
                    : isCurrent
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                }`}
              >
                {isCompleted ? (
                  <Check className="h-6 w-6" />
                ) : (
                  <Icon className="h-6 w-6" />
                )}
              </div>
              <div className="text-xs font-medium text-gray-900 mb-1">
                {step.title}
              </div>
              <div className="text-xs text-gray-500">{step.description}</div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Step 1: Passenger Details */}
              {currentStep === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <User className="h-5 w-5" />
                      Passenger Details
                    </CardTitle>
                    <CardDescription>
                      Provide contact information for the lead passenger.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="pax_details.lead_title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Title</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select title" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {titleOptions.map((title) => (
                                  <SelectItem key={title} value={title}>
                                    {title}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="pax_details.lead_first_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="pax_details.lead_last_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="pax_details.phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+1234567890" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="pax_details.email_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="john.doe@example.com"
                                type="email"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="pax_details.address01"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address Line 1</FormLabel>
                          <FormControl>
                            <Input placeholder="123 Main Street" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="pax_details.address02"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Address Line 2 (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Apartment, suite, etc."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="pax_details.zip_code"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ZIP Code</FormLabel>
                            <FormControl>
                              <Input placeholder="12345" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Flight Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  {/* Arrival Flight Details */}
                  {(transferType === 'airport-hotel' ||
                    transferType === 'airport-airport' ||
                    transferType === 'hotel-hotel') && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                          <Plane className="h-5 w-5" />
                          Arrival Flight Details
                        </CardTitle>
                        <CardDescription>
                          Provide your arrival flight information for pickup
                          coordination.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <FormField
                            control={form.control}
                            name="arrival_airline.airport_code"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Airport Code (IATA)</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g., LOS"
                                    {...field}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value.toUpperCase()
                                      )
                                    }
                                  />
                                </FormControl>
                                <FormDescription>
                                  3-letter IATA code
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="arrival_airline.airline_code"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Airline Code</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g., EY, BA, AI"
                                    {...field}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value.toUpperCase()
                                      )
                                    }
                                  />
                                </FormControl>
                                <FormDescription>
                                  2-3 character code
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="arrival_airline.airline_number"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Flight Number</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g., 229, 101"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Departure Flight Details */}
                  {(transferType === 'hotel-airport' ||
                    transferType === 'airport-airport' ||
                    transferType === 'hotel-hotel') && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                          <Plane className="h-5 w-5 rotate-180" />
                          Departure Flight Details
                        </CardTitle>
                        <CardDescription>
                          Provide your departure flight information for drop-off
                          timing.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <FormField
                            control={form.control}
                            name="departure_airline.airport_code"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Airport Code (IATA)</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g., LOS"
                                    {...field}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value.toUpperCase()
                                      )
                                    }
                                  />
                                </FormControl>
                                <FormDescription>
                                  3-letter IATA code
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="departure_airline.airline_code"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Airline Code</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g., EY, BA, AI"
                                    {...field}
                                    onChange={(e) =>
                                      field.onChange(
                                        e.target.value.toUpperCase()
                                      )
                                    }
                                  />
                                </FormControl>
                                <FormDescription>
                                  2-3 character code
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="departure_airline.airline_number"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Flight Number</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="e.g., 229, 101"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Airport Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <MapPin className="h-5 w-5" />
                        Airport Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="text-sm text-blue-700">
                          <div className="font-medium">Primary Airport:</div>
                          <div>
                            {accomodationInfo?.originName || 'Selected Airport'}
                          </div>
                          <div className="text-xs mt-1">
                            Code: {accomodationInfo?.originCode || 'N/A'}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Step 3: Extras & Confirmation */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <PlusCircle className="h-5 w-5" />
                        Additional Services
                      </CardTitle>
                      <CardDescription>
                        Optional extras for your transfer.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {extras.map((extra, index) => (
                        <div key={index} className="flex gap-4 items-end">
                          <div className="flex-1">
                            <label className="text-sm font-medium">
                              Service Code
                            </label>
                            <Input
                              placeholder="e.g., CHILDSEAT, MEET_GREET"
                              value={extra.code}
                              onChange={(e) =>
                                updateExtra(index, 'code', e.target.value)
                              }
                            />
                          </div>
                          <div className="w-24">
                            <label className="text-sm font-medium">
                              Quantity
                            </label>
                            <Input
                              type="number"
                              min="1"
                              value={extra.quantity}
                              onChange={(e) =>
                                updateExtra(
                                  index,
                                  'quantity',
                                  parseInt(e.target.value) || 1
                                )
                              }
                            />
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeExtra(index)}
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        onClick={addExtra}
                        className="w-full"
                      >
                        <PlusCircle className="h-4 w-4 mr-2" />
                        Add Extra Service
                      </Button>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <MessageSquare className="h-5 w-5" />
                        Additional Notes
                      </CardTitle>
                      <CardDescription>
                        Any special requests or comments for your transfer.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <FormField
                        control={form.control}
                        name="remark"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Textarea
                                placeholder="Enter any special requests, dietary requirements, or other notes here..."
                                className="min-h-[100px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-xl">
                        <FileText className="h-5 w-5" />
                        Terms & Conditions
                      </CardTitle>
                      <CardDescription>
                        Please review and accept the terms to continue.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 border rounded-lg max-h-48 overflow-y-auto">
                          <h4 className="font-semibold mb-2">
                            Terms & Conditions
                          </h4>
                          <ul className="space-y-2 text-sm">
                            <li>
                              • Cancellations made 24 hours before pickup are
                              fully refundable
                            </li>
                            <li>• No-shows will be charged the full amount</li>
                            <li>
                              • Changes to booking are subject to availability
                            </li>
                            <li>
                              • The supplier may contact you for flight updates
                            </li>
                            <li>
                              • Please be ready 15 minutes before scheduled
                              pickup time
                            </li>
                            <li>
                              • Extra waiting time may incur additional charges
                            </li>
                          </ul>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="terms"
                            checked={termsAccepted}
                            onCheckedChange={(checked) =>
                              setTermsAccepted(checked as boolean)
                            }
                          />
                          <label
                            htmlFor="terms"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            I accept the terms and conditions
                          </label>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Step 4: Payment Details */}
              {currentStep === 4 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <CreditCard className="h-5 w-5" />
                      Payment Details
                    </CardTitle>
                    <CardDescription>
                      Secure payment information.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={form.control}
                      name="payment_details.card_type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Card Type</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select card type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {cardTypes.map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="payment_details.card_holder_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cardholder Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Name as on card" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="payment_details.card_no"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Card Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="1234567890123456"
                              maxLength={16}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="payment_details.expiry_date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Expiry Date</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="YYYY-MM (e.g., 2025-12)"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>Format: YYYY-MM</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="payment_details.card_cvv"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>CVV</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="123"
                                maxLength={4}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 5: Booking Results */}
              {currentStep === 5 && <BookingResults />}

              <div className="flex justify-between pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1 || currentStep === 5}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                {currentStep < steps.length - 1 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-2"
                  >
                    {currentStep === 3
                      ? 'Continue to Payment'
                      : currentStep === 4
                        ? 'Complete Booking'
                        : 'Next'}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : currentStep === 4 ? (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2"
                  >
                    {isSubmitting ? 'Processing...' : 'Complete Booking'}
                    <Check className="h-4 w-4" />
                  </Button>
                ) : null}
              </div>
            </form>
          </Form>
        </div>
        <div className="lg:col-span-1">
          <BookingSummary />
        </div>
      </div>
    </div>
  )
}
