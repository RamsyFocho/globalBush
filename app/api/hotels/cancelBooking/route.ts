import { hotelService } from "@/lib/api/hotel/hotel-service"
import { NextRequest, NextResponse } from "next/server"

// fetch the payload and send to the service
export async function POST(req: NextRequest) {
    const payload = await req.json()
    const response = await hotelService.cancelBooking(payload)
    return NextResponse.json(response)
}
