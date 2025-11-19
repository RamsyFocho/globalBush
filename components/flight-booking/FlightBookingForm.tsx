// components/FlightBookingForm.tsx
import React, { useEffect, useRef, useState } from 'react'

import { Users, Loader } from 'lucide-react'
import { toast } from 'react-toastify'
import { useBookingStore } from '@/stores/flight-booking-store'
import ContactInformation from './ContactInformation'
import PassengerSection from './PassengerSection'
import ImportantNotice from './ImportantNotice'

interface FlightBookingFormProps {
  fareItinerary?: any
  sessionId: string
  flightDetails?: {
    route?: string
    departureDate?: string
    cabinClass?: string
    passengers?: number
  }
  onShowSummary: (data: any) => void
}

const FlightBookingForm: React.FC<FlightBookingFormProps> = ({
  fareItinerary,
  sessionId,
  flightDetails,
  onShowSummary,
}) => {
  // 🔥 STORE VALUES
  const {
    passengerCounts,
    isLoading,
    initializeFromFareData,
    setFlightBookingInfo,
    setIsLoading,
    validateForm,
    prepareBookingData,
    setFormData,
    contactInfo: storeContactInfo,
    passengerData: storePassengerData,
  } = useBookingStore()

  // -------------------------------
  // 🏠 LOCAL STATE (kept while navigating sections)
  // -------------------------------
  interface ContactInfoState {
    customerEmail: string
    customerPhone: string
  }

  interface PassengerDataState {
    title: string
    firstName: string
    lastName: string
    dateOfBirth: string
    gender: string
    nationality: string
    passportNo: string
    passportIssueCountry: string
    passportExpiryDate: string
  }

  interface PassengersState {
    adults: PassengerDataState[]
    children: PassengerDataState[]
    infants: PassengerDataState[]
  }

  const [contactInfo, setContactInfo] = useState<ContactInfoState>({
    customerEmail: '',
    customerPhone: '',
  })

  const emptyPassenger = (): PassengerDataState => ({
    title: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    nationality: '',
    passportNo: '',
    passportIssueCountry: '',
    passportExpiryDate: '',
  })

  const [passengers, setPassengers] = useState<PassengersState>({
    adults: [],
    children: [],
    infants: [],
  })

  // Seed local state from store once (e.g., when revisiting the section)
  const seededRef = useRef(false)
  useEffect(() => {
    if (seededRef.current) return
    const hasStorePassengers =
      (storePassengerData?.adults?.length ?? 0) > 0 ||
      (storePassengerData?.children?.length ?? 0) > 0 ||
      (storePassengerData?.infants?.length ?? 0) > 0
    const hasStoreContact = Boolean(
      storeContactInfo?.customerEmail || storeContactInfo?.customerPhone
    )

    if (hasStoreContact) {
      setContactInfo((prev) => ({
        customerEmail: storeContactInfo.customerEmail || prev.customerEmail,
        customerPhone: storeContactInfo.customerPhone || prev.customerPhone,
      }))
    }

    if (hasStorePassengers) {
      setPassengers({
        adults: (storePassengerData.adults || []).map((p) => ({ ...p })),
        children: (storePassengerData.children || []).map((p) => ({ ...p })),
        infants: (storePassengerData.infants || []).map((p) => ({ ...p })),
      })
    }

    if (hasStorePassengers || hasStoreContact) {
      seededRef.current = true
    }
  }, [storePassengerData, storeContactInfo])

  // -------------------------------
  // 🔄 Initialize form based on fare data
  // -------------------------------
  useEffect(() => {
    if (fareItinerary?.AirItineraryFareInfo?.FareBreakdown) {
      console.log("[INIT] Initializing fare breakdown...")
      initializeFromFareData(fareItinerary.AirItineraryFareInfo.FareBreakdown)
    }
  }, [fareItinerary, initializeFromFareData])

  // Keep local passenger arrays sized to counts (preserve typed values when resizing)
  useEffect(() => {
    const resize = (arr: PassengerDataState[], size: number): PassengerDataState[] => {
      if (arr.length === size) return arr
      if (arr.length < size) {
        return [...arr, ...Array(size - arr.length).fill(null).map(() => emptyPassenger())]
      }
      return arr.slice(0, size)
    }
    setPassengers((prev) => ({
      adults: resize(prev.adults, passengerCounts.adults),
      children: resize(prev.children, passengerCounts.children),
      infants: resize(prev.infants, passengerCounts.infants),
    }))
  }, [passengerCounts.adults, passengerCounts.children, passengerCounts.infants])

  // -------------------------------
  // ✈ Store Flight Booking Info
  // -------------------------------
  useEffect(() => {
    if (fareItinerary && sessionId) {
      console.log("[INIT] Setting flight booking info...")

      const airInfo = fareItinerary.AirItineraryFareInfo
      setFlightBookingInfo({
        fareSourceCode: airInfo?.FareSourceCode || '',
        fareType: airInfo?.FareType || 'Public',
        sessionId,
        isPassportMandatory: fareItinerary?.IsPassportMandatory ?? true,
      })
    }
  }, [fareItinerary, sessionId, setFlightBookingInfo])

  // ===========================================================
  // 🟡 Handle Continue to Summary
  // ===========================================================
  const handleContinueToSummary = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      setIsLoading(true)
      // Push local state to store just-in-time
      setFormData(contactInfo, passengers)
      
      const errors = validateForm()
      if (errors.length > 0) {
        errors.forEach(msg => toast.error(msg))
        return
      }

      // Prepare booking data
      const bookingData = prepareBookingData()
      
      // Validate critical data
      if (!bookingData?.paxInfo?.paxDetails?.length) {
        toast.error('Please complete all passenger details')
        return
      }

      if (!contactInfo.customerEmail || !contactInfo.customerPhone) {
        toast.error('Please complete contact information')
        return
      }

      console.log("[SUMMARY] Showing booking summary with data:", bookingData)
      onShowSummary(bookingData)
      
    } catch (error) {
      console.error('[ERROR] Failed to process booking:', error)
      toast.error('Failed to process booking. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-6 flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Traveller Details
        </h2>

        <form onSubmit={handleContinueToSummary}>
          <ContactInformation
            contactInfo={contactInfo}
            updateContactInfo={(field, value) =>
              setContactInfo((prev) => ({ ...prev, [field]: value }))
            }
          />

          {passengerCounts.adults > 0 && (
            <PassengerSection
              type="adults"
              title="Adults"
              minAge={18}
              passengers={passengers.adults}
              updatePassenger={(type, index, field, value) =>
                setPassengers((prev) => ({
                  ...prev,
                  [type]: prev[type].map((p, i) =>
                    i === index ? { ...p, [field]: value } : p
                  ),
                }))
              }
            />
          )}

          {passengerCounts.children > 0 && (
            <PassengerSection
              type="children"
              title="Children"
              minAge={2}
              maxAge={11}
              passengers={passengers.children}
              updatePassenger={(type, index, field, value) =>
                setPassengers((prev) => ({
                  ...prev,
                  [type]: prev[type].map((p, i) =>
                    i === index ? { ...p, [field]: value } : p
                  ),
                }))
              }
            />
          )}

          {passengerCounts.infants > 0 && (
            <PassengerSection
              type="infants"
              title="Infants"
              minAge={0}
              maxAge={1}
              passengers={passengers.infants}
              updatePassenger={(type, index, field, value) =>
                setPassengers((prev) => ({
                  ...prev,
                  [type]: prev[type].map((p, i) =>
                    i === index ? { ...p, [field]: value } : p
                  ),
                }))
              }
            />
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-yellow-500 text-white font-semibold py-3 px-6 rounded-lg mt-8 flex items-center justify-center disabled:opacity-50 transition-colors duration-200"
          >
            {isLoading ? (
              <>
                <Loader className="w-5 h-5 animate-spin mr-2" />
                Processing...
              </>
            ) : (
              "Continue to Review & Pay"
            )}
          </button>
        </form>

        <ImportantNotice />
      </div>

      {/* GLOBAL LOADING OVERLAY */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex flex-col items-center min-w-[200px]">
            <div className="animate-spin rounded-full h-12 w-12 border-2 border-gray-200 border-b-primary mb-4"></div>
            <p className="text-gray-700 font-medium">
              Processing your booking...
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default FlightBookingForm