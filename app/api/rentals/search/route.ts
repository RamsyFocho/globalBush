import { type NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import { CarRentalSearchParams } from '@/lib/types'

const defaultAuthPayload = {
  user_id: process.env.TRAVELPRO_API_USERID,
  user_password: process.env.TRAVELPRO_API_PASSWORD,
  ip_address: process.env.TRAVELPRO_API_IPADDRESS,
  access: process.env.TRAVELPRO_API_ENVIRONMENT,
}

const carRentalsBaseUrl = process.env.CAR_MODULE_BASE_URL
 
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CarRentalSearchParams

    console.log('Car rental search params:', {
      ...defaultAuthPayload,
      ...body,
    })

    const payload = {
      ...defaultAuthPayload,
      ...body,

      // pickup_id: '19081',
      // dropoff_id: '19081',
      // pickup_date: '2025-10-21',
      // pickup_time: '10:00',
      // dropoff_date: '2025-10-22',
      // dropoff_time: '10:30',
      // driver_age: '25',
      // country_res: 'IN',
      // currency: 'USD',

      // pickup_id: '19081',
      // dropoff_id: '19081',
      // pickup_date: '2025-10-16',
      // pickup_time: '10:00',
      // dropoff_date: '2025-10-16',
      // dropoff_time: '12:00',
      // driver_age: '25',
      // country_res: 'IN',
      // currency: 'USD',
    }

    const response = await axios.post(`${carRentalsBaseUrl}/search`, payload)

    return NextResponse.json(response.data)
  } catch (error) {
    console.error('Car rentals search API error:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to search car rentals',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

