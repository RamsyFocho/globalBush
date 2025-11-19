"use server";

import { render } from "@react-email/render";
import nodemailer from "nodemailer";
import { BookingConfirmationEmail } from "@/components/transfers/email/booking-confirmation-email";
interface SendEmailParams {
  to: string;
  subject: string;
  bookingData: any;
}

async function sendWithSMTP({ to, subject, bookingData }: SendEmailParams) {
  // Generate HTML from React Email component
  const emailHtml = await render(BookingConfirmationEmail({ bookingData }));

  // Create transporter
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GLOBAL_BUSH_BACK_OFFICE_EMAIL,
      pass: process.env.GLOBAL_BUSH_BACK_OFFICE_PASSWORD,
    },
  });

  // Send email
  return await transporter.sendMail({
    from: process.env.EMAIL_FROM || "Global Bush Travel <infos@globalbushtravel.com>",
    to,
    subject,
    html: emailHtml,
  });
}

export async function sendBookingConfirmationEmail({
  to,
  subject,
  bookingData,
}: SendEmailParams) {
  try {
    const result = await sendWithSMTP({ to, subject, bookingData });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send email",
    };
  }
}
