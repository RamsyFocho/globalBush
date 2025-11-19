# Admin Booking Integration Guide

This guide explains how to integrate booking submissions to the admin backend after successful Travelopro bookings.

## Overview

After a user successfully completes a booking through Travelopro API, you need to submit the booking details to the admin backend so they can be managed and tracked in the admin portal.

## Architecture Flow

```
User Books → Travelopro API → Success → Submit to Admin Backend → Admin Dashboard
```

## Setup

### 1. Environment Variables

Ensure these variables are set in your `.env.local`:

```bash
ADMIN_API_URL=http://localhost:3000
BOOKING_API_KEY=your_secure_api_key_here
```

**Note**: The `BOOKING_API_KEY` must match the one configured in the admin backend.

### 2. Import Actions

```typescript
import {
  submitFlightBooking,
  submitHotelBooking,
  submitCarRentalBooking,
  submitPackageBooking,
  submitTransferBooking,
  submitVisaApplication,
  submitInsuranceBooking,
} from '@/app/actions/admin-booking-actions';
```

## Usage Examples

### Flight Booking Example

```typescript
// In your booking success page or component
// app/flights/booking-success/page.tsx

import { submitFlightBooking } from '@/app/actions/admin-booking-actions';
import { useEffect, useState } from 'react';

export default function FlightBookingSuccess({ searchParams }: { searchParams: any }) {
  const [adminSubmitted, setAdminSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const submitToAdmin = async () => {
      // Assuming you have the booking data from Travelopro
      const traveloproResponse = JSON.parse(searchParams.booking || '{}');
      
      const result = await submitFlightBooking({
        bookingReference: traveloproResponse.bookingReference,
        pnr: traveloproResponse.pnr,
        customerName: traveloproResponse.passengers[0].givenName + ' ' + traveloproResponse.passengers[0].familyName,
        customerEmail: traveloproResponse.email,
        customerPhone: traveloproResponse.phone,
        route: `${traveloproResponse.origin} → ${traveloproResponse.destination}`,
        departureDate: traveloproResponse.departureDate,
        passengers: traveloproResponse.passengers.length,
        cabinClass: traveloproResponse.cabinClass,
        totalAmount: parseFloat(traveloproResponse.totalAmount),
        currency: traveloproResponse.currency || 'USD',
        paymentStatus: 'PAID', // Assuming payment is completed
        status: 'CONFIRMED',
      });

      if (result.success) {
        setAdminSubmitted(true);
        console.log('✅ Booking submitted to admin backend:', result.data);
      } else {
        setError(result.error || 'Failed to submit to admin backend');
        console.error('❌ Failed to submit booking:', result.error);
        // You might want to retry or log this for manual processing
      }hs
    };

    if (!adminSubmitted) {
      submitToAdmin();
    }
  }, [searchParams, adminSubmitted]);

  return (
    <div>
      <h1>Booking Confirmed!</h1>
      {/* Your booking confirmation UI */}
      
      {error && (
        <div className="text-sm text-gray-500 mt-4">
          Note: Booking recorded locally. Admin notification pending.
        </div>
      )}
    </div>
  );
}
```

### Hotel Booking Example

```typescript
// app/hotels/booking-success/page.tsx

import { submitHotelBooking } from '@/app/actions/admin-booking-actions';

export default async function HotelBookingSuccess({ bookingData }: any) {
  // Submit to admin backend
  const result = await submitHotelBooking({
    bookingReference: bookingData.bookingReference,
    hotelCode: bookingData.hotelCode,
    customerName: bookingData.guestName,
    customerEmail: bookingData.guestEmail,
    customerPhone: bookingData.guestPhone,
    hotelName: bookingData.hotelName,
    city: bookingData.city,
    country: bookingData.country,
    checkInDate: bookingData.checkIn,
    checkOutDate: bookingData.checkOut,
    nights: bookingData.numberOfNights,
    totalAmount: bookingData.totalPrice,
    currency: bookingData.currency || 'USD',
    paymentStatus: 'PAID',
    status: 'CONFIRMED',
  });

  if (!result.success) {
    // Handle error (log, retry, or show message)
    console.error('Failed to submit hotel booking:', result.error);
  }

  return (
    <div>
      {/* Your booking confirmation UI */}
    </div>
  );
}
```

### Server Action Pattern (Recommended)

For better control and error handling, create a wrapper action:

```typescript
// app/actions/process-booking.ts
'use server';

import { submitFlightBooking } from './admin-booking-actions';

export async function processFlightBooking(traveloproData: any) {
  try {
    // Transform Travelopro data to admin format
    const adminBookingData = {
      bookingReference: traveloproData.bookingReference,
      pnr: traveloproData.pnr,
      customerName: `${traveloproData.passengers[0].givenName} ${traveloproData.passengers[0].familyName}`,
      customerEmail: traveloproData.email,
      customerPhone: traveloproData.phone,
      route: `${traveloproData.slices[0].origin.iata_code} → ${traveloproData.slices[0].destination.iata_code}`,
      departureDate: traveloproData.slices[0].segments[0].departing_at,
      passengers: traveloproData.passengers.length,
      cabinClass: traveloproData.cabinClass,
      totalAmount: parseFloat(traveloproData.total_amount),
      currency: traveloproData.total_currency,
      paymentStatus: 'PAID' as const,
      status: 'CONFIRMED' as const,
    };

    // Submit to admin backend
    const result = await submitFlightBooking(adminBookingData);

    return result;
  } catch (error) {
    console.error('Error processing flight booking:', error);
    return {
      success: false,
      error: 'Failed to process booking',
    };
  }
}
```

