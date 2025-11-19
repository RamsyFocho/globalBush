// app/api/hotels/details/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { hotelService } from '@/lib/api/hotel/hotel-service'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const sessionId = searchParams.get('sessionId')
    const hotelId = searchParams.get('hotelId')
    const productId = searchParams.get('productId') || 'trx104'
    const tokenId = searchParams.get('tokenId')

    if (!sessionId || !hotelId || !tokenId) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      )
    }

    const data = await hotelService.getHotelDetails(
      sessionId,
      hotelId,
      productId,
      tokenId
    )

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch hotel details' },
      { status: 500 }
    )
  }
}
