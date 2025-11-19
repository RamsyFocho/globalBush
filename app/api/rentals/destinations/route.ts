import { type NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

const defaultAuthPayload = {
  user_id: process.env.TRAVELPRO_API_USERID,
  user_password: process.env.TRAVELPRO_API_PASSWORD,
  ip_address: process.env.TRAVELPRO_API_IPADDRESS,
  access: process.env.TRAVELPRO_API_ENVIRONMENT,
}

const carRentalsBaseUrl = process.env.CAR_MODULE_BASE_URL

export async function POST(request: NextRequest) {
  try {
    const response = await axios.post(
      `${carRentalsBaseUrl}/destinations`,
      {
        ...defaultAuthPayload,
      }
    )

    return NextResponse.json(response.data)
  } catch (error) {
    console.error('Car rentals destinations API error:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch car rental destinations',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

