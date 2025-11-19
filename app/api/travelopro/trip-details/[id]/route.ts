import { traveloproPayload } from '@/lib/travelopro/flight-module/shared-secrets'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(
    _: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params

  // console.log('TDAT', {
  //   ...traveloproPayload,
  //   UniqueID: resolvedParams.id,
  // })

  try {
    // Replace with your actual API endpoint
    const response: any = await fetch(
      `${process.env.TRAVELPRO_API_BASE_URL}/trip_details`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...traveloproPayload,
          UniqueID: resolvedParams.id,
        }),
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch trip details from backend')
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching trip details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch trip details' },
      { status: 500 }
    )
  }
}


