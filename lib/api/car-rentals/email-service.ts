"use server";
// for the car rental service

import { render } from "@react-email/render";
import nodemailer from "nodemailer";
import React from "react";
import { CarRentalConfirmationEmail } from "@/components/car-rentals/email/car-rental-confirmation-email";
import type { CarRentalEmailData } from "@/lib/types";

interface SendEmailParams {
  to: string;
  subject: string;
  bookingData: CarRentalEmailData;
}

async function sendWithSMTP({ to, subject, bookingData }: SendEmailParams) {
  // Generate HTML from React Email component
  const emailHtml = await render(
    React.createElement(CarRentalConfirmationEmail, { bookingData })
  );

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

export async function sendCarRentalConfirmationEmail({
  to,
  subject,
  bookingData,
}: SendEmailParams) {
  try {
    const result = await sendWithSMTP({ to, subject, bookingData });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error sending car rental confirmation email:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send email",
    };
  }
}

