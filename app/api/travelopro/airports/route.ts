import { traveloproPayload } from '@/lib/travelopro/flight-module/shared-secrets'
import { NextResponse } from 'next/server'

const TRAVELPRO_API_BASE_URL = process.env.TRAVELPRO_API_BASE_URL

export async function GET() {
  try {
    // console.log('🚨🚨 AIRPORT LIST', `${TRAVELPRO_API_BASE_URL}/airport_list`)
    // console.log('TRA', traveloproPayload)
    
    const response = await fetch(
      `${TRAVELPRO_API_BASE_URL}/airport_list`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(traveloproPayload),
      }
    )

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch airport_list`, status: response.status },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('❌ Airport API error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}


