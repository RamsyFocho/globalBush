// store/bookingStore.ts
import { create } from 'zustand'

interface Passenger {
  title: string
  firstName: string
  lastName: string
  dateOfBirth: string
  nationality: string
  passportNo: string
  passportIssueCountry: string
  passportExpiryDate: string
  gender: string
}

interface ContactInfo {
  customerEmail: string
  customerPhone: string
  areaCode: string
  countryCode: string
}

interface PassengerData {
  adults: Passenger[]
  children: Passenger[]
  infants: Passenger[]
}

interface FlightBookingInfo {
  sessionId: string
  fareSourceCode: string
  fareType: string
  isPassportMandatory: boolean
}

interface BookingStore {
  // State
  passengerCounts: {
    adults: number
    children: number
    infants: number
  }
  passengerData: PassengerData
  contactInfo: ContactInfo
  flightBookingInfo: FlightBookingInfo | null
  isLoading: boolean
  errors: string[]

  // Actions
  initializeFromFareData: (fareBreakdown: any[]) => void
  setFlightBookingInfo: (info: FlightBookingInfo) => void
  updatePassengerCount: (
    type: 'adults' | 'children' | 'infants',
    delta: number
  ) => void
  updatePassenger: (
    type: keyof PassengerData,
    index: number,
    field: keyof Passenger,
    value: string
  ) => void
  updateContactInfo: (field: keyof ContactInfo, value: string) => void
  setFormData: (
    contact: Partial<Pick<ContactInfo, 'customerEmail' | 'customerPhone'>>,
    passengers: PassengerData
  ) => void
  setIsLoading: (loading: boolean) => void
  setErrors: (errors: string[]) => void
  validateForm: () => string[]
  prepareBookingData: () => any
  reset: () => void
}

const createEmptyPassenger = (): Passenger => ({
  title: '',
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  nationality: '',
  passportNo: '',
  passportIssueCountry: '',
  passportExpiryDate: '',
  gender: '',
})

