'use server';

import { CarRentalBookingSubmitType, FlightBookingSubmitType, HotelBookingSubmitType, InsuranceBookingSubmitType, PackageBookingSubmitType, TransferBookingSubmitType, UpdateFlightPaymentStatusType, VisaApplicationSubmitType } from "@/lib/travelopro/flight-module/types";

/**
 * Client-side actions to submit bookings to Admin Backend
 * These actions are called AFTER successful Travelopro bookings
 */

const INTERNAL_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

function buildAdminUrl(path: string) {
  return `${INTERNAL_BASE_URL}/api/admin/${path}`;
}

async function handleAdminRequest(path: string, init: RequestInit, fallbackMessage: string) {
  console.log('============== ADMIN START HANDLE REQUEST =================')
  console.log("✅ ADMIN REQUEST: ", path)
  console.log("✅ ADMIN BASE URL: ", buildAdminUrl(path))
  console.log("✅ ADMIN INIT: ", init)
  console.log("✅ ADMIN FALLBACK MESSAGE: ", fallbackMessage)
  console.log('============== ADMIN END HANDLE REQUEST =================')
  
  try {
    const response = await fetch(buildAdminUrl(path), {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',

        ...(init.headers || {}),
      },
      ...init,
    });

    const result = await response.json();
    if (!response.ok) {
      return {
        success: false,
        error: result.error || fallbackMessage,
        details: result.details,
      };
    }

    return result;
  } catch (error) {
    console.error(`${fallbackMessage}:`, error);
    return {
      success: false,
      error: 'Network error: Unable to reach admin server',
    };
  }
}

// Standard response type
interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  details?: Record<string, string>;
}

/**
 * Submit Flight Booking to Admin Backend
 */
export async function submitFlightBooking(
  bookingData: FlightBookingSubmitType
): Promise<ApiResponse> {
  const result = await handleAdminRequest('booking/flight', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  }, 'Failed to submit flight booking');

  if (!result?.success) {
    throw new Error(result?.error || 'Failed to submit flight booking');
  }

  return result;
}

/**
 * Submit Hotel Booking to Admin Backend
 */
export async function submitHotelBooking(
  bookingData: HotelBookingSubmitType
): Promise<ApiResponse> {
  return handleAdminRequest('booking/hotel', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  }, 'Failed to submit hotel booking')
}

/**
 * Submit Car Rental Booking to Admin Backend
 */
export async function submitCarRentalBooking(bookingData: CarRentalBookingSubmitType): Promise<ApiResponse> {
  return handleAdminRequest('booking/car-rental', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  }, 'Failed to submit car rental booking')
}

/**
 * Submit Package Booking to Admin Backend
 */
export async function submitPackageBooking(bookingData: PackageBookingSubmitType): Promise<ApiResponse> {
  return handleAdminRequest('booking/package', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  }, 'Failed to submit package booking')
}

/**
 * Submit Transfer Booking to Admin Backend
 */
export async function submitTransferBooking(bookingData: TransferBookingSubmitType): Promise<ApiResponse> {
  return handleAdminRequest('booking/transfer', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  }, 'Failed to submit transfer booking')
}

/**
 * Submit Visa Application to Admin Backend
 */
export async function submitVisaApplication(applicationData: VisaApplicationSubmitType): Promise<ApiResponse> {
  return handleAdminRequest('booking/visa', {
    method: 'POST',
    body: JSON.stringify(applicationData),
  }, 'Failed to submit visa application')
}

/**
 * Submit Insurance Booking to Admin Backend
 */
export async function submitInsuranceBooking(bookingData: InsuranceBookingSubmitType): Promise<ApiResponse> {
  return handleAdminRequest('booking/insurance', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  }, 'Failed to submit insurance booking')
}

/**
 * Update Flight Booking Payment Status
 */
export async function updateFlightPaymentStatus(paymentData: UpdateFlightPaymentStatusType): Promise<ApiResponse> {

  console.log("PAYMENT UPDATE DATA: ", paymentData)
  
  return handleAdminRequest('booking/flight', {
    method: 'PUT',
    body: JSON.stringify(paymentData),
  }, 'Failed to update flight payment status')
}

