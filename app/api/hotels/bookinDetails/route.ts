import { hotelService } from "@/lib/api/hotel/hotel-service"
import { NextRequest, NextResponse } from "next/server"

// get payload and send to the bookingDetails method in the hotel-service.ts
export async function POST(req: NextRequest) {
    const payload = await req.json();
    // check if the payload contains the required values
    if (!payload.supplierConfirmationNum || !payload.referenceNum) {
        return NextResponse.json({ error: 'Missing required values' }, { status: 400 })
    }
    const response = await hotelService.bookingDetails(payload)
    return NextResponse.json(response)
}