Then use it in your component:

```typescript
// app/flights/booking-success/page.tsx
import { processFlightBooking } from '@/app/actions/process-booking';

export default async function FlightBookingSuccess() {
  // Your Travelopro booking data
  const traveloproData = { /* ... */ };
  
  // Process and submit to admin
  const result = await processFlightBooking(traveloproData);
  
  // Handle result
  // ...
}
```

## Error Handling

### Network Errors

If the admin backend is unreachable:

```typescript
const result = await submitFlightBooking(data);

if (!result.success && result.error?.includes('Network error')) {
  // Log for manual processing later
  await logFailedBookingSubmission({
    type: 'FLIGHT',
    data,
    error: result.error,
    timestamp: new Date(),
  });
  
  // Show user the booking is confirmed (don't worry them about admin issues)
  // But internally flag for manual admin entry
}
```

### Validation Errors

If the booking data doesn't pass validation:

```typescript
const result = await submitFlightBooking(data);

if (!result.success && result.details) {
  // Validation error with field-specific details
  console.error('Validation errors:', result.details);
  
  // Fix the data and retry
  // Or log for manual correction
}
```

### Retry Logic

For critical bookings, implement retry logic:

```typescript
async function submitWithRetry(bookingData: any, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const result = await submitFlightBooking(bookingData);
    
    if (result.success) {
      return result;
    }
    
    if (attempt < maxRetries) {
      // Wait before retrying (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
  
  // All retries failed
  return {
    success: false,
    error: 'Failed after multiple attempts',
  };
}
```

## Data Transformation

### Common Transformations

#### Date Formatting

```typescript
// Ensure dates are in ISO 8601 format
const departureDate = new Date(traveloproData.departureDate).toISOString();
```

#### Amount Conversion

```typescript
// Convert string amounts to numbers
const totalAmount = parseFloat(traveloproData.totalAmount);
```

#### Passenger Count

```typescript
// Calculate total passengers
const passengers = traveloproData.passengers.length;
```

#### Route Formatting

```typescript
// Format route for display
const route = traveloproData.slices
  .map(slice => `${slice.origin.iata_code} → ${slice.destination.iata_code}`)
  .join(', ');
```

## Testing

### Test in Development

```bash
# Ensure admin backend is running
cd globalbush-travel-admin
npm run dev  # Runs on http://localhost:3000

# In another terminal, run your frontend
cd globalbush-travel
npm run dev  # Runs on http://localhost:3001 (or another port)
```

### Test API Endpoint Directly

```bash
curl -X POST http://localhost:3000/api/booking/flight \
  -H "Content-Type: application/json" \
  -H "x-api-key: your_secure_api_key_here" \
  -d '{
    "bookingReference": "TEST-001",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "+1234567890",
    "route": "NYC → LAX",
    "departureDate": "2025-12-15T10:00:00Z",
    "passengers": 2,
    "cabinClass": "Economy",
    "totalAmount": 599.99,
    "currency": "USD"
  }'
```

## Monitoring

### Log Successful Submissions

```typescript
if (result.success) {
  console.log('✅ Booking submitted:', {
    bookingReference: result.data?.bookingReference,
    timestamp: new Date().toISOString(),
  });
}
```

### Log Failed Submissions

```typescript
if (!result.success) {
  console.error('❌ Booking submission failed:', {
    error: result.error,
    details: result.details,
    bookingData: data,
    timestamp: new Date().toISOString(),
  });
  
  // Send to monitoring service (Sentry, LogRocket, etc.)
}
```

## Production Considerations

1. **API Key Security**: Store `BOOKING_API_KEY` securely and rotate regularly
2. **Rate Limiting**: Admin backend has rate limiting - handle 429 responses
3. **Idempotency**: Admin backend prevents duplicate `bookingReference` - safe to retry
4. **Async Processing**: Consider queueing bookings for async processing in high-volume scenarios
5. **Monitoring**: Set up alerts for failed booking submissions

## Troubleshooting

### "Network error: Unable to reach admin server"

- Check if admin backend is running
- Verify `ADMIN_API_URL` is correct
- Check firewall/network settings

### "Invalid Travelopro API credentials"

- Wrong endpoint or wrong API key in admin backend
- Update admin backend's `TRAVELOPRO_API_KEY`

### "Booking reference already exists"

- This booking was already submitted
- Safe to ignore (idempotent)

### "Validation failed"

- Check the `details` field in response for specific validation errors
- Ensure date formats are ISO 8601
- Ensure amounts are numbers, not strings