export const useBookingStore = create<BookingStore>((set, get) => ({
  // Initial State
  passengerCounts: {
    adults: 0,
    children: 0,
    infants: 0,
  },
  passengerData: {
    adults: [],
    children: [],
    infants: [],
  },
  contactInfo: {
    customerEmail: '',
    customerPhone: '',
    areaCode: '237',
    countryCode: 'CM',
  },
  flightBookingInfo: null,
  isLoading: false,
  errors: [],

  // Initialize passenger forms from FareBreakdown data
  initializeFromFareData: (fareBreakdown) => {
    const counts = { adults: 0, children: 0, infants: 0 }

    fareBreakdown.forEach((breakdown) => {
      const code = breakdown.PassengerTypeQuantity.Code
      const quantity = breakdown.PassengerTypeQuantity.Quantity

      if (code === 'ADT') {
        counts.adults = quantity
      } else if (code === 'CHD') {
        counts.children = quantity
      } else if (code === 'INF') {
        counts.infants = quantity
      }
    })

    set({
      passengerCounts: counts,
      passengerData: {
        adults: Array(counts.adults)
          .fill(null)
          .map(() => createEmptyPassenger()),
        children: Array(counts.children)
          .fill(null)
          .map(() => createEmptyPassenger()),
        infants: Array(counts.infants)
          .fill(null)
          .map(() => createEmptyPassenger()),
      },
    })
  },

  setFlightBookingInfo: (info) => set({ flightBookingInfo: info }),

  updatePassengerCount: (type, delta) => {
    const { passengerCounts, passengerData } = get()
    const newCount = Math.max(0, passengerCounts[type] + delta)

    // Validate infant count cannot exceed adult count
    if (type === 'infants' && newCount > passengerCounts.adults) {
      set({ errors: ['Number of infants cannot exceed number of adults'] })
      return
    }

    let updatedPassengers = [...passengerData[type]]

    if (delta > 0) {
      // Add new passengers
      const newPassengers = Array(delta)
        .fill(null)
        .map(() => createEmptyPassenger())
      updatedPassengers = [...updatedPassengers, ...newPassengers]
    } else {
      // Remove passengers
      updatedPassengers = updatedPassengers.slice(0, newCount)
    }

    set({
      passengerCounts: { ...passengerCounts, [type]: newCount },
      passengerData: { ...passengerData, [type]: updatedPassengers },
      errors: [],
    })
  },

  updatePassenger: (type, index, field, value) => {
    const { passengerData } = get()
    const updatedArray = [...passengerData[type]]
    updatedArray[index] = { ...updatedArray[index], [field]: value }

    set({
      passengerData: { ...passengerData, [type]: updatedArray },
    })
  },

  updateContactInfo: (field, value) => {
    const { contactInfo } = get()
    set({
      contactInfo: { ...contactInfo, [field]: value },
    })
  },

  // Bulk update from local form state before validation/submission
  setFormData: (contact, passengers) => {
    const { contactInfo } = get()
    set({
      contactInfo: {
        ...contactInfo,
        ...(contact.customerEmail !== undefined
          ? { customerEmail: contact.customerEmail }
          : {}),
        ...(contact.customerPhone !== undefined
          ? { customerPhone: contact.customerPhone }
          : {}),
      },
      passengerData: {
        adults: passengers.adults || [],
        children: passengers.children || [],
        infants: passengers.infants || [],
      },
    })
  },

  setIsLoading: (loading) => set({ isLoading: loading }),

  setErrors: (errors) => set({ errors }),

  validateForm: () => {
    const { passengerData, contactInfo } = get()
    const errors: string[] = []

    // Validate contact info
    if (!contactInfo.customerEmail) {
      errors.push('Email address is required')
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(contactInfo.customerEmail)) {
        errors.push('Please enter a valid email address')
      }
    }

    if (!contactInfo.customerPhone) {
      errors.push('Phone number is required')
    }

    // Validate passengers
    const validatePassengerGroup = (passengers: Passenger[], type: string) => {
      passengers.forEach((passenger, index) => {
        const passengerNum = index + 1

        if (!passenger.title)
          errors.push(`${type} ${passengerNum}: Title is required`)
        if (!passenger.firstName)
          errors.push(`${type} ${passengerNum}: First name is required`)
        if (!passenger.lastName)
          errors.push(`${type} ${passengerNum}: Last name is required`)
        if (!passenger.dateOfBirth)
          errors.push(`${type} ${passengerNum}: Date of birth is required`)
        if (!passenger.nationality)
          errors.push(`${type} ${passengerNum}: Nationality is required`)
        if (!passenger.passportNo)
          errors.push(`${type} ${passengerNum}: Passport number is required`)
        if (!passenger.passportIssueCountry)
          errors.push(
            `${type} ${passengerNum}: Passport issue country is required`
          )
        if (!passenger.passportExpiryDate)
          errors.push(
            `${type} ${passengerNum}: Passport expiry date is required`
          )
        if (!passenger.gender)
          errors.push(`${type} ${passengerNum}: Gender is required`)

        // Validate passport expiry (at least 6 months validity)
        if (passenger.passportExpiryDate) {
          const expiryDate = new Date(passenger.passportExpiryDate)
          const sixMonthsFromNow = new Date()
          sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6)

          if (expiryDate <= sixMonthsFromNow) {
            errors.push(
              `${type} ${passengerNum}: Passport must be valid for at least 6 months`
            )
          }
        }
      })
    }

    validatePassengerGroup(passengerData.adults, 'Adult')
    validatePassengerGroup(passengerData.children, 'Child')
    validatePassengerGroup(passengerData.infants, 'Infant')

    set({ errors })
    return errors
  },

  prepareBookingData: () => {
    const { passengerData, contactInfo, flightBookingInfo } = get()

    return {
      flightBookingInfo: {
        flight_session_id: flightBookingInfo?.sessionId || '',
        fare_source_code: flightBookingInfo?.fareSourceCode || '',
        IsPassportMandatory: flightBookingInfo?.isPassportMandatory
          ? 'true'
          : 'false',
        fareType: flightBookingInfo?.fareType || 'Public',
        areaCode: contactInfo.areaCode,
        countryCode: contactInfo.countryCode,
      },
      paxInfo: {
        clientRef: `TR${Date.now()}`,
        postCode: '99999',
        customerEmail: contactInfo.customerEmail,
        customerPhone: contactInfo.customerPhone,
        bookingNote: 'Flight booking',
        paxDetails: [
          {
            ...(passengerData.adults.length > 0 && {
              adult: {
                title: passengerData.adults.map((p) => p.title),
                firstName: passengerData.adults.map((p) => p.firstName),
                lastName: passengerData.adults.map((p) => p.lastName),
                dob: passengerData.adults.map((p) => p.dateOfBirth),
                nationality: passengerData.adults.map((p) => p.nationality),
                passportNo: passengerData.adults.map((p) => p.passportNo),
                passportIssueCountry: passengerData.adults.map(
                  (p) => p.passportIssueCountry
                ),
                passportExpiryDate: passengerData.adults.map(
                  (p) => p.passportExpiryDate
                ),
                ExtraServiceOutbound: passengerData.adults.map(() => [
                  '19',
                  '10',
                ]),
                ExtraServiceInbound: passengerData.adults.map(() => ['33']),
              },
            }),
            ...(passengerData.children.length > 0 && {
              child: {
                title: passengerData.children.map((p) => p.title),
                firstName: passengerData.children.map((p) => p.firstName),
                lastName: passengerData.children.map((p) => p.lastName),
                dob: passengerData.children.map((p) => p.dateOfBirth),
                nationality: passengerData.children.map((p) => p.nationality),
                passportNo: passengerData.children.map((p) => p.passportNo),
                passportIssueCountry: passengerData.children.map(
                  (p) => p.passportIssueCountry
                ),
                passportExpiryDate: passengerData.children.map(
                  (p) => p.passportExpiryDate
                ),
                ExtraServiceOutbound: passengerData.children.map(() => [
                  '2',
                  '32',
                ]),
                ExtraServiceInbound: passengerData.children.map(() => [
                  '3',
                  '46',
                ]),
              },
            }),
            ...(passengerData.infants.length > 0 && {
              infant: {
                title: passengerData.infants.map((p) => p.title),
                firstName: passengerData.infants.map((p) => p.firstName),
                lastName: passengerData.infants.map((p) => p.lastName),
                dob: passengerData.infants.map((p) => p.dateOfBirth),
                nationality: passengerData.infants.map((p) => p.nationality),
                passportNo: passengerData.infants.map((p) => p.passportNo),
                passportIssueCountry: passengerData.infants.map(
                  (p) => p.passportIssueCountry
                ),
                passportExpiryDate: passengerData.infants.map(
                  (p) => p.passportExpiryDate
                ),
              },
            }),
          },
        ],
      },
    }
  },

  reset: () =>
    set({
      passengerCounts: { adults: 0, children: 0, infants: 0 },
      passengerData: { adults: [], children: [], infants: [] },
      contactInfo: {
        customerEmail: '',
        customerPhone: '',
        areaCode: '237',
        countryCode: 'CM',
      },
      flightBookingInfo: null,
      isLoading: false,
      errors: [],
    }),
}))
