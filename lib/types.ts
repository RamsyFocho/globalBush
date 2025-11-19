// types/car.ts
export type Transmission = 'Automatic' | 'Manual'
export type FuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric'

export interface Car {
  id: string
  brand: string
  model: string
  category: 'Small' | 'Medium' | 'Large' | 'SUV' | 'Premium'
  seats: number
  doors: number
  luggage: { small: number; large: number }
  transmission: Transmission
  fuel: FuelType
  airConditioning: boolean
  pricePerDay: number
  location: string
  image: string
  freeCancellation: boolean
  mileage: 'Unlimited' | number // km
  rating: { score: number; reviews: number }
}




// ===========
// Actions
// ===========

export interface CarRentalDestination {
  id: string
  location_name: string
  location_code: string
  city: string
  country_code: string
  address: string
  latitude: string
  longitude: string
  isairport: number
  airport_code: string
}

export interface CarRentalSearchParams {
  pickup_id: string
  dropoff_id: string
  pickup_date: string
  pickup_time: string
  dropoff_date: string
  dropoff_time: string
  driver_age: string
  country_res: string
  currency: string
}

export interface CarRentalSearchResponse {
  sessionId: string
  count: number
  data: Array<{
    referenceId: string
    cityName: string | null
    countryName: string
    duration: string
    pickup: {
      date: string
      time: string
      locationName: string
      locationCode: string
      address: string
      latlng: string
      telephone: string
    }
    dropoff: {
      date: string
      time: string
      locationName: string
      locationCode: string
      address: string
      latlng: string
      telephone: string
    }
    carDetails: {
      sizeName: string
      carCode: string
      carModel: string
      passengerQuantity: string
      baggageQuantity: string
      vehicleDoor: string
      driveType: string
      transmissionType: string
      fuelType: string
      ac: string
      carImage: string
      fuelPolicy: {
        type: string
        description: string
      }
      rateDistance: {
        unit: string
        quantity: string
        vehiclePeriodUnitName: string
      }
    }
    vendor: {
      name: string
      vendorImage: string
      telephone: string
      reviewsTotal: number
      reviewsOverall: number
    }
    fees: {
      currencyCode: string
      rateTotalAmount: string
      estimatedDeposit: string
      remainingAmount: string
      rateQualifier: string
      cardDetailsRequired: string
    }
    specialOffers: any[]
  }>
}

export interface CarRentalPaxDetails {
  title: string
  first_name: string
  last_name: string
  email_id: string
  area_code: string
  phone: string
  address: string
  city: string
  state: string
  country: string
  pincode: string
}

export interface CarRentalPaymentDetails {
  card_type: string
  card_code: string
  card_no: string
  card_cvv: string
  expiry_date: string
  card_holder_name: string
}

export interface CarRentalAirlineDetails {
  airline_code: string
  airline_number: string
}

export interface CarRentalBookingParams {
  session_id: string
  reference_id: string
  client_reference: string
  remark: string
  no_of_passenger: string
  pax_details: CarRentalPaxDetails
  payment_details: CarRentalPaymentDetails
  airline_details: CarRentalAirlineDetails
}
export interface CarRentalBookingResponse {
  status: string
  confirmationNumber: string
  customerName: string
  customerEmailId: string
  customerContactNumber: string
  rental: {
    pickup: {
      dateTime: string
      locationName: string
      locationCode: string
      address: string
      latlng: string
      telephone: string
    }
    dropoff: {
      dateTime: string
      locationName: string
      locationCode: string
      address: string
      latlng: string
      telephone: string
    }
    carDetails: {
      carModel: string
      carImage: string
    }
    vendor: {
      name: string
      vendorImage: string
    }
    fee: {
      currencyCode: string
      estimatedDeposit: string
      remainingAmount: string
      rateTotalAmount: string
      insuranceAmount: string
      extrasAmount: string
    }
    extrasDetails: any[]
  }
  warning: any[]
  booking_date: string
  error?: string
}

export interface CarRentalCancelParams {
  confirmation_id: string
}

export interface CarRentalCancelResponse {
  status: string
  message: string
  confirmation_id?: string
  refund_amount?: string
  refund_currency?: string
  cancellation_date?: string
  error?: string
}

export interface CarRentalBookingDetailsParams {
  confirmation_id: string
}

export interface CarRentalBookingDetailsResponse extends CarRentalBookingResponse {
  // Same structure as booking response, can be extended if API returns additional fields
}

// Email-specific interfaces
export interface CarRentalEmailDetails {
  confirmationNumber?: string
  referenceNum?: string
  status?: string
  carBrand?: string
  carModel?: string
  category?: string
  pickupDate?: string
  dropoffDate?: string
  pickupLocation?: string
  dropoffLocation?: string
  days?: string
  driverTitle?: string
  driverFirstName?: string
  driverLastName?: string
  driverEmail?: string
  driverPhone?: string
  basePrice?: string
  taxes?: string
  totalPrice?: string
  netPrice?: string
  currency?: string
  cancellationPolicy?: string
}

export interface CarRentalEmailData {
  confirmationNumber?: string
  referenceNum?: string
  status?: string
  rentalDetails: CarRentalEmailDetails
}