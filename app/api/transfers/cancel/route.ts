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
    const result = await svc.cancel(body.confirmationId)

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (err: any) {
    console.error('Cancel API Error:', err)
    return NextResponse.json(
      { error: 'Failed to cancel booking' },
      { status: 500 }
    )
  }
}
