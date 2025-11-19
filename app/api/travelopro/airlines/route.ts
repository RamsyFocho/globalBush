import { NextResponse } from 'next/server'
import { traveloproPayload } from '@/lib/travelopro/flight-module/shared-secrets'

const TRAVELPRO_API_BASE_URL = process.env.TRAVELPRO_API_BASE_URL

export async function GET() {
  // console.log('🚨🚨 AIRLINES LIST', `${TRAVELPRO_API_BASE_URL}/airline_list`)
  // console.log('TRA', traveloproPayload)

  try {
    const response = await fetch(`${TRAVELPRO_API_BASE_URL}/airline_list`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(traveloproPayload),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch airline_list`, status: response.status },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('❌ Airlines API error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
