import { NextResponse } from "next/server";
import { sendBookingConfirmationEmail } from "@/lib/api/transfers/email-service";

export async function POST(req: Request) {
  try {
    const { to, subject, bookingData } = await req.json();

    if (!to || !subject || !bookingData) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const result = await sendBookingConfirmationEmail({ to, subject, bookingData });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
