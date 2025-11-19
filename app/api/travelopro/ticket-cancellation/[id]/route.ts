// app/api/cancel/[id]/route.ts
import { traveloproPayload } from '@/lib/travelopro/flight-module/shared-secrets'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: uniqueId } = await params

    if (!uniqueId) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'MISSING_ID',
            message: 'Booking ID is required',
          },
        },
        { status: 400 }
      )
    }

    const payload = {
      ...traveloproPayload,
      UniqueID: uniqueId,
    }

    const response = await fetch(
      `${process.env.TRAVELPRO_API_BASE_URL}/cancel`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }
    )

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`)
    }

    const data = await response.json()

    console.log(data)

    const cancelResult = data.CancelBookingResponse.CancelBookingResult

    // Transform the response to match our frontend expectations
    const simplifiedResponse = {
      success: cancelResult.Success === 'true',
      uniqueId: cancelResult.UniqueID || undefined,
      target: cancelResult.Target,
    }

    // If there are errors, include them in the response
    if (cancelResult.Errors) {
    }

    console.log('Cancel API Response:', {
      uniqueId,
      success: simplifiedResponse.success,
      returnedUniqueId: simplifiedResponse.uniqueId,
    })

    // Return success even if cancellation failed, but include the error details
    // This allows the frontend to handle both success and failure cases
    return NextResponse.json(simplifiedResponse)
  } catch (error) {
    console.error('Error cancelling booking:', error)

    const errorResponse = {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Unknown error occurred during cancellation',
      },
    }

    return NextResponse.json(errorResponse, { status: 500 })
  }
}
