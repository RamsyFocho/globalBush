import { traveloproPayload } from '@/lib/travelopro/flight-module/shared-secrets'
import { NextResponse } from 'next/server'

interface PayloadType {
  journeyType: string
  OriginDestinationInfo: {
    departureDate: string
    airportOriginCode: string
    airportDestinationCode: string
    returnDate?: string
  }[]
  class: string
  airlineCode: string
  adults: number
  childs: number
  infants: number
}

const TRAVELPRO_API_BASE_URL = process.env.TRAVELPRO_API_BASE_URL
export async function POST(req: Request) {
  const payload: PayloadType = await req.json()

  const response = await fetch(
    `${TRAVELPRO_API_BASE_URL}/availability`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
       ...traveloproPayload,
        ...payload,
      }),
    }
  )

  const data = await response.json()
  return NextResponse.json(data)
}
