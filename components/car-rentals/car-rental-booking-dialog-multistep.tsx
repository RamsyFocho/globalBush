'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useRouter } from 'next/navigation'
import { useCurrency } from '@/context/CurrencyContext'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Loader2, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react'
import { useCarRentalBookingMutation } from '@/lib/react-query/car-rentals.query'
import { submitCarRentalBooking } from '@/app/actions/admin-booking-actions'
import type { CarRentalBookingResponse } from '@/lib/types'
import { toast } from '@/hooks/use-toast'
import { Textarea } from '@/components/ui/textarea'

const bookingSchema = z.object({
  // Passenger Details
  title: z.string().min(1, 'Title is required'),
  first_name: z.string().min(2, 'First name must be at least 2 characters'),
  last_name: z.string().min(2, 'Last name must be at least 2 characters'),
  email_id: z.string().email('Invalid email address'),
  area_code: z.string().min(1, 'Area code is required'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  country: z.string().min(2, 'Country is required'),
  pincode: z.string().min(4, 'Pincode is required'),

  // Payment Details
  card_type: z.string().min(1, 'Card type is required'),
  card_code: z.string().min(2, 'Card code is required'),
  card_no: z.string().min(13, 'Card number must be at least 13 digits'),
  card_cvv: z.string().min(3, 'CVV must be 3-4 digits').max(4),
  expiry_date: z.string().regex(/^\d{4}$/, 'Expiry must be MMYY format'),
  card_holder_name: z.string().min(3, 'Card holder name is required'),

  // Airline Details (optional)
  airline_code: z.string().optional(),
  airline_number: z.string().optional(),

  // Additional
  no_of_passenger: z.string().min(1, 'Number of passengers is required'),
  remark: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  sessionId: string
  referenceId: string
  carDetails: {
    model: string
    brand: string
    price: number
  }
}

const STEPS = [
  { id: 1, title: 'Driver', description: 'Personal details' },
  { id: 2, title: 'Payment', description: 'Card details' },
  { id: 3, title: 'Flight', description: 'Optional' },
  { id: 4, title: 'Review', description: 'Confirm booking' },
]

export function CarRentalBookingDialog({
  open,
  onOpenChange,
  sessionId,
  referenceId,
  carDetails,
}: Props) {
  const [currentStep, setCurrentStep] = useState(1)
  const bookingMutation = useCarRentalBookingMutation()
  const router = useRouter()
  const { formatCurrency } = useCurrency()

  const mapCardCodeToBrand = (code: string) => {
    const upper = (code || '').toUpperCase()
    const mapping: Record<string, string> = {
      VI: 'Visa',
      MC: 'Mastercard',
      AX: 'American Express',
      DC: 'Diners Club',
      TP: 'Travelopro',
      JCB: 'JCB',
    }
    return mapping[upper] || upper || 'Card'
  }

  const calculateRentalDays = (
    pickup?: string | null,
    dropoff?: string | null
  ) => {
    if (!pickup || !dropoff) return 1

    const pickupDate = new Date(pickup)
    const dropoffDate = new Date(dropoff)

    if (
      Number.isNaN(pickupDate.getTime()) ||
      Number.isNaN(dropoffDate.getTime())
    ) {
      return 1
    }

    const diff = dropoffDate.getTime() - pickupDate.getTime()
    if (diff <= 0) return 1

    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    return Math.max(1, days)
  }

  const buildAdminPayload = (
    bookingResponse: CarRentalBookingResponse,
    formValues: BookingFormData
  ) => {
    const pickupDateTime = bookingResponse.rental?.pickup?.dateTime
    const dropoffDateTime = bookingResponse.rental?.dropoff?.dateTime
    const totalAmount = parseFloat(
      bookingResponse.rental?.fee?.rateTotalAmount ?? '0'
    )
    const currency = bookingResponse.rental?.fee?.currencyCode || 'USD'
    const carModel = bookingResponse.rental?.carDetails?.carModel
    const pickupLocation = bookingResponse.rental?.pickup?.locationName
    const dropoffLocation = bookingResponse.rental?.dropoff?.locationName

    const phone =
      formValues.phone && formValues.area_code
        ? `+${formValues.area_code} ${formValues.phone}`
        : formValues.phone

    return {
      confirmationNumber: bookingResponse.confirmationNumber,
      sessionId,
      referenceId,
      carName: carModel || `${carDetails.brand} ${carDetails.model}`,
      locations:
        pickupLocation && dropoffLocation
          ? `${pickupLocation} → ${dropoffLocation}`
          : pickupLocation || dropoffLocation || '',
      pickupDate: pickupDateTime || new Date().toISOString(),
      dropoffDate:
        dropoffDateTime || pickupDateTime || new Date().toISOString(),
      days: calculateRentalDays(pickupDateTime, dropoffDateTime),
      totalAmount: Number.isNaN(totalAmount) ? carDetails.price : totalAmount,
      currency,
      paymentStatus: 'PAID' as const,
      status:
        (bookingResponse.status?.toUpperCase?.() as
          | 'PENDING'
          | 'CONFIRMED'
          | 'CANCELLED'
          | 'COMPLETED'
          | 'FAILED') || 'CONFIRMED',
      user: {
        firstName: formValues.first_name,
        lastName: formValues.last_name,
        email: formValues.email_id,
        phone: phone || undefined,
      },
      payment: {
        amount: Number.isNaN(totalAmount) ? carDetails.price : totalAmount,
        currency,
        paymentMethod: mapCardCodeToBrand(formValues.card_code),
        paymentProvider: 'Travelopro',
        referenceId: bookingResponse.confirmationNumber,
        status: 'PAID' as const,
        processedAt: bookingResponse.booking_date || new Date().toISOString(),
        description: `Car rental booking for ${carModel || carDetails.model}`,
      },
    }
  }

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      title: 'Mr',
      card_type: '1',
      card_code: 'VI',
      no_of_passenger: '1',
    },
  })

  const validateStep = async (step: number): Promise<boolean> => {
    let fieldsToValidate: (keyof BookingFormData)[] = []

    switch (step) {
      case 1:
        fieldsToValidate = [
          'title',
          'first_name',
          'last_name',
          'email_id',
          'area_code',
          'phone',
          'address',
          'city',
          'state',
          'country',
          'pincode',
          'no_of_passenger',
        ]
        break
      case 2:
        fieldsToValidate = [
          'card_type',
          'card_code',
          'card_no',
          'card_cvv',
          'expiry_date',
          'card_holder_name',
        ]
        break
      case 3:
        // Flight info is optional, always valid
        return true
      default:
        return true
    }

    const result = await form.trigger(fieldsToValidate)
    return result
  }

  const handleNext = async () => {
    const isValid = await validateStep(currentStep)
    if (isValid && currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    // Prevent Enter key from submitting the form unless we're on the final step
    if (e.key === 'Enter' && currentStep < STEPS.length) {
      e.preventDefault()
      // Optionally trigger next step instead
      handleNext()
    }
  }

  const onSubmit = async (data: BookingFormData) => {
    try {
      const bookingParams = {
        session_id: sessionId,
        reference_id: referenceId,
        client_reference: `RENTAL-${Date.now()}`,
        remark: data.remark || '',
        no_of_passenger: data.no_of_passenger,
        pax_details: {
          title: data.title,
          first_name: data.first_name,
          last_name: data.last_name,
          email_id: data.email_id,
          area_code: data.area_code,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          country: data.country,
          pincode: data.pincode,
        },
        payment_details: {
          card_type: data.card_type,
          card_code: data.card_code,
          card_no: data.card_no.replace(/\s/g, ''),
          card_cvv: data.card_cvv,
          expiry_date: data.expiry_date,
          card_holder_name: data.card_holder_name,
        },
        airline_details: {
          airline_code: data.airline_code || '',
          airline_number: data.airline_number || '',
        },
      }

      const response = await bookingMutation.mutateAsync(bookingParams)

      if (response.status === 'CONFIRMED' && response.confirmationNumber) {
        let adminSyncNote: string | null = null

        try {
          const adminPayload = buildAdminPayload(response, data)
          const adminResult = await submitCarRentalBooking(adminPayload)

          if (!adminResult.success) {
            adminSyncNote =
              adminResult.error ||
              'Booking saved locally, but the admin dashboard could not be updated.'
            console.error(
              'Failed to sync car rental booking with admin backend:',
              adminResult
            )
          }
        } catch (adminError) {
          adminSyncNote =
            adminError instanceof Error
              ? adminError.message
              : 'Booking saved locally, but the admin dashboard could not be updated.'
          console.error(
            'Error submitting car rental booking to admin:',
            adminError
          )
        }

        const successDescription = adminSyncNote
          ? `Confirmation #${response.confirmationNumber}. A confirmation email has been sent to ${data.email_id}. ${adminSyncNote}`
          : `Confirmation #${response.confirmationNumber}. A confirmation email has been sent to ${data.email_id}.`

        toast({
          title: 'Booking Confirmed!',
          description: successDescription,
        })

        onOpenChange(false)
        form.reset()
        setCurrentStep(1)

        // Navigate immediately with params
        const params = new URLSearchParams({
          confirmationNumber: response.confirmationNumber,
          // customerName: `${data.title} ${data.first_name} ${data.last_name}`,
          customerEmail: data.email_id,
        })
        router.push(`/car-rentals/confirmation?${params.toString()}`)
      } else {
        throw new Error(response.status || 'Booking failed')
      }
    } catch (error) {
      console.error('Booking error:', error)
      toast({
        title: 'Booking Failed',
        description:
          error instanceof Error
            ? error.message
            : 'An error occurred during booking',
        variant: 'destructive',
      })
    }
  }

  const renderStepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {STEPS.map((step, index) => (
          <div key={step.id} className="flex-1 flex items-center">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  currentStep > step.id
                    ? 'bg-green-500 text-white'
                    : currentStep === step.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-500'
                }`}
              >
                {currentStep > step.id ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  step.id
                )}
              </div>
              <div className="mt-2 text-center">
                <p
                  className={`text-sm font-medium ${currentStep >= step.id ? 'text-gray-900' : 'text-gray-500'}`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-gray-500 hidden sm:block">
                  {step.description}
                </p>
              </div>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={`h-1 flex-1 mx-2 transition-all ${
                  currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )

  const renderStep1 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Driver Information</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select title" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Mr">Mr</SelectItem>
                  <SelectItem value="Mrs">Mrs</SelectItem>
                  <SelectItem value="Ms">Ms</SelectItem>
                  <SelectItem value="Dr">Dr</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="no_of_passenger"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of Passengers *</FormLabel>
              <FormControl>
                <Input type="number" min="1" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="first_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>First Name *</FormLabel>
              <FormControl>
                <Input placeholder="John" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="last_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Last Name *</FormLabel>
              <FormControl>
                <Input placeholder="Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="email_id"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email *</FormLabel>
            <FormControl>
              <Input
                type="email"
                placeholder="john.doe@example.com"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormField
          control={form.control}
          name="area_code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Area Code *</FormLabel>
              <FormControl>
                <Input placeholder="237" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Phone *</FormLabel>
              <FormControl>
                <Input placeholder="1234567890" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="address"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Address *</FormLabel>
            <FormControl>
              <Input placeholder="123 Main St" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City *</FormLabel>
              <FormControl>
                <Input placeholder="New York" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="state"
          render={({ field }) => (
            <FormItem>
              <FormLabel>State *</FormLabel>
              <FormControl>
                <Input placeholder="NY" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country *</FormLabel>
              <FormControl>
                <Input placeholder="USA" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="pincode"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Pincode *</FormLabel>
            <FormControl>
              <Input placeholder="10001" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Payment Details</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="card_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Card Type *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select card type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="1">Credit Card</SelectItem>
                  <SelectItem value="2">Debit Card</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="card_code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Card Brand *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select card brand" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="VI">Visa</SelectItem>
                  <SelectItem value="MC">Mastercard</SelectItem>
                  <SelectItem value="AX">American Express</SelectItem>
                  <SelectItem value="DS">Discover</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="card_holder_name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Card Holder Name *</FormLabel>
            <FormControl>
              <Input placeholder="John Doe" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="card_no"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Card Number *</FormLabel>
            <FormControl>
              <Input
                placeholder="1234 5678 9012 3456"
                {...field}
                onChange={(e) => {
                  // Format card number with spaces
                  const value = e.target.value.replace(/\s/g, '')
                  const formattedValue =
                    value.match(/.{1,4}/g)?.join(' ') || value
                  field.onChange(formattedValue)
                }}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="expiry_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expiry Date (MMYY) *</FormLabel>
              <FormControl>
                <Input placeholder="1225" maxLength={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="card_cvv"
          render={({ field }) => (
            <FormItem>
              <FormLabel>CVV *</FormLabel>
              <FormControl>
                <Input
                  type="password"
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
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">
        Flight Information (Optional)
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Provide your flight details if you need to meet specific pickup times
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="airline_code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Airline Code</FormLabel>
              <FormControl>
                <Input placeholder="AA" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="airline_number"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Flight Number</FormLabel>
              <FormControl>
                <Input placeholder="AA123" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="remark"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Additional Notes</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Any special requests or notes..."
                className="resize-none"
                rows={4}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )

  const renderStep4 = () => {
    const formValues = form.getValues()

    return (
      <div className="space-y-6">
        <h3 className="text-lg font-semibold mb-4">Review & Confirm</h3>

        {/* Car Details */}
        <div className="border border-gray-400 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Vehicle Details</h4>
          <p className="text-gray-700">
            {carDetails.brand} {carDetails.model}
          </p>
          <p className="text-lg font-bold text-primary mt-2">
            {formatCurrency(carDetails.price, 'USD')} per day
          </p>
        </div>

        {/* Driver Info */}
        <div className="border-t pt-4">
          <h4 className="font-semibold mb-2">Driver Information</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p className="text-gray-600">Name:</p>
            <p className="font-medium">
              {formValues.title} {formValues.first_name} {formValues.last_name}
            </p>

            <p className="text-gray-600">Email:</p>
            <p className="font-medium">{formValues.email_id}</p>

            <p className="text-gray-600">Phone:</p>
            <p className="font-medium">
              {formValues.area_code} {formValues.phone}
            </p>

            <p className="text-gray-600">Address:</p>
            <p className="font-medium">
              {formValues.address}, {formValues.city}, {formValues.state}{' '}
              {formValues.pincode}
            </p>
          </div>
        </div>

        {/* Payment Info */}
        <div className="border-t pt-4">
          <h4 className="font-semibold mb-2">Payment Details</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p className="text-gray-600">Card Type:</p>
            <p className="font-medium">
              {formValues.card_type === '1' ? 'Credit Card' : 'Debit Card'}
            </p>

            <p className="text-gray-600">Card Number:</p>
            <p className="font-medium">
              **** **** **** {formValues.card_no?.slice(-4)}
            </p>

            <p className="text-gray-600">Card Holder:</p>
            <p className="font-medium">{formValues.card_holder_name}</p>
          </div>
        </div>

        {/* Flight Info */}
        {(formValues.airline_code || formValues.airline_number) && (
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-2">Flight Information</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {formValues.airline_code && (
                <>
                  <p className="text-gray-600">Airline:</p>
                  <p className="font-medium">{formValues.airline_code}</p>
                </>
              )}
              {formValues.airline_number && (
                <>
                  <p className="text-gray-600">Flight Number:</p>
                  <p className="font-medium">{formValues.airline_number}</p>
                </>
              )}
            </div>
          </div>
        )}

        <div className="border border-gray-200 p-4 rounded-lg">
          <p className="text-sm text-gray-700">
            By confirming this booking, you agree to the terms and conditions of
            the rental agreement.
          </p>
        </div>
      </div>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Complete Your Booking</DialogTitle>
          <DialogDescription>
            {carDetails.brand} {carDetails.model} -{' '}
            {formatCurrency(carDetails.price, 'USD')}/day
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            onKeyDown={handleKeyDown}
            className="space-y-6"
          >
            {renderStepIndicator()}

            <div className="min-h-[400px]">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderStep4()}
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1 || bookingMutation.isPending}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep < STEPS.length ? (
                <Button type="button" onClick={handleNext}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={bookingMutation.isPending}
                  className="flex items-center text-white"
                >
                  {bookingMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </Button>
              )}
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
