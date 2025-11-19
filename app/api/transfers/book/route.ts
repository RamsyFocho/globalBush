import { NextResponse } from 'next/server'
import { TransferService } from '@/lib/api/transfers/transfers-services'
import { sendBookingConfirmationEmail } from '@/lib/api/transfers/email-service'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    if (!body.session_id || !body.product_id || !body.booking_type_id) {
      return NextResponse.json(
        { error: 'sessionId, productId, and bookingTypeId are required' },
        { status: 400 }
      )
    }

    const svc = new TransferService()
    const result = await svc.book(body)

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    // Fire-and-forget: send confirmation email server-side; do not block response
    try {
      const to = body?.pax_details?.email_id
      if (to) {
        await sendBookingConfirmationEmail({
          to,
          subject: 'Your Transfer Booking Confirmation',
          bookingData: result,
        })
      }
    } catch (emailErr) {
      console.error('Booking email send failed:', emailErr)
      // Intentionally ignore email failure
    }

    return NextResponse.json(result)
  } catch (err: any) {
    console.error('Booking API Error:', err)
    return NextResponse.json(
      { error: 'Failed to complete booking' },
      { status: 500 }
    )
  }
}
