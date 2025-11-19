import { type NextRequest, NextResponse } from 'next/server'
import { hotelService } from '@/lib/api/hotel/hotel-service'

export async function GET() {
  try {
    // const body = await request.json()
    // // if (!destination || !checkIn || !checkOut || !rooms || !guests) {
    // //   return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    // // }
    // console.log('Body ', body)

    const cities = await hotelService.fetchCitiesFromAPI()
    console.log('Cities =>>', cities)
    return NextResponse.json({ cities })
  } catch (error) {
    console.error('Hotel search API error:', error)
    return NextResponse.json(
      { error: 'Failed to search cities' },
      { status: 500 }
    )
  }
}
