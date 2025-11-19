"use server";

import { render } from "@react-email/render";
import React from "react";
import transporter from "@/lib/utils/email-transporter";
import { HotelBookingConfirmationEmail } from "@/components/Hotel/email/hotel-booking-confirmation-email";

interface SendEmailParams {
  to: string;
  subject: string;
  bookingData: any;
}

async function sendWithSMTP({ to, subject, bookingData }: SendEmailParams) {
  try {
    // Step 1: Render email HTML
    const emailHtml = await render(
      React.createElement(HotelBookingConfirmationEmail, { bookingData })
    );

    // Step 2: Send email
    const result = await transporter.sendMail({
      from: '"Global Bush Travel" <tkts@globalbushtratour.com>',
      to,
      subject,
      html: emailHtml,
      // // Add these headers to be more like the SMTP tester
      // headers: {
      //   'X-Priority': '1',
      //   'X-MSMail-Priority': 'High',
      //   'Importance': 'high'
      // },
      // Simpler text alternative
        text: `Booking confirmation ${bookingData.clientRefNum} for ${bookingData.roomBookDetails.hotelName}. Check-in: ${bookingData.roomBookDetails.checkIn}, Check-out: ${bookingData.roomBookDetails.checkOut}. Total: ${bookingData.roomBookDetails.NetPrice} ${bookingData.roomBookDetails.currency}.`,
      
    });

    console.log("📤 Email successfully sent:", result);
    return { success: true, data: result };
  } catch (error) {
    // Step 3: Detailed error logging
    console.error("❌ Full error while sending email:", error);

    let errorMessage = "Failed to send email";
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === "object" && error !== null && "response" in error) {
      // Nodemailer SMTP error (detailed)
      errorMessage = (error as any).response;
    }

    return {
      success: false,
      error: errorMessage,
      details: JSON.stringify(error, Object.getOwnPropertyNames(error)),
    };
  }
}

export async function sendBookingConfirmationEmail({
  to,
  subject,
  bookingData,
}: SendEmailParams) {
  try {
    const response = await sendWithSMTP({ to, subject, bookingData });
    if (!response.success) {
      console.error("❗ Email send failed with message:", response.error);
    }
    return response;
  } catch (error) {
    console.error("🔥 Uncaught email sending error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown failure",
    };
  }
}
