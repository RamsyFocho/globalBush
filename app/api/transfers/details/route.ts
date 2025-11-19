import { NextResponse } from 'next/server'
import { TransferService } from '@/lib/api/transfers/transfers-services'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    if (!body.confirmationId) {
      return NextResponse.json(
        { error: 'confirmationId is required' },
        { status: 400 }
      )
    }

    const svc = new TransferService()
    const result = await svc.bookingDetails(body.confirmationId)

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (err: any) {
    console.error('Booking Details API Error:', err)
    return NextResponse.json(
      { error: 'Failed to fetch booking details' },
      { status: 500 }
    )
  }
}
