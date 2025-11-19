import { NextResponse } from 'next/server'
import { updateFlightPaymentStatus } from '@/app/actions/admin-booking-actions'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      bookingReference,
      paymentStatus,
      paymentMethod = 'MOBILE_MONEY',
      paymentProvider = 'MTN',
      referenceId,
      description,
    } = body || {}

    if (!bookingReference || !paymentStatus) {
      return NextResponse.json(
        {
          success: false,
          error: 'bookingReference and paymentStatus are required',
        },
        { status: 400 }
      )
    }

    const res = await updateFlightPaymentStatus({
      bookingReference,
      paymentStatus,
      paymentMethod,
      paymentProvider,
      referenceId,
      processedAt: new Date().toISOString(),
      description,
    })

    return NextResponse.json(res, { status: res.success ? 200 : 500 })
  } catch (e: any) {
    return NextResponse.json(
      { success: false, error: e.message },
      { status: 500 }
    )
  }
}
