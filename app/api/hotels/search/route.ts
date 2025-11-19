// searchHotelsWithPayload
import { type NextRequest, NextResponse } from 'next/server'
import { hotelService } from '@/lib/api/hotel/hotel-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // if (!destination || !checkIn || !checkOut || !rooms || !guests) {
    //   return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    // }
    console.log('Body ', body)

    const result = await hotelService.searchHotelsWithPayload(body)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Hotel search API error:', error)
    return NextResponse.json(
      { error: 'Failed to search cities' },
      { status: 500 }
    )
  }
}
