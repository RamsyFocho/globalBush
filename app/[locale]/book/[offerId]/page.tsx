'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

// Hotel Search Bar Component (keeping it the same)
const HotelSearchBar = ({
  selectedHotel,
  onHotelChange,
}: {
  selectedHotel: string
  onHotelChange: (hotel: string) => void
}) => (
  <div className="p-4 bg-gray-100 rounded-md mt-4">
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Select Hotel
    </label>
    <select
      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
      value={selectedHotel}
      onChange={(e) => onHotelChange(e.target.value)}
    >
      <option value="">Select a hotel</option>
      <option value="Hotel Taj Palace">Hotel Taj Palace</option>
      <option value="Hilton Garden Inn">Hilton Garden Inn</option>
      <option value="Marriott Downtown">Marriott Downtown</option>
      <option value="Holiday Inn Express">Holiday Inn Express</option>
      <option value="Hyatt Regency">Hyatt Regency</option>
      <option value="Radisson Blu">Radisson Blu</option>
    </select>
  </div>
)

interface TravellerFormData {
  firstName: string
  lastName: string
  dateOfBirth: string
  nationality: string
  gender: string
  countryCode: string
  phone: string
  email: string
  passportNumber: string
}

interface PaymentFormData {
  method: string
  accountOrPhone: string
}

