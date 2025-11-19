import { NextResponse } from 'next/server'
import { TransferService } from '@/lib/api/transfers/transfers-services'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { destination, type } = body

    if (!destination) {
      return NextResponse.json(
        { error: 'Missing required field: destination' },
        { status: 400 }
      )
    }

    const svc = new TransferService()
    // const result = await svc.destinationsAuto({ destination, type });
    const result = await svc.destinationsAuto({ destination })

    if (result.error) {
      console.error('Destinations API Error:', result.error)
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (err: any) {
    console.error('Destinations API Error:', err)
    return NextResponse.json(
      { error: 'Failed to fetch destinations' },
      { status: 500 }
    )
  }
}
