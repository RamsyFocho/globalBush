import { NextRequest, NextResponse } from 'next/server'

const TRAVELPRO_API_BASE_URL = process.env.TRAVELPRO_API_BASE_URL

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json()

    if (!TRAVELPRO_API_BASE_URL) {
      return NextResponse.json(
        { error: 'TRAVELPRO_API_BASE_URL is not configured' },
        { status: 500 }
      )
    }

    // Send the payload directly without wrapping it
    const response = await fetch(
      `${TRAVELPRO_API_BASE_URL}/fare_rules`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload), // Remove the extra wrapping
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error('External API error:', errorText)
      throw new Error(`External API returned ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in fare-rules API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
