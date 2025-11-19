import { type NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import { CarRentalBookingParams, CarRentalBookingResponse, CarRentalEmailData } from '@/lib/types'
import { sendCarRentalConfirmationEmail } from '@/lib/api/car-rentals/email-service'

const defaultAuthPayload = {
  user_id: process.env.TRAVELPRO_API_USERID,
  user_password: process.env.TRAVELPRO_API_PASSWORD,
  ip_address: process.env.TRAVELPRO_API_IPADDRESS,
  access: process.env.TRAVELPRO_API_ENVIRONMENT,
}

const carRentalsBaseUrl = process.env.CAR_MODULE_BASE_URL

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CarRentalBookingParams

    // Validate required fields
    if (!body.session_id || !body.reference_id) {
      return NextResponse.json(
        { 
          error: 'Missing required fields',
          details: 'session_id and reference_id are required'
        },
        { status: 400 }
      )
    }

    // Validate passenger details
    if (!body.pax_details) {
      return NextResponse.json(
        { 
          error: 'Missing passenger details',
          details: 'pax_details are required'
        },
        { status: 400 }
      )
    }

    // Validate payment details
    if (!body.payment_details) {
      return NextResponse.json(
        { 
          error: 'Missing payment details',
          details: 'payment_details are required'
        },
        { status: 400 }
      )
    }

    console.log('Car rental booking params:', {
      session_id: body.session_id,
      reference_id: body.reference_id,
      client_reference: body.client_reference,
    })

    const response = await axios.post<CarRentalBookingResponse>(
      `${carRentalsBaseUrl}/car_book`,
      {
        ...defaultAuthPayload,
        ...body,
      }
    )

    const bookingResponse = response.data

    console.log("Booking response ", bookingResponse)
    
    if (bookingResponse.error) {
      return NextResponse.json({ error: bookingResponse.error }, { status: 400 })
    }

    // Fire-and-forget: send confirmation email server-side; do not block response
    console.log("=>> Firing the car rental confirmation email");
    try {
      const to = body.pax_details?.email_id
      console.log("=>> To: ", to);
      if (to) {
        const emailData: CarRentalEmailData = {
          confirmationNumber: bookingResponse.confirmationNumber,
          status: bookingResponse.status,
          rentalDetails: {
            confirmationNumber: bookingResponse.confirmationNumber,
            status: bookingResponse.status,
            carBrand: bookingResponse.rental?.vendor?.name,
            carModel: bookingResponse.rental?.carDetails?.carModel,
            category: 'Standard', // Not provided in API response
            pickupDate: bookingResponse.rental?.pickup?.dateTime,
            dropoffDate: bookingResponse.rental?.dropoff?.dateTime,
            pickupLocation: bookingResponse.rental?.pickup?.locationName,
            dropoffLocation: bookingResponse.rental?.dropoff?.locationName,
            days: 'N/A', // Calculate from dates if needed
            driverTitle: body.pax_details?.title,
            driverFirstName: body.pax_details?.first_name,
            driverLastName: body.pax_details?.last_name,
            driverEmail: body.pax_details?.email_id,
            driverPhone: `${body.pax_details?.area_code} ${body.pax_details?.phone}`,
            basePrice: bookingResponse.rental?.fee?.rateTotalAmount,
            taxes: bookingResponse.rental?.fee?.insuranceAmount,
            totalPrice: bookingResponse.rental?.fee?.rateTotalAmount,
            netPrice: bookingResponse.rental?.fee?.remainingAmount,
            currency: bookingResponse.rental?.fee?.currencyCode || 'USD',
            cancellationPolicy: 'Please contact customer service for cancellation terms.',
          }
        }

        await sendCarRentalConfirmationEmail({
          to,
          subject: 'Your Car Rental Booking Confirmation',
          bookingData: emailData,
        })
      }
    } catch (emailErr) {
      console.error('Failed to send car rental confirmation email:', emailErr)
    }

    return NextResponse.json(bookingResponse)
  } catch (error) {
    console.error('Car rental booking API error:', error)
    
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        { 
          error: 'Failed to book car rental',
          details: error.response?.data?.message || error.message
        },
        { status: error.response?.status || 500 }
      )
    }
    
    return NextResponse.json(
      { 
        error: 'Failed to book car rental',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