const Booking = ({ params }: { params: { offerId: string } }) => {
  const { offerId } = params
  const decodedOfferId = decodeURIComponent(offerId)

  const [currentStep, setCurrentStep] = useState(1)
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([])
  const [selectedHotel, setSelectedHotel] = useState('')
  const [paymentData, setPaymentData] = useState<PaymentFormData>({
    method: '',
    accountOrPhone: '',
  })
  const [isBooking, setIsBooking] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<TravellerFormData>()

  const flightDetails = {
    flightNumber: 'AF1234',
    departure: 'Paris (CDG)',
    arrival: 'New York (JFK)',
    departureTime: '10:30 AM',
    arrivalTime: '1:30 PM',
    class: 'Business',
    fare: 'Flex',
    basePrice: 1200,
    taxes: 150,
  }

  const addOns = [
    { id: 'hotel', name: 'Hotel Reservation', price: 200 },
    { id: 'whatsapp', name: 'WhatsApp Ticket Delivery', price: 5 },
    { id: 'reminder', name: 'Flight Reminder Service', price: 3 },
    { id: 'meal', name: 'Special Meal', price: 25 },
    { id: 'insurance', name: 'Insurance charge', price: 15 },
  ]

  const calculateTotal = () => {
    const addOnsTotal = selectedAddOns.reduce((total, id) => {
      const addon = addOns.find((a) => a.id === id)
      return total + (addon?.price || 0)
    }, 0)
    return flightDetails.basePrice + flightDetails.taxes + addOnsTotal
  }

  const [formData, setFormData] = useState<TravellerFormData | null>(null)

  const handleTravellerSubmit = async (data: TravellerFormData) => {
    const isValid = await trigger()
    if (isValid) {
      setFormData(data)
      console.log('Traveller data:', data)
      setCurrentStep(2)
    } else {
      toast.error('Please fill in all required fields correctly.')
      console.error('Form validation failed:', errors)
    }
  }

  // Enhanced booking submission function with better toast handling
  const handleCompleteBooking = async () => {
    console.log('Complete Booking button clicked!')

    // Test toast to ensure it's working
    toast.info('Processing your booking...')

    if (!formData) {
      console.log('No form data available')
      toast.error('Traveller information is missing')
      return
    }

    if (!paymentData.method) {
      console.log('No payment method selected')
      toast.error('Please select a payment method')
      return
    }

    console.log('Starting booking process...')
    setIsBooking(true)

    try {
      const bookingPayload = {
        traveller: formData,
        selectedAddOns,
        selectedHotel,
        flightId: 1,
        totalAmount: calculateTotal(),
        payment: paymentData,
      }

      console.log('Sending booking data:', bookingPayload)

      const response = await fetch('/api/flights/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingPayload),
      })

      console.log('API Response status:', response.status)
      console.log('API Response headers:', response.headers)

      const result = await response.json()
      console.log('API Response data:', result)

      if (response.ok && result.success) {
        console.log('Booking successful, showing success toast')

        // Show success toast with booking reference
        const successMessage = `🎉 Booking confirmed! Reference: ${result.data.bookingReference}`
        toast.success('Booking confirmed! Please check your email for details.')

        console.log('Success toast called with message:', successMessage)

        // Send confirmation email after a short delay
        setTimeout(async () => {
          await sendEmail(result.data.bookingReference)
        }, 1000)

        console.log('Booking saved successfully:', result.data)
      } else {
        console.log('Booking failed, showing error toast')
        const errorMessage = `❌ Booking failed: ${
          result.error || 'Unknown error'
        }`
        toast.error(
          'Please try again or contact support if the problem persists.'
        )
        console.error('Booking error:', result)
      }
    } catch (error) {
      console.error('Booking submission error:', error)
      const networkErrorMessage =
        '🔌 Network error: Unable to process your booking'
      toast.error('Please check your connection and try again.')
      console.log('Network error toast called')
    } finally {
      setIsBooking(false)
      console.log('Booking process completed, isBooking set to false')
    }
  }

  // Enhanced email function with better toast handling
  const sendEmail = async (bookingReference?: string) => {
    if (!formData?.email) {
      console.warn('Email address is required for confirmation')
      toast.warning(
        '⚠️ Email address missing Cannot send confirmation email without email address.'
      )
      return
    }

    try {
      console.log('Sending confirmation email...')
      // toast.loading("📧 Sending confirmation email...");

      const templateData = {
        customerEmail: formData.email,
        passengerName: `${formData.firstName} ${formData.lastName}`,
        bookingReference: bookingReference || `GB${Date.now()}`,
        flightNumber: flightDetails.flightNumber,
        departure: flightDetails.departure,
        arrival: flightDetails.arrival,
        departureDate: new Date().toLocaleDateString(),
        departureTime: flightDetails.departureTime,
        arrivalTime: flightDetails.arrivalTime,
        flightClass: flightDetails.class,
        phone: `${formData.countryCode} ${formData.phone}`,
        passportNumber: formData.passportNumber,
        totalAmount: calculateTotal(),
        bookingDate: new Date().toLocaleDateString(),
      }

      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateId: 'PAYMENT_PENDING',
          templateData: templateData,
        }),
      })

      const result = await response.json()

      if (response.ok) {
        console.log('Confirmation email sent successfully:', result.historyId)
        toast.success(
          `✅ Confirmation email sent!", Email sent to ${formData.email}`
        )
      } else {
        console.warn('Email sending failed:', result.error)
        toast.error(
          '❌ Email sending failed ,Booking confirmed but email notification failed'
        )
      }
    } catch (error) {
      console.error('Email sending error:', error)
      toast.error('❌ Email sending failed', {})
    }
  }

  // Test toast function for debugging
  const testToast = () => {
    console.log('Testing toast...')
    toast.success('🧪 Test toast is working!')
    toast.error('🧪 Test error toast!')
    toast.warning('🧪 Test warning toast!')
    toast.info('🧪 Test info toast!')
  }

  const renderProgressBar = () => (
    <div className="mb-8">
      <div className="flex justify-between items-center max-w-3xl mx-auto">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer ${
                currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200'
              }`}
              onClick={() => setCurrentStep(step)}
            >
              {step}
            </div>
            {step < 3 && (
              <div
                className={`h-1 w-32 ${
                  currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between max-w-3xl mx-auto mt-2">
        <span className="text-sm">Traveller Info</span>
        <span className="text-sm">Trip Customization</span>
        <span className="text-sm">Payment</span>
      </div>
    </div>
  )

  const renderStep1 = () => (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="lg:w-2/3">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-xl font-semibold mb-4">Flight Details</h3>
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-lg font-medium">{flightDetails.departure}</p>
              <p className="text-gray-600">{flightDetails.departureTime}</p>
            </div>
            <div className="text-gray-400">→</div>
            <div>
              <p className="text-lg font-medium">{flightDetails.arrival}</p>
              <p className="text-gray-600">{flightDetails.arrivalTime}</p>
            </div>
          </div>
          <div className="flex gap-4 text-sm text-gray-600">
            <span>Flight {flightDetails.flightNumber}</span>
            <span>•</span>
            <span>{flightDetails.class}</span>
            <span>•</span>
            <span>{flightDetails.fare}</span>
          </div>
        </div>

        <form className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-6">Traveller Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register('firstName', {
                  required: 'First name is required',
                })}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                type="text"
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register('lastName', { required: 'Last name is required' })}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                type="text"
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date of Birth
              </label>
              <input
                {...register('dateOfBirth', {
                  required: 'Date of birth is required',
                })}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                type="date"
              />
              {errors.dateOfBirth && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.dateOfBirth.message}
                </p>
              )}
            </div>

            {/* Nationality */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nationality
              </label>
              <select
                {...register('nationality')}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select nationality</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="FR">France</option>
                <option value="DE">Germany</option>
                <option value="CM">Cameroon</option>
                <option value="NG">Nigeria</option>
                <option value="GH">Ghana</option>
              </select>
              {errors.nationality && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.nationality.message}
                </p>
              )}
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Male"
                    {...register('gender', { required: 'Gender is required' })}
                    className="mr-2"
                  />
                  Male
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Female"
                    {...register('gender')}
                    className="mr-2"
                  />
                  Female
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Other"
                    {...register('gender')}
                    className="mr-2"
                  />
                  Other
                </label>
              </div>
              {errors.gender && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.gender.message}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <div className="flex gap-2">
                <select
                  {...register('countryCode', {
                    required: 'Country code is required',
                  })}
                  className="px-2 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                >
                  <option value="+1">+1 (US)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+33">+33 (FR)</option>
                  <option value="+91">+91 (IN)</option>
                  <option value="+237">+237 (CM)</option>
                  <option value="+234">+234 (NG)</option>
                  <option value="+233">+233 (GH)</option>
                </select>
                <input
                  {...register('phone')}
                  className="flex-1 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                  type="tel"
                />
              </div>
              {(errors.countryCode || errors.phone) && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.countryCode?.message || errors.phone?.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address',
                  },
                })}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                type="email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Passport Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Passport Number <span className="text-red-500">*</span>
              </label>
              <input
                {...register('passportNumber', {
                  required: 'Passport number is required',
                })}
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                type="text"
              />
              {errors.passportNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.passportNumber.message}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>

      <div className="lg:w-1/3">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-6">
          <h3 className="text-xl font-semibold mb-4">Price Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Base Fare</span>
              <span>${flightDetails.basePrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes & Fees</span>
              <span>${flightDetails.taxes}</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              handleSubmit(handleTravellerSubmit)()
            }}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Continue to Customization
          </button>
        </div>
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Add-on Services</h3>
          <div className="space-y-4">
            {addOns.map((addon) => (
              <div
                key={addon.id}
                className="flex flex-col gap-3 p-4 border rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{addon.name}</h4>
                    <p className="text-sm text-gray-600">${addon.price}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={selectedAddOns.includes(addon.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedAddOns([...selectedAddOns, addon.id])
                        } else {
                          setSelectedAddOns(
                            selectedAddOns.filter((id) => id !== addon.id)
                          )
                        }
                      }}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                {addon.id === 'hotel' && selectedAddOns.includes('hotel') && (
                  <HotelSearchBar
                    selectedHotel={selectedHotel}
                    onHotelChange={setSelectedHotel}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-6">
          <h3 className="text-xl font-semibold mb-4">Trip Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Base Fare</span>
              <span>${flightDetails.basePrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes & Fees</span>
              <span>${flightDetails.taxes}</span>
            </div>
            {selectedAddOns.map((id) => {
              const addon = addOns.find((a) => a.id === id)
              return (
                addon && (
                  <div key={id} className="flex justify-between text-sm">
                    <span>{addon.name}</span>
                    <span>${addon.price}</span>
                  </div>
                )
              )
            })}
            <div className="border-t pt-3">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setCurrentStep(3)}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Continue to Payment
          </button>
          <button
            onClick={() => setCurrentStep(1)}
            className="w-full mt-6 bg-gray-600 text-white py-3 rounded-md hover:bg-gray-700 transition-colors cursor-pointer"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-6">Payment Method</h3>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  value="Mobile Money"
                  checked={paymentData.method === 'Mobile Money'}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, method: e.target.value })
                  }
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <span className="font-medium">Mobile Money</span>
              </label>
              {paymentData.method === 'Mobile Money' && (
                <div className="mt-4 pl-8">
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={paymentData.accountOrPhone}
                    onChange={(e) =>
                      setPaymentData({
                        ...paymentData,
                        accountOrPhone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>

            <div className="border rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  value="Orange Money"
                  checked={paymentData.method === 'Orange Money'}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, method: e.target.value })
                  }
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <span className="font-medium">Orange Money</span>
              </label>
              {paymentData.method === 'Orange Money' && (
                <div className="mt-4 pl-8">
                  <input
                    type="text"
                    placeholder="Enter Orange Money account"
                    value={paymentData.accountOrPhone}
                    onChange={(e) =>
                      setPaymentData({
                        ...paymentData,
                        accountOrPhone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>

            {/* <div className="border rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={paymentData.method === "UPI"}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, method: e.target.value })
                  }
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <span className="font-medium">UPI</span>
              </label>
              {paymentData.method === "UPI" && (
                <div className="mt-4 pl-8">
                  <input
                    type="text"
                    placeholder="Enter UPI ID"
                    value={paymentData.accountOrPhone}
                    onChange={(e) =>
                      setPaymentData({
                        ...paymentData,
                        accountOrPhone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div> */}

            <div className="border rounded-lg p-4">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  value="Credit Card"
                  checked={paymentData.method === 'Credit Card'}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, method: e.target.value })
                  }
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <span className="font-medium">Credit/Debit Card</span>
              </label>
              {paymentData.method === 'Credit Card' && (
                <div className="mt-4 pl-8 space-y-4">
                  <input
                    type="text"
                    placeholder="Card number"
                    value={paymentData.accountOrPhone}
                    onChange={(e) =>
                      setPaymentData({
                        ...paymentData,
                        accountOrPhone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-6">
          <h3 className="text-xl font-semibold mb-4">Final Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Base Fare</span>
              <span>${flightDetails.basePrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes & Fees</span>
              <span>${flightDetails.taxes}</span>
            </div>
            {selectedAddOns.map((id) => {
              const addon = addOns.find((a) => a.id === id)
              return (
                addon && (
                  <div key={id} className="flex justify-between text-sm">
                    <span>{addon.name}</span>
                    <span>${addon.price}</span>
                  </div>
                )
              )
            })}
            <div className="border-t pt-3">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleCompleteBooking}
            disabled={isBooking || !paymentData.method}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isBooking ? 'Processing...' : 'Complete Booking'}
          </button>
          <button
            onClick={() => setCurrentStep(2)}
            className="w-full mt-6 bg-gray-600 text-white py-3 rounded-md hover:bg-gray-700 transition-colors cursor-pointer"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {renderProgressBar()}
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
      </div>
    </div>
  )
}

export default Booking
