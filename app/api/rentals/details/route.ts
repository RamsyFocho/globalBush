import { type NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import { CarRentalBookingDetailsParams, CarRentalBookingDetailsResponse } from '@/lib/types'

const defaultAuthPayload = {
  user_id: process.env.TRAVELPRO_API_USERID,
  user_password: process.env.TRAVELPRO_API_PASSWORD,
  ip_address: process.env.TRAVELPRO_API_IPADDRESS,
  access: process.env.TRAVELPRO_API_ENVIRONMENT,
}

const carRentalsBaseUrl = process.env.CAR_MODULE_BASE_URL

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CarRentalBookingDetailsParams

    // Validate required fields
    if (!body.confirmation_id) {
      return NextResponse.json(
        { 
          error: 'Missing required field',
          details: 'confirmation_id is required'
        },
        { status: 400 }
      )
    }

    console.log('Car rental booking details params:', {
      confirmation_id: body.confirmation_id,
    })

    const response = await axios.post<CarRentalBookingDetailsResponse>(
      `${carRentalsBaseUrl}/booking_details`,
      {
        ...defaultAuthPayload,
        confirmation_id: body.confirmation_id,
      }
    )

    return NextResponse.json(response.data)
  } catch (error) {
    console.error('Car rental booking details API error:', error)
    
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        { 
          error: 'Failed to fetch booking details',
          details: error.response?.data?.message || error.message
        },
        { status: error.response?.status || 500 }
      )
    }
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch booking details',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

