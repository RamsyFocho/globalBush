import { FlightBookingSubmitType } from "../travelopro/flight-module/types"

/**
 * Generates the bookingData object for submitFlightBooking by mapping from booking details and results.
 * @param bookingDetails - The booking details JSON (flightBookingInfo and paxInfo).
 * @param bookingResults - The booking results JSON (success, data, message).
 * @param flightDetails - Optional flight details from URL params (route, departureDate, cabinClass, passengers).
 * @returns The constructed bookingData object, with placeholders for missing properties.
 */
export function generateBookingData(
  bookingDetails: any,
  bookingResults: any,
  flightDetails?: {
    route?: string
    departureDate?: string
    cabinClass?: string
    passengers?: number
  }
): FlightBookingSubmitType {
  console.log('BOOKING DETAILS: ', bookingDetails)
  console.log('BOOKING RESULTS: ', bookingResults)
  console.log('FLIGHT DETAILS: ', flightDetails)  
  
  const paxDetails = bookingDetails.paxInfo.paxDetails[0]?.adult // Assuming single adult for simplicity
  const bookingData = {
    bookingReference: bookingResults.uniqueId || '',
    pnr: undefined, // Not available
    route: flightDetails?.route || '', // From URL params or empty
    departureDate: flightDetails?.departureDate || '', // From URL params or empty (ISO 8601)
    passengers: flightDetails?.passengers || bookingDetails.paxInfo.paxDetails.length, // From URL params or count
    cabinClass: flightDetails?.cabinClass || '', // From URL params or empty
    totalAmount: 0, // Not available
    currency: undefined, // Not available
    paymentStatus: undefined, // Could infer from status, but not directly
    status: bookingResults.status as
      | 'PENDING'
      | 'CONFIRMED'
      | 'CANCELLED'
      | 'COMPLETED'
      | 'FAILED',
    user: {
      firstName: paxDetails?.firstName?.[0]?.trim() || '',
      lastName: paxDetails?.lastName?.[0] || '',
      email: bookingDetails.paxInfo.customerEmail || '',
      phone: bookingDetails.paxInfo.customerPhone || undefined,
    },
    // payment: {
    //   amount: 0, // Not available
    //   currency: '', // Not available
    //   paymentMethod: '', // Not available
    //   paymentProvider: '', // Not available
    //   referenceId: undefined, // Not available
    //   status: 'PAID' as 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED', // Inferred from CONFIRMED status
    //   processedAt: undefined, // Not available (ticketTimeLimit could be used if relevant)
    //   description: bookingDetails.paxInfo.bookingNote || undefined,
    // },
  }

  return bookingData
}
 
// const bookingData = generateBookingData(bookingDetails, bookingResults)
// console.log('BOOKING DATA: ', bookingData)