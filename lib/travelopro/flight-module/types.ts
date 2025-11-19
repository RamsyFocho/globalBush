export interface FlightBookingSubmitType {
  bookingReference: string
  pnr?: string
  route: string
  departureDate: string // ISO 8601 format
  passengers: number
  cabinClass: string
  totalAmount: number
  currency?: string
  paymentStatus?: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED'
  user: {
    firstName: string
    lastName: string
    email: string
    phone?: string
  }
  payment?: {
    amount: number
    currency: string
    paymentMethod: string
    paymentProvider: string
    referenceId?: string
    status: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
    processedAt?: string
    description?: string
  }
}

export interface HotelBookingSubmitType {
  bookingReference: string
  referenceNumber: string
  hotelCode: string
  hotelName: string
  hotelAddress: string
  checkInDate: string // ISO 8601 format
  checkOutDate: string // ISO 8601 format
  nights: number
  totalAmount: number
  currency?: string
  paymentStatus?: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED'
  user: {
    firstName: string
    lastName: string
    email: string
    phone?: string
  }
  payment?: {
    amount: number
    currency: string
    paymentMethod: string
    paymentProvider: string
    referenceId?: string
    status: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
    processedAt?: string
    description?: string
  }
}

export interface PackageBookingSubmitType {
  bookingReference: string
  packageId: string
  packageName: string
  destination: string
  from: string
  to: string
  duration: number
  travelers: number
  totalAmount: number
  currency?: string
  paymentStatus?: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED'
  user: {
    firstName: string
    lastName: string
    email: string
    phone?: string
  }
  payment?: {
    amount: number
    currency: string
    paymentMethod: string
    paymentProvider: string
    referenceId?: string
    status: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
    processedAt?: string
    description?: string
  }
}

export interface TransferBookingSubmitType {
  bookingReference: string
  transferId: string
  route: string
  transferDate: string // ISO 8601 format
  vehicleType: string
  passengers: number
  totalAmount: number
  currency?: string
  paymentStatus?: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED'
  user: {
    firstName: string
    lastName: string
    email: string
    phone?: string
  }
  payment?: {
    amount: number
    currency: string
    paymentMethod: string
    paymentProvider: string
    referenceId?: string
    status: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
    processedAt?: string
    description?: string
  }
}

export interface VisaApplicationSubmitType {
  applicationNumber: string
  visaSummary: string
  travelDate: string // ISO 8601 format
  totalAmount: number
  currency?: string
  paymentStatus?: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED'
  user: {
    firstName: string
    lastName: string
    email: string
    phone?: string
  }
  payment?: {
    amount: number
    currency: string
    paymentMethod: string
    paymentProvider: string
    referenceId?: string
    status: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
    processedAt?: string
    description?: string
  }
}
export interface InsuranceBookingSubmitType {
  policyNumber: string
  policySummary: string
  coveragePeriod: string
  coverageAmount: number
  premiumAmount: number
  totalAmount: number
  currency?: string
  paymentStatus?: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED'
  user: {
    firstName: string
    lastName: string
    email: string
    phone?: string
  }
  payment?: {
    amount: number
    currency: string
    paymentMethod: string
    paymentProvider: string
    referenceId?: string
    status: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
    processedAt?: string
    description?: string
  }
}

export interface CarRentalBookingSubmitType {
  confirmationNumber: string
  sessionId: string
  referenceId: string
  carName: string
  locations: string
  pickupDate: string // ISO 8601 format
  dropoffDate: string // ISO 8601 format
  days: number
  totalAmount: number
  currency?: string
  paymentStatus?: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED'
  user: {
    firstName: string
    lastName: string
    email: string
    phone?: string
  }
  payment?: {
    amount: number
    currency: string
    paymentMethod: string
    paymentProvider: string
    referenceId?: string
    status: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
    processedAt?: string
    description?: string
  }
}

export interface UpdateFlightPaymentStatusType {
  bookingReference: string
  paymentStatus: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED'
  paymentMethod?: string
  paymentProvider?: string
  referenceId?: string
  processedAt?: string
  description?: string
}
export interface AirlineType {
  AirLineCode: string
  AirLineName: string
  AirLineLogo: string
}

export interface FlightSearchParams {
  journeyType?: 'Return' | 'OneWay' | 'Circle'
  OriginDestinationInfo?: string
  class?: string
  airlineCode?: string
  adults?: string
  childs?: string
  infants?: string
}

export interface AirportType {
  AirportCode: string
  AirportName: string
  City: string
  Country: string
  Longitude: string
  Latitude: string
}

export interface CabinDetails {
  passengers: {
    adults: number
    children: number
    infants: number
  }
  class: string
}

export interface FlightSegment {
  from: AirportType | null
  to: AirportType | null
  departureDate: Date
  returnDate?: Date
}

export interface JourneyType {
  journeyType: 'OneWay' | 'Return' | 'Circle'
}

export interface FlightData {
  flights: any[]
  session_id: string
  error?: string
}
