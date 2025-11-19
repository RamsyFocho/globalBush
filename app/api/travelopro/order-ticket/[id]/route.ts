// ============================================
// app/api/order-ticket/[id]/route.ts
// ============================================

import { sendBookingConfirmationEmail } from '@/lib/travelopro/flight-module/mailer'
import { traveloproPayload } from '@/lib/travelopro/flight-module/shared-secrets'
import { submitFlightBooking } from '@/app/actions/admin-booking-actions'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: uniqueId } = await params

    // Get customer email and booking details from request body
    const body = await request.json()
    const itineraryInfo = body
    const paymentDetails = body.paymentDetails

    console.log('🎫 Order Ticket API - Received Request:', {
      uniqueId,
      hasPaymentDetails: !!paymentDetails,
      paymentProvider: paymentDetails?.provider,
      transactionId: paymentDetails?.transactionId,
    })

    if (!itineraryInfo.CustomerInfos?.[0]?.CustomerInfo?.EmailAddress) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'MISSING_EMAIL',
            message: 'Customer email is required for booking confirmation',
          },
        },
        { status: 400 }
      )
    }
    const customerEmail =
      itineraryInfo.CustomerInfos[0].CustomerInfo.EmailAddress

    console.log('Order Ticket API Request:', {
      uniqueId,
      customerEmail,
      paymentDetails,
    })

    // Call the ticket ordering API
    const response = await fetch(
      `${process.env.TRAVELPRO_API_BASE_URL}/ticket_order`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...traveloproPayload,
          UniqueID: uniqueId,
        }),
      }
    )

    if (!response.ok) {
      throw new Error(`Backend API responded with status: ${response.status}`)
    }

    const data = await response.json()

    const orderResult = data.AirOrderTicketRS.TicketOrderResult

    console.log(data, orderResult)
    if (orderResult?.Success === 'false') {
      console.log()
      throw new Error(orderResult?.Errors?.Error?.ErrorMessage)
    }

    const simplifiedResponse = {
      success: orderResult.Success === 'true',
      uniqueId: orderResult.UniqueID || uniqueId,
      pnr: orderResult.PNR,
      target: orderResult.Target,
    }

    console.log('Order Ticket API Response:', {
      uniqueId,
      success: simplifiedResponse.success,
      pnr: simplifiedResponse.pnr,
    })

    // Submit booking to admin backend for management
    if (simplifiedResponse.success) {
      try {
        const customerInfo = itineraryInfo.CustomerInfos[0].CustomerInfo
        const firstFlight = itineraryInfo.ReservationItems[0]?.ReservationItem

        // Build route string
        const route = itineraryInfo.ReservationItems.map(
          (item: any) =>
            `${item.ReservationItem.DepartureAirportLocationCode} → ${item.ReservationItem.ArrivalAirportLocationCode}`
        ).join(' | ')

        // Submit to admin backend with new unified schema
        const adminResult = await submitFlightBooking({
          bookingReference: simplifiedResponse.uniqueId!,
          pnr: simplifiedResponse.pnr || undefined,
          route: route,
          departureDate: firstFlight.DepartureDateTime,
          passengers: itineraryInfo.CustomerInfos.length,
          cabinClass: firstFlight.ResBookDesigCode || 'Economy',
          totalAmount: parseFloat(
            itineraryInfo.ItineraryPricing.TotalFare.Amount
          ),
          currency:
            itineraryInfo.ItineraryPricing.TotalFare.CurrencyCode || 'XAF',
          paymentStatus: 'PAID',
          status: 'CONFIRMED',
          user: {
            firstName: customerInfo.PassengerFirstName,
            lastName: customerInfo.PassengerLastName,
            email: customerEmail,
            phone: customerInfo.PhoneNumber || undefined,
          },
          payment: {
            amount: parseFloat(itineraryInfo.ItineraryPricing.TotalFare.Amount),
            currency:
              itineraryInfo.ItineraryPricing.TotalFare.CurrencyCode || 'XAF',
            paymentMethod: paymentDetails?.provider?.toUpperCase() || 'UNKNOWN',
            paymentProvider:
              paymentDetails?.provider?.toUpperCase() || 'UNKNOWN',
            referenceId: paymentDetails?.transactionId,
            status: 'PAID',
            processedAt: new Date().toISOString(),
            description: 'Flight booking payment',
          },
        })

        if (!adminResult.success) {
          console.warn(
            'Failed to submit booking to admin backend:',
            adminResult.error
          )
          // Don't fail the booking if admin submission fails
        } else {
          console.log(
            '✅ Booking submitted to admin backend:',
            adminResult.data
          )
        }
      } catch (adminError) {
        console.error('Error submitting to admin backend:', adminError)
        // Don't fail the booking if admin submission fails
      }

      // Send confirmation email
      const emailSent = await sendBookingConfirmationEmail(
        customerEmail,
        itineraryInfo,
        {
          uniqueId: simplifiedResponse.uniqueId!,
          pnr: simplifiedResponse.pnr,
        }
      )

      if (!emailSent) {
        console.warn(
          'Booking was successful but confirmation email failed to send'
        )
        // Don't fail the request if email fails, just log it
      }
    }

    return NextResponse.json(simplifiedResponse)
  } catch (error) {
    console.error('Error ordering ticket:', error)

    const errorResponse = {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Unknown error occurred during ticket ordering',
      },
    }

    return NextResponse.json(errorResponse, { status: 500 })
  }
}
