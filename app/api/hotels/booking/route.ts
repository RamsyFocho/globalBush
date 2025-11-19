import { NextRequest, NextResponse } from 'next/server'
import {
  hotelService,
  HotelBookingRequest,
} from '@/lib/api/hotel/hotel-service'
import { sendBookingConfirmationEmail } from '@/lib/api/hotel/email-service'
import { transformHotelBookingData } from '@/lib/transformers/hotels'
import { submitHotelBooking } from '@/app/actions/admin-booking-actions'

export async function POST(req: NextRequest) {
  try {
    const {
      hotelName,
      hotelAddress,
      ...payload
    }: HotelBookingRequest & {
      hotelName: string
      hotelAddress: string
    } = await req.json()

    const bookingResponse = await hotelService.createBooking(payload)

    console.log('Booking response ', bookingResponse)

    if (bookingResponse.status.error) {
      return NextResponse.json(
        { error: bookingResponse.status },
        { status: 400 }
      )
    }

    console.log(
      '[BOOKING RESPONSE] =>>',
      JSON.stringify({ bookingResponse, payload })
    )

    // ========================
    // Submit booking to admin backend
    // ========================
    const bookingData = transformHotelBookingData(bookingResponse, {
      hotelName,
      hotelAddress,
      ...payload,
    })
    const adminBookingResponse = await submitHotelBooking(bookingData)

    console.log(
      '[SUBMITTED BOOKING DATA] =>>',
      JSON.stringify({ adminBookingResponse })
    )

    // ========================
    // Fire-and-forget: send confirmation email server-side; do not block response
    console.log('=>> Firing the email')
    try {
      const to = bookingResponse?.roomBookDetails?.customerEmail
      console.log('=>> To: ', to)
      if (to) {
        await sendBookingConfirmationEmail({
          to,
          subject: 'Your Hotel Booking Confirmation',
          bookingData: bookingResponse,
        })
      }
    } catch (emailErr) {
      console.error('Failed to send confirmation email:', emailErr)
    }
    return NextResponse.json(bookingResponse, { status: 200 })
  } catch (err: any) {
    console.log('Booking failed: ', err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
