// services/transfers/types.ts
export type DestAutoReq = {
  user_id: string
  user_password: string
  ip_address: string
  access: string
  destination: string
}

export type SearchReq = {
  user_id: string
  user_password: string
  ip_address: string
  access: string
  journey_type?: string
  search_currency?: string
  adults?: number
  children?: number
  infants?: number
  pickup_location?: string
  dropoff_location?: string
  arrival_date?: string
  arrival_time?: string
  departure_date?: string
  departure_time?: string
  sorting?: string
}

export type BookingReqInternal = {
  session_id: string
  product_id: string
  booking_type_id: string
  clientReference?: string
  paxDetails: Record<string, any>
  paymentDetails?: Record<string, any>
  accomodationDetails?: Record<string, any>
  departureAirline?: Record<string, any>
  arrivalAirline?: Record<string, any>
  extras?: { code: string; quantity: number }[]
  remark?: string
}
