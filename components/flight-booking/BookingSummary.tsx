// components/BookingSummary.tsx
import React, { useState, useMemo } from 'react'
import { format } from 'date-fns'
import { toast } from 'react-toastify'
import {
  User,
  Phone,
  Mail,
  CreditCard,
  Calendar,
  Globe,
  FileText,
  CheckCircle2,
  Baby,
  ShieldCheck,
  ArrowLeft,
  ChevronRight,
  Info,
} from 'lucide-react'
import MomoPaymentModal from '@/components/momo-payment-modal'
import { useBookingStore } from '@/stores/flight-booking-store'

// --- Helper Components ---
const SectionHeader = ({ icon: Icon, title }: { icon: any; title: string }) => (
  <div className="flex items-center gap-3 mb-4 pb-2 border-b border-gray-200">
    <div className="p-2 bg-primary/10 rounded-lg text-primary">
      <Icon size={20} />
    </div>
    <h2 className="text-lg font-bold text-gray-900">{title}</h2>
  </div>
)

const InfoRow = ({ label, value, icon: Icon, className = '' }: any) => (
  <div className={`flex items-center justify-between py-2 ${className}`}>
    <div className="flex items-center gap-2 text-gray-600">
      {Icon && <Icon size={14} />}
      <span className="text-sm">{label}</span>
    </div>
    <span className="text-sm font-medium text-gray-900 text-right">
      {value || '—'}
    </span>
  </div>
)

interface BookingSummaryProps {
  bookingData: any
  fareItinerary: any
  sessionId: string
  className: string
  onBackToForm: () => void
}

