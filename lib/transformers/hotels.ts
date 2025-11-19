import { HotelBookingRequest } from "../api/hotel/hotel-service"

interface User {
  firstName: string
  lastName: string
  email: string
  phone: string
}

interface Payment {
  amount: number
  currency: string
  paymentMethod: string
  paymentProvider: string
  referenceId: string
  status: any
}

interface TransformedBooking {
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
  user: User
  payment?: Payment
}

export function transformHotelBookingData(
  bookingResponse: any,
  payload: HotelBookingRequest & {
    hotelName: string
    hotelAddress: string
  }
): TransformedBooking {
  const roomBookDetails = bookingResponse.roomBookDetails
  const pax = payload.paxDetails[0].adult

  return {
    bookingReference: bookingResponse.supplierConfirmationNum, // Using supplier confirmation as reference
    referenceNumber: bookingResponse.referenceNum, // Using supplier confirmation as reference
    hotelCode: roomBookDetails.hotelId,
    hotelName: payload.hotelName, // Not available in input data
    hotelAddress: payload.hotelAddress, // Not available in input data
    checkInDate: roomBookDetails.checkIn,
    checkOutDate: roomBookDetails.checkOut,
    nights: roomBookDetails.days,
    totalAmount: parseFloat(roomBookDetails.NetPrice),
    currency: roomBookDetails.currency,
    paymentStatus: 'PENDING', // Not available in input data
    status: bookingResponse.status,
    user: {
      firstName: pax?.firstName[0].trim() || '', // Taking first pax's first name
      lastName: pax?.lastName[0] || '', // Taking first pax's last name
      email: roomBookDetails.customerEmail,
      phone: roomBookDetails.customerPhone,
    },
    // payment: {
    //   amount: parseFloat(roomBookDetails.NetPrice), // Assuming total amount as payment amount
    //   currency: roomBookDetails.currency,
    //   paymentMethod: '', // Not available in input data
    //   paymentProvider: '', // Not available in input data
    //   referenceId: '', // Not available in input data
    //   status: 'PENDING', // Not available in input data
    // },
  }
}

// Example usage:
// const inputData = { ... }; // The provided JSON
// const transformed = transformBookingData(inputData);
// console.log(transformed);
