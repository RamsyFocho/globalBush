import { NextRequest, NextResponse } from 'next/server'
import { flightService } from '@/lib/api/flight-service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userLocation = searchParams.get('location') || 'DLA' // Default location

    const flights =
      await flightService.getUpcomingFlightsFromLocation(userLocation)

    const response = NextResponse.json({
      flights,
      location: userLocation,
      count: flights.length,
    })

    // Set CORS headers
    response.headers.set('Access-Control-Allow-Origin', '*')
    response.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS')
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type')

    return response
  } catch (error) {
    console.error('Upcoming flights API error:', error)
    const response = NextResponse.json(
      {
        error: 'Failed to get upcoming flights',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )

    // Set CORS headers on error response too
    response.headers.set('Access-Control-Allow-Origin', '*')
    response.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS')
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type')

    return response
  }
}
