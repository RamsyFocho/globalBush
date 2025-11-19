// app/api/hotels/rooms/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { hotelService } from '@/lib/api/hotel/hotel-service'
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { sessionId, productId, tokenId, hotelId } = body

    if (!sessionId || !productId || !tokenId || !hotelId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const data = await hotelService.getRoomRates({
      sessionId,
      productId,
      tokenId,
      hotelId,
    })

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch room rates' },
      { status: 500 }
    )
  }
}
