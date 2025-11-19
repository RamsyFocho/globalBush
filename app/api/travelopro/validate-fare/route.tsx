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


  const response = await fetch(`${TRAVELPRO_API_BASE_URL}/revalidate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  const data = await response.json()

  console.log('[DATA] VALIDATE FARE', data)
  return NextResponse.json(data)
}