const BookingSummary: React.FC<BookingSummaryProps> = ({
  bookingData,
  fareItinerary,
  className,
  sessionId,
  onBackToForm,
}) => {
  const {
    passengerData,
    contactInfo,
    flightBookingInfo,
    isLoading,
    setIsLoading,
    passengerCounts,
  } = useBookingStore()
  console.log("Passenger data", passengerData)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Formatting Helpers
  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not provided'
    try {
      return format(new Date(dateString), 'dd MMM yyyy')
    } catch {
      return 'Invalid date'
    }
  }

  // Price Calculation
  const pricingBreakdown = useMemo(() => {
    const basePrice = 856.0 // TODO: Replace with real price from store/API
    const taxesAndFees = 85.0

    const adultsTotal = basePrice * passengerCounts.adults
    const childrenTotal = basePrice * 0.75 * passengerCounts.children
    const infantsTotal = basePrice * 0.1 * passengerCounts.infants
    const total = adultsTotal + childrenTotal + infantsTotal + taxesAndFees

    return {
      basePrice,
      taxesAndFees,
      adultsTotal,
      childrenTotal,
      infantsTotal,
      total,
    }
  }, [passengerCounts])

  // Extract fare information
  const itinTotalFare =
    fareItinerary?.AirItineraryFareInfo?.ItinTotalFares?.TotalFare
  const totalFareAmount =
    typeof itinTotalFare === 'object'
      ? Number(itinTotalFare?.Amount ?? NaN)
      : Number(itinTotalFare ?? NaN)
  const totalFare = Number.isFinite(totalFareAmount)
    ? totalFareAmount
    : pricingBreakdown.total
  const currencyCode =
    typeof itinTotalFare === 'object' && itinTotalFare?.CurrencyCode
      ? itinTotalFare.CurrencyCode
      : 'USD'
  const fareSourceCode =
    fareItinerary?.AirItineraryFareInfo?.FareSourceCode || ''

  const handlePaymentSubmit = async (paymentData: any) => {
    try {
      setIsModalOpen(false)
      toast.info('Processing payment...', { autoClose: false })

      const paymentUrl =
        paymentData.paymentProvider === 'mtn'
          ? '/api/momo/mtn/payment'
          : '/api/momo/orange/payment'

      const res = await fetch(paymentUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...paymentData, tripId: fareSourceCode }),
      })

      const result = await res.json()
      if (!result.success) throw new Error(result.error || 'Payment failed')

      await finalizeBooking()
    } catch (err) {
      toast.dismiss()
      toast.error(err instanceof Error ? err.message : 'Payment failed')
    }
  }

  const finalizeBooking = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/travelopro/book-flight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      })

      const result = await response.json()
      if (!response.ok || !result.success)
        throw new Error(result?.error || 'Booking failed')

      toast.dismiss()
      toast.success('Flight booked successfully!')
      // Redirect to confirmation page
      window.location.href = `/flights/confirmation/${result.data?.uniqueId}`
    } catch (err) {
      toast.dismiss()
      toast.error(err instanceof Error ? err.message : 'Booking failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={"bg-white rounded-lg shadow-sm border border-gray-200 " + className}>
      <div className="p-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToForm}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Form</span>
            </button>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Review & Pay</h2>
          <div className="w-20"></div> {/* Spacer for balance */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Info */}
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
              <SectionHeader icon={Mail} title="Contact Information" />
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email Address
                  </span>
                  <div className="flex items-center gap-2 font-medium">
                    <Mail size={16} className="text-primary/70" />
                    {contactInfo.customerEmail || 'Not provided'}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone Number
                  </span>
                  <div className="flex items-center gap-2 font-medium">
                    <Phone size={16} className="text-primary/70" />
                    {contactInfo.countryCode} {contactInfo.customerPhone}
                  </div>
                </div>
              </div>
            </div>

            {/* Passenger Details */}
            <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <SectionHeader icon={User} title="Passenger Details" />
              </div>

              <div className="divide-y divide-gray-200">
                {passengerData.adults.map((p: any, i: number) => (
                  <PassengerSummaryRow
                    key={`adt-${i}`}
                    passenger={p}
                    type="Adult"
                    index={i + 1}
                    formatDate={formatDate}
                  />
                ))}
                {passengerData.children.map((p: any, i: number) => (
                  <PassengerSummaryRow
                    key={`chd-${i}`}
                    passenger={p}
                    type="Child"
                    index={i + 1}
                    formatDate={formatDate}
                  />
                ))}
                {passengerData.infants.map((p: any, i: number) => (
                  <PassengerSummaryRow
                    key={`inf-${i}`}
                    passenger={p}
                    type="Infant"
                    index={i + 1}
                    formatDate={formatDate}
                  />
                ))}
              </div>
            </div>

            {/* Technical Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Info className="text-blue-600 mt-0.5" size={16} />
                <div>
                  <h3 className="text-sm font-medium mb-1 text-blue-900">
                    Booking References
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-xs text-blue-700 font-mono">
                    <p>
                      Session:{' '}
                      <span className="text-blue-900">
                        {flightBookingInfo.sessionId}
                      </span>
                    </p>
                    <p>
                      Fare Code:{' '}
                      <span className="text-blue-900 truncate max-w-[200px] inline-block align-bottom">
                        {flightBookingInfo.fareSourceCode}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Price Card */}
              <div className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                <div className="bg-primary/5 p-4 border-b border-gray-200">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <CreditCard size={18} className="text-primary" />
                    Price Summary
                  </h3>
                </div>

                <div className="p-6 space-y-3">                 

                  <div className="pt-4 mt-2 border-t border-b border-dashed border-gray-300 flex justify-between items-center md:items-end">
                    <span className="hidden md:block text-gray-600 font-medium">Total Due</span>
                    <span className="text-2xl font-bold text-primary">
                      {currencyCode} {totalFare.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 px-6 py-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    disabled={isLoading}
                    className="w-full bg-primary text-white hover:bg-yellow-600 h-12 rounded-lg font-semibold shadow-md transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="h-5 w-5 border-2 border-white/30 border-b-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Pay Securely <ShieldCheck size={18} />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-gray-500 mt-3">
                    By proceeding, you agree to our Terms & Conditions. Your
                    data is encrypted.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <MomoPaymentModal
        price={String(totalFare.toFixed(2))}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handlePaymentSubmit}
        customerName={passengerData.adults[0].firstName ||'Guest'}
        customerEmail={contactInfo.customerEmail}
      />
    </div>
  )
}

// Passenger Row Sub-component
const PassengerSummaryRow = ({ passenger, type, index, formatDate }: any) => {
  console.log('passenger: ', passenger)
  const Icon = type === 'Infant' ? Baby : User

  return (
    <div className={" p-6 hover:bg-white transition-colors"}>
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="hidden sm:flex h-10 w-10 rounded-full bg-gray-100 items-center justify-center text-gray-600 shrink-0 mt-1">
          <Icon size={20} />
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
                {type} {index}
              </span>
              <span className="text-xs text-gray-500 capitalize">
                {passenger.gender}
              </span>
            </div>
            <p className="font-semibold text-base truncate">
              {passenger.title} {passenger.firstName} {passenger.lastName}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
              <FileText size={12} /> Passport Details
            </div>
            <p className="font-mono text-sm text-gray-900">
              {passenger.passportNo || 'Missing'}
            </p>
            <p className="text-xs text-gray-500">
              Expires: {formatDate(passenger.passportExpiryDate)}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
              <Globe size={12} /> Nationality & DOB
            </div>
            <p className="text-sm font-medium">
              {passenger.nationality || '—'}
            </p>
            <p className="text-xs text-gray-500">
              {formatDate(passenger.dateOfBirth)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingSummary
