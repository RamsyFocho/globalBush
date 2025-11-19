// app/api/booking/route.ts
import { NextResponse } from 'next/server'
import { getTravelService } from '@/lib/api/activity/instance'
import { sendBookingConfirmationEmail } from '@/lib/api/activity/email-service'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    // basic required field check
    if (!body.session_id)
      return NextResponse.json(
        { error: 'session_id is required' },
        { status: 400 }
      )
    if (!body.lead_passanger)
      return NextResponse.json(
        { error: 'lead_passanger is required' },
        { status: 400 }
      )
    if (!Array.isArray(body.activities) || body.activities.length === 0)
      return NextResponse.json(
        { error: 'activities array is required' },
        { status: 400 }
      )

    const svc = getTravelService()
    const data = await svc.booking(body)
    if(data.error){
      const status = 500
      return NextResponse.json(
        { error: data.error || 'Booking Error' },
        { status }
      )
    }
    // Fire-and-forget: send confirmation email server-side; do not block response
        console.log("=>> Firing the email");
        try {
          const to = body?.lead_passanger?.email_id 
          console.log("=>> To: ", to);
          if (to) {
            await sendBookingConfirmationEmail({
              to,
              subject: 'Your Activity Booking Confirmation',
              bookingData: data,
            })
          }
        } catch (emailErr) {
          console.error('Failed to send confirmation email:', emailErr)
        }
    return NextResponse.json(data, { status: 200 })
  } catch (err: any) {
    const status = err.status || 500
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status }
    )
  }
}
