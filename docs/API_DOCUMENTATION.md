# GlobalBush Travel - API Documentation

## Overview

This document provides comprehensive API documentation for the GlobalBush Travel booking system, outlining the complete flow from frontend booking submission to admin backend storage.

**Version**: 1.2.0  
**Base URL (Client)**: `http://localhost:3001`  
**Base URL (Admin)**: `http://localhost:3000`  
**Last Updated**: October 23, 2024

---

## Table of Contents

1. [System Architecture](#system-architecture)
2. [Authentication](#authentication)
3. [Booking Flow](#booking-flow)
4. [Client API Endpoints](#client-api-endpoints)
5. [Admin API Endpoints](#admin-api-endpoints)
6. [Response Formats](#response-formats)
7. [Error Handling](#error-handling)
8. [Data Models](#data-models)

---

## System Architecture

### Booking Flow
```
┌─────────────────────────────────────────────────────────────────────┐
│                         BOOKING FLOW                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  User → Travelopro API → Client Frontend → Admin Backend → Database │
│                                                                       │
│  1. User books via Travelopro                                        │
│  2. Travelopro confirms booking                                      │
│  3. Client submits to /api/bookings/<module>                        │
│  4. Client route calls admin-booking-actions                         │
│  5. Action submits to Admin Backend /api/booking/<module>           │
│  6. Admin validates, stores, and logs                                │
│  7. Admin dashboard displays booking                                 │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

### Unified Schema Architecture
```
┌─────────────────────────────────────────────────────────────────────┐
│                    UNIFIED BOOKING SCHEMA                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐             │
│  │    User     │    │   Booking   │    │   Payment   │             │
│  │             │    │             │    │             │             │
│  │ • firstName │◄───┤ • userId    │◄───┤ • bookingId │             │
│  │ • lastName  │    │ • serviceType│    │ • amount    │             │
│  │ • email     │    │ • status    │    │ • method    │             │
│  │ • phone     │    │ • reference │    │ • status    │             │
│  └─────────────┘    └─────────────┘    └─────────────┘             │
│         │                   │                                       │
│         │                   │                                       │
│         │                   ▼                                       │
│         │            ┌─────────────┐                                │
│         │            │   Service   │                                │
│         │            │   Details   │                                │
│         │            │             │                                │
│         │            │ • Flight    │                                │
│         │            │ • Hotel     │                                │
│         │            │ • CarRental │                                │
│         │            │ • Package   │                                │
│         │            │ • Transfer  │                                │
│         │            │ • Visa      │                                │
│         │            │ • Insurance │                                │
│         └────────────┴─────────────┘                                │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Authentication

### Admin Backend API

All requests to admin backend booking endpoints require authentication via API key.

**Header**: `x-api-key`  
**Value**: Your secure API key (configured in `.env.local`)

**Example**:
```http
POST /api/booking/flight HTTP/1.1
Host: localhost:3000
Content-Type: application/json
x-api-key: your_secure_api_key_here
```

### Client API

Client-side `/api/bookings/<module>` endpoints do not require authentication (they are internal server actions).

---

## Booking Flow

### Complete Booking Journey

```mermaid
sequenceDiagram
    participant User
    participant TraveloproAPI
    participant ClientFrontend
    participant ClientAPI
    participant AdminBackend
    participant Database
    participant AdminDashboard

    User->>TraveloproAPI: Book Flight/Hotel/etc
    TraveloproAPI->>ClientFrontend: Confirmation + Details
    ClientFrontend->>ClientAPI: POST /api/bookings/flight
    ClientAPI->>AdminBackend: POST /api/booking/flight
    AdminBackend->>Database: Store Booking
    AdminBackend->>Database: Update BookingIndex
    AdminBackend->>Database: Log AdminActivity
    AdminBackend->>ClientAPI: Success Response
    ClientAPI->>ClientFrontend: Confirmation
    AdminDashboard->>Database: Fetch Bookings
    Database->>AdminDashboard: Display Data
```

### Step-by-Step Flow

1. **User Books via Travelopro**
   - User completes booking form
   - Frontend calls Travelopro API
   - Travelopro processes payment and confirms booking

2. **Travelopro Confirms**
   - Returns booking reference, PNR, and full details
   - Frontend receives confirmation

3. **Client Submits to Internal API**
   - POST to `/api/bookings/<module>`
   - Transforms Travelopro data to admin format

4. **Client API Calls Server Action**
   - Server action: `submitFlightBooking()`
   - Located in: `app/actions/admin-booking-actions.ts`

5. **Action Submits to Admin Backend**
   - POST to `${ADMIN_API_URL}/api/booking/<module>`
   - Includes `x-api-key` header

6. **Admin Backend Processes**
   - Validates data with Zod
   - Stores in module-specific table
   - Updates unified BookingIndex
   - Logs to AdminActivity table
   - Returns success/error response

7. **Admin Dashboard Displays**
   - Fetches bookings using module-specific actions
   - Displays in interactive tables
   - Allows status updates and filtering

---

## Client API Endpoints

### Base URL
```
http://localhost:3001/api/bookings
```

All endpoints accept POST requests with JSON payloads and forward to admin backend.

---

### 1. Flight Bookings

#### Submit Flight Booking

```http
POST /api/bookings/flight
Content-Type: application/json
```

**Request Body**:
```json
{
  "bookingReference": "GB-FLT-20251020-001",
  "pnr": "ABC123",
  "route": "NYC → LAX",
  "departureDate": "2025-12-15T10:00:00Z",
  "passengers": 2,
  "cabinClass": "Economy",
  "totalAmount": 599.99,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED",
  "user": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  },
  "payment": {
    "amount": 599.99,
    "currency": "USD",
    "paymentMethod": "CREDIT_CARD",
    "paymentProvider": "STRIPE",
    "referenceId": "stripe_pi_123456789",
    "status": "PAID",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Flight booking payment"
  }
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "Flight booking submitted successfully",
  "data": {
    "id": "clx123abc...",
    "bookingReference": "GB-FLT-20251020-001",
    "status": "CONFIRMED",
    "createdAt": "2025-10-20T10:30:00.000Z"
  }
}
```

**Response (Error - 400)**:
```json
{
  "success": false,
  "error": "Missing required fields: bookingReference, user, payment"
}
```

#### Update Flight Payment Status

```http
PUT /api/booking/flight
Content-Type: application/json
x-api-key: your_api_key
```

**Request Body**:
```json
{
  "bookingReference": "GB-FLT-20251020-001",
  "paymentStatus": "PAID",
  "paymentMethod": "CREDIT_CARD",
  "paymentProvider": "STRIPE",
  "referenceId": "stripe_pi_123456789",
  "processedAt": "2025-10-20T10:30:00Z",
  "description": "Payment confirmed via Stripe webhook"
}
```

**Response (Success - 200)**:
```json
{
  "success": true,
  "message": "Payment status updated successfully",
  "data": {
    "id": "clx123abc...",
    "bookingReference": "GB-FLT-20251020-001",
    "status": "CONFIRMED",
    "paymentStatus": "PAID",
    "updatedAt": "2025-10-20T10:30:00.000Z"
  }
}
```

**Response (Error - 404)**:
```json
{
  "success": false,
  "error": "Booking not found"
}
```

**Response (Error - 400)**:
```json
{
  "success": false,
  "error": "Booking is not a flight booking"
}
```

**Features**:
- ✅ **Auto-Confirmation**: Booking status automatically updates to 'CONFIRMED' when payment is 'PAID'
- ✅ **Transaction Safety**: All updates happen in database transaction
- ✅ **Activity Logging**: Payment updates logged to AdminActivity
- ✅ **Validation**: Comprehensive input validation with detailed error messages

---

### 2. Hotel Bookings

#### Submit Hotel Booking

```http
POST /api/bookings/hotel
Content-Type: application/json
```

**Request Body**:
```json
{
  "bookingReference": "GB-HTL-20251020-001",
  "hotelCode": "HTL123",
  "hotelName": "Grand Hotel Paris",
  "city": "Paris",
  "country": "France",
  "checkInDate": "2025-12-20T14:00:00Z",
  "checkOutDate": "2025-12-25T11:00:00Z",
  "nights": 5,
  "totalAmount": 1250.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED",
  "user": {
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "phone": "+1234567890"
  },
  "payment": {
    "amount": 1250.00,
    "currency": "USD",
    "paymentMethod": "MTN_MOMO",
    "paymentProvider": "MTN_MOMO",
    "referenceId": "momo_123456789",
    "status": "PAID",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Hotel booking payment"
  }
}
```

**Response**: Same format as Flight Bookings

---

### 3. Car Rental Bookings

#### Submit Car Rental Booking

```http
POST /api/bookings/car-rental
Content-Type: application/json
```

**Request Body**:
```json
{
  "confirmationNumber": "GB-CAR-20251020-001",
  "sessionId": "SESSION123",
  "referenceId": "REF456",
  "carName": "Toyota Camry or Similar",
  "locations": "JFK Airport → NYC Downtown",
  "pickupDate": "2025-12-15T10:00:00Z",
  "dropoffDate": "2025-12-20T10:00:00Z",
  "days": 5,
  "totalAmount": 350.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED",
  "user": {
    "firstName": "Bob",
    "lastName": "Johnson",
    "email": "bob@example.com",
    "phone": "+1234567890"
  },
  "payment": {
    "amount": 350.00,
    "currency": "USD",
    "paymentMethod": "ORANGE_MONEY",
    "paymentProvider": "ORANGE_MONEY",
    "referenceId": "orange_123456789",
    "status": "PAID",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Car rental payment"
  }
}
```

**Response**: Same format as Flight Bookings

---

### 4. Package Bookings

#### Submit Package Booking

```http
POST /api/bookings/package
Content-Type: application/json
```

**Request Body**:
```json
{
  "bookingReference": "GB-PKG-20251020-001",
  "packageId": "PKG789",
  "packageName": "Romantic Paris Getaway",
  "destination": "Paris, France",
  "travelDates": "Dec 20 - Dec 27, 2025",
  "duration": 7,
  "travelers": 2,
  "totalAmount": 3500.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED",
  "user": {
    "firstName": "Alice",
    "lastName": "Williams",
    "email": "alice@example.com",
    "phone": "+1234567890"
  },
  "payment": {
    "amount": 3500.00,
    "currency": "USD",
    "paymentMethod": "BANK_TRANSFER",
    "paymentProvider": "BANK",
    "referenceId": "bank_123456789",
    "status": "PAID",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Package booking payment"
  }
}
```

**Response**: Same format as Flight Bookings

---

### 5. Transfer Bookings

#### Submit Transfer Booking

```http
POST /api/bookings/transfer
Content-Type: application/json
```

**Request Body**:
```json
{
  "bookingReference": "GB-TRF-20251020-001",
  "transferId": "TRF123",
  "route": "Airport → Hotel Downtown",
  "transferDate": "2025-12-15T14:00:00Z",
  "vehicleType": "Sedan",
  "passengers": 3,
  "totalAmount": 75.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED",
  "user": {
    "firstName": "Charlie",
    "lastName": "Brown",
    "email": "charlie@example.com",
    "phone": "+1234567890"
  },
  "payment": {
    "amount": 75.00,
    "currency": "USD",
    "paymentMethod": "CASH",
    "paymentProvider": "CASH",
    "referenceId": "cash_123456789",
    "status": "PAID",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Transfer booking payment"
  }
}
```

**Response**: Same format as Flight Bookings

---

### 6. Visa Applications

#### Submit Visa Application

```http
POST /api/bookings/visa
Content-Type: application/json
```

**Request Body**:
```json
{
  "applicationNumber": "GB-VSA-20251020-001",
  "visaSummary": "Tourist Visa - USA (Nigerian Passport)",
  "travelDate": "2025-12-15T00:00:00Z",
  "totalAmount": 250.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "PENDING",
  "user": {
    "firstName": "David",
    "lastName": "Lee",
    "email": "david@example.com",
    "phone": "+1234567890"
  },
  "payment": {
    "amount": 250.00,
    "currency": "USD",
    "paymentMethod": "PAYPAL",
    "paymentProvider": "PAYPAL",
    "referenceId": "paypal_123456789",
    "status": "PAID",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Visa application payment"
  }
}
```

**Response**: Same format as Flight Bookings

---

### 7. Insurance Bookings

#### Submit Insurance Booking

```http
POST /api/bookings/insurance
Content-Type: application/json
```

**Request Body**:
```json
{
  "policyNumber": "GB-INS-20251020-001",
  "policySummary": "Travel Insurance - Europe (7 days)",
  "coveragePeriod": "Dec 20 - Dec 27, 2025",
  "coverageAmount": 50000.00,
  "premiumAmount": 125.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED",
  "user": {
    "firstName": "Emma",
    "lastName": "Davis",
    "email": "emma@example.com",
    "phone": "+1234567890"
  },
  "payment": {
    "amount": 125.00,
    "currency": "USD",
    "paymentMethod": "DEBIT_CARD",
    "paymentProvider": "STRIPE",
    "referenceId": "stripe_pi_987654321",
    "status": "PAID",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Insurance premium payment"
  }
}
```

**Response**: Same format as Flight Bookings

---

## Admin API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Authentication Required
All admin API endpoints require the `x-api-key` header.

---

### Booking Endpoints

#### 1. Create Flight Booking

```http
POST /api/booking/flight
Content-Type: application/json
x-api-key: your_secure_api_key
```

**Request**: See Flight Bookings schema above

**Response (201 Created)**:
```json
{
  "success": true,
  "message": "Flight booking created successfully",
  "data": {
    "id": "clx123abc...",
    "bookingReference": "GB-FLT-20251020-001",
    "status": "CONFIRMED",
    "createdAt": "2025-10-20T10:30:00.000Z"
  }
}
```

**Response (400 Validation Error)**:
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "customerEmail": "Invalid email format",
    "totalAmount": "Amount must be positive"
  }
}
```

**Response (400 Duplicate)**:
```json
{
  "success": false,
  "error": "Booking reference already exists"
}
```

#### 2. Get Flight Bookings

```http
GET /api/booking/flight?page=1&limit=50
x-api-key: your_secure_api_key
```

**Query Parameters**:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 50)
- `bookingReference` (optional): Get specific booking

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "bookings": [
      {
        "id": "clx123...",
        "bookingReference": "GB-FLT-20251020-001",
        "pnr": "ABC123",
        "customerName": "John Doe",
        "customerEmail": "john@example.com",
        "customerPhone": "+1234567890",
        "route": "NYC → LAX",
        "departureDate": "2025-12-15T10:00:00.000Z",
        "passengers": 2,
        "cabinClass": "Economy",
        "totalAmount": "599.99",
        "currency": "USD",
        "paymentStatus": "PAID",
        "status": "CONFIRMED",
        "createdAt": "2025-10-20T10:30:00.000Z",
        "updatedAt": "2025-10-20T10:30:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 150,
      "totalPages": 3
    }
  }
}
```

#### 3. Get Travelopro Flight Details

```http
GET /api/travelopro/flight?bookingReference=GB-FLT-20251020-001
```

**Query Parameters**:
- `bookingReference` (required): Booking reference number
- `pnr` (alternative): PNR number

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    // Full Travelopro booking response
    "BookingDetails": { ... },
    "Passengers": [ ... ],
    "FlightSegments": [ ... ]
  }
}
```

**Response (404 Not Found)**:
```json
{
  "success": false,
  "error": "Booking not found in Travelopro system"
}
```

**Response (503 Service Unavailable)**:
```json
{
  "success": false,
  "error": "Travelopro API not configured"
}
```

---

### Hotel Booking Endpoints

#### Create Hotel Booking

```http
POST /api/booking/hotel
Content-Type: application/json
x-api-key: your_secure_api_key
```

**Request Body**:
```json
{
  "bookingReference": "GB-HTL-20251020-001",
  "hotelCode": "HTL123",
  "customerName": "Jane Smith",
  "customerEmail": "jane@example.com",
  "customerPhone": "+1234567890",
  "hotelName": "Grand Hotel Paris",
  "city": "Paris",
  "country": "France",
  "checkInDate": "2025-12-20T14:00:00Z",
  "checkOutDate": "2025-12-25T11:00:00Z",
  "nights": 5,
  "totalAmount": 1250.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED"
}
```

**Required Fields**:
- `bookingReference` (string, unique)
- `hotelCode` (string)
- `customerName` (string, min 2 chars)
- `customerEmail` (string, valid email)
- `customerPhone` (string, min 10 chars)
- `hotelName` (string)
- `city` (string)
- `country` (string)
- `checkInDate` (ISO 8601 datetime)
- `checkOutDate` (ISO 8601 datetime)
- `nights` (integer, positive)
- `totalAmount` (number, positive)

**Optional Fields**:
- `currency` (string, 3 chars, default: "USD")
- `paymentStatus` (enum: PENDING|PAID|REFUNDED|FAILED, default: "PENDING")
- `status` (enum: PENDING|CONFIRMED|CANCELLED|COMPLETED|FAILED, default: "CONFIRMED")

**Response**: Same format as Flight Bookings

---

### Car Rental Booking Endpoints

#### Create Car Rental Booking

```http
POST /api/booking/car-rental
Content-Type: application/json
x-api-key: your_secure_api_key
```

**Request Body**:
```json
{
  "confirmationNumber": "GB-CAR-20251020-001",
  "sessionId": "SESSION123",
  "referenceId": "REF456",
  "customerName": "Bob Johnson",
  "customerEmail": "bob@example.com",
  "customerPhone": "+1234567890",
  "carInfo": "Toyota Camry or Similar",
  "locations": "JFK Airport → NYC Downtown",
  "pickupDate": "2025-12-15T10:00:00Z",
  "dropoffDate": "2025-12-20T10:00:00Z",
  "days": 5,
  "totalAmount": 350.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED"
}
```

**Required Fields**:
- `confirmationNumber` (string, unique)
- `sessionId` (string)
- `referenceId` (string)
- `customerName` (string)
- `customerEmail` (string, valid email)
- `customerPhone` (string)
- `carInfo` (string)
- `locations` (string)
- `pickupDate` (ISO 8601 datetime)
- `dropoffDate` (ISO 8601 datetime)
- `days` (integer, positive)
- `totalAmount` (number, positive)

**Response**: Same format as Flight Bookings

---

### Package Booking Endpoints

#### Create Package Booking

```http
POST /api/booking/package
Content-Type: application/json
x-api-key: your_secure_api_key
```

**Request Body**:
```json
{
  "bookingReference": "GB-PKG-20251020-001",
  "packageId": "PKG789",
  "customerName": "Alice Williams",
  "customerEmail": "alice@example.com",
  "customerPhone": "+1234567890",
  "packageName": "Romantic Paris Getaway",
  "destination": "Paris, France",
  "travelDates": "Dec 20 - Dec 27, 2025",
  "duration": 7,
  "travelers": 2,
  "totalAmount": 3500.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED"
}
```

**Required Fields**:
- `bookingReference` (string, unique)
- `packageId` (string)
- `customerName` (string)
- `customerEmail` (string)
- `customerPhone` (string)
- `packageName` (string)
- `destination` (string)
- `travelDates` (string)
- `duration` (integer, positive)
- `travelers` (integer, positive)
- `totalAmount` (number, positive)

---

### Transfer Booking Endpoints

#### Create Transfer Booking

```http
POST /api/booking/transfer
Content-Type: application/json
x-api-key: your_secure_api_key
```

**Request Body**:
```json
{
  "bookingReference": "GB-TRF-20251020-001",
  "transferId": "TRF123",
  "customerName": "Charlie Brown",
  "customerEmail": "charlie@example.com",
  "customerPhone": "+1234567890",
  "route": "Airport → Hotel Downtown",
  "transferDate": "2025-12-15T14:00:00Z",
  "vehicleType": "Sedan",
  "passengers": 3,
  "totalAmount": 75.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED"
}
```

---

### Visa Application Endpoints

#### Create Visa Application

```http
POST /api/booking/visa
Content-Type: application/json
x-api-key: your_secure_api_key
```

**Request Body**:
```json
{
  "applicationNumber": "GB-VSA-20251020-001",
  "applicantName": "David Lee",
  "applicantEmail": "david@example.com",
  "applicantPhone": "+1234567890",
  "visaSummary": "Tourist Visa - USA (Nigerian Passport)",
  "travelDate": "2025-12-15T00:00:00Z",
  "totalAmount": 250.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "PENDING"
}
```

**Note**: Uses `applicantName`, `applicantEmail`, `applicantPhone` instead of `customerName`, etc.

---

### Insurance Booking Endpoints

#### Create Insurance Booking

```http
POST /api/booking/insurance
Content-Type: application/json
x-api-key: your_secure_api_key
```

**Request Body**:
```json
{
  "policyNumber": "GB-INS-20251020-001",
  "customerName": "Emma Davis",
  "customerEmail": "emma@example.com",
  "customerPhone": "+1234567890",
  "policySummary": "Travel Insurance - Europe (7 days)",
  "coveragePeriod": "Dec 20 - Dec 27, 2025",
  "coverageAmount": 50000.00,
  "premiumAmount": 125.00,
  "currency": "USD",
  "paymentStatus": "PAID",
  "status": "CONFIRMED"
}
```

**Note**: Uses `premiumAmount` instead of `totalAmount`

---

## Response Formats

### Standard Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

### Standard Error Response

```json
{
  "success": false,
  "error": "Human-readable error message",
  "details": {
    // Optional: Field-specific validation errors
  }
}
```

### HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET request |
| 201 | Created | Successful POST request (booking created) |
| 400 | Bad Request | Validation error or missing required fields |
| 401 | Unauthorized | Invalid or missing API key |
| 404 | Not Found | Booking not found |
| 500 | Internal Server Error | Server-side error |
| 503 | Service Unavailable | Travelopro API not configured or unreachable |

---

## Error Handling

### Validation Errors

When validation fails, the response includes field-specific error messages:

```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "customerEmail": "Invalid email format",
    "totalAmount": "Amount must be positive",
    "departureDate": "Invalid date format"
  }
}
```

### Duplicate Booking

Attempting to create a booking with an existing reference:

```json
{
  "success": false,
  "error": "Booking reference already exists"
}
```

### Network Errors

When admin backend is unreachable:

```json
{
  "success": false,
  "error": "Network error: Unable to reach admin server"
}
```

### Database Errors

Generic database errors (masked for security):

```json
{
  "success": false,
  "error": "Database error occurred"
}
```

---

## Data Models

### User Model

```typescript
interface User {
  id: string;                    // Auto-generated CUID
  firstName: string;             // User's first name
  lastName: string;              // User's last name
  email: string;                 // Unique email address
  phone: string | null;          // Optional phone number
  password: string | null;        // Optional for OAuth users
  emailVerified: boolean;        // Email verification status
  role: UserRole;                // CUSTOMER, ADMIN, AGENT, MANAGER
  status: UserStatus;            // ACTIVE, INACTIVE, SUSPENDED, PENDING_VERIFICATION
  createdAt: Date;               // Auto-generated
  updatedAt: Date;               // Auto-updated
}
```

### Payment Model

```typescript
interface Payment {
  id: string;                    // Auto-generated CUID
  userId: string | null;         // Optional - for registered users
  bookingReference: string | null; // Optional - for booking payments
  bookingType: string | null;    // FLIGHT, HOTEL, etc.
  amount: Decimal;               // Decimal(10,2)
  currency: string;              // 3-char code (default: "USD")
  paymentMethod: string;         // CREDIT_CARD, DEBIT_CARD, MTN_MOMO, etc.
  paymentProvider: string;       // STRIPE, PAYPAL, MTN_MOMO, etc.
  referenceId: string | null;   // Provider transaction ID
  status: PaymentStatus;         // PENDING, PAID, REFUNDED, FAILED
  processedAt: Date | null;     // When payment was processed
  failedAt: Date | null;        // When payment failed
  refundedAt: Date | null;      // When payment was refunded
  description: string | null;    // Payment description
  metadata: Json | null;        // Additional payment data
  createdAt: Date;               // Auto-generated
  updatedAt: Date;               // Auto-updated
}
```

### Flight Booking

```typescript
interface FlightBooking {
  id: string;                    // Auto-generated CUID
  userId: string | null;         // Optional - for registered users
  bookingReference: string;      // Unique identifier
  pnr: string | null;           // Passenger Name Record (optional)
  route: string;                 // e.g., "NYC → LAX"
  departureDate: Date;          // ISO 8601 datetime
  passengers: number;            // Positive integer
  cabinClass: string;            // e.g., "Economy", "Business"
  totalAmount: Decimal;          // Decimal(10,2)
  currency: string;              // 3-char code (default: "USD")
  paymentStatus: PaymentStatus;  // Enum
  status: BookingStatus;         // Enum
  createdAt: Date;               // Auto-generated
  updatedAt: Date;               // Auto-updated
  user: User | null;             // Related user (if registered)
}
```

### Hotel Booking

```typescript
interface HotelBooking {
  id: string;
  userId: string | null;         // Optional - for registered users
  bookingReference: string;      // Unique
  hotelCode: string;
  hotelName: string;
  city: string;
  country: string;
  checkInDate: Date;
  checkOutDate: Date;
  nights: number;                // Positive integer
  totalAmount: Decimal;
  currency: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
  user: User | null;             // Related user (if registered)
}
```

### Car Rental Booking

```typescript
interface CarRentalBooking {
  id: string;
  userId: string | null;         // Optional - for registered users
  confirmationNumber: string;    // Unique
  sessionId: string;
  referenceId: string;
  carName: string;               // e.g., "Toyota Camry"
  locations: string;             // e.g., "JFK → NYC Downtown"
  pickupDate: Date;
  dropoffDate: Date;
  days: number;                  // Positive integer
  totalAmount: Decimal;
  currency: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
  user: User | null;             // Related user (if registered)
}
```

### Package Booking

```typescript
interface HolidayPackageBooking {
  id: string;
  userId: string | null;         // Optional - for registered users
  bookingReference: string;      // Unique
  packageId: string;
  packageName: string;
  destination: string;
  travelDates: string;           // Human-readable format
  duration: number;              // Days
  travelers: number;             // Positive integer
  totalAmount: Decimal;
  currency: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
  user: User | null;             // Related user (if registered)
}
```

### Transfer Booking

```typescript
interface TransferBooking {
  id: string;
  userId: string | null;         // Optional - for registered users
  bookingReference: string;      // Unique
  transferId: string;
  route: string;
  transferDate: Date;
  vehicleType: string;
  passengers: number;
  totalAmount: Decimal;
  currency: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
  user: User | null;             // Related user (if registered)
}
```

### Visa Application

```typescript
interface VisaApplication {
  id: string;
  userId: string | null;         // Optional - for registered users
  applicationNumber: string;     // Unique
  visaSummary: string;
  travelDate: Date;
  totalAmount: Decimal;
  currency: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;         // Default: PENDING
  createdAt: Date;
  updatedAt: Date;
  user: User | null;             // Related user (if registered)
}
```

### Insurance Booking

```typescript
interface InsuranceBooking {
  id: string;
  userId: string | null;         // Optional - for registered users
  policyNumber: string;          // Unique
  policySummary: string;
  coveragePeriod: string;
  coverageAmount: Decimal;
  premiumAmount: Decimal;        // Note: premiumAmount, not totalAmount
  currency: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
  user: User | null;             // Related user (if registered)
}
```

### Booking Index (Unified Search)

```typescript
interface BookingIndex {
  id: string;
  bookingReference: string;      // Unique
  bookingType: string;           // FLIGHT, HOTEL, CAR_RENTAL, etc.
  userId: string | null;         // Optional - for registered users
  bookingSummary: string;        // Human-readable summary
  travelDate: Date | null;       // Main travel date
  totalAmount: Decimal;
  currency: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
  user: User | null;             // Related user (if registered)
}
```

### Enums

#### BookingStatus
```typescript
enum BookingStatus {
  PENDING     // Booking initiated but not confirmed
  CONFIRMED   // Booking confirmed by provider
  CANCELLED   // Booking cancelled
  COMPLETED   // Service completed
  FAILED      // Booking failed
}
```

#### PaymentStatus
```typescript
enum PaymentStatus {
  PENDING     // Payment not yet processed
  PAID        // Payment successful
  REFUNDED    // Payment refunded
  FAILED      // Payment failed
}
```

#### UserRole
```typescript
enum UserRole {
  CUSTOMER    // Regular customer
  ADMIN       // System administrator
  AGENT       // Travel agent
  MANAGER     // Manager role
}
```

#### UserStatus
```typescript
enum UserStatus {
  ACTIVE                // User is active
  INACTIVE             // User is inactive
  SUSPENDED            // User is suspended
  PENDING_VERIFICATION // User pending email verification
}
```

#### Payment Methods (String Values)
```typescript
// Payment Method Options
"CREDIT_CARD"     // Credit card payment
"DEBIT_CARD"      // Debit card payment
"MTN_MOMO"        // MTN Mobile Money
"ORANGE_MONEY"    // Orange Money
"PAYPAL"          // PayPal payment
"BANK_TRANSFER"   // Bank transfer
"CASH"            // Cash payment
"OTHER"           // Other payment method
```

#### Payment Providers (String Values)
```typescript
// Payment Provider Options
"STRIPE"          // Stripe payment processor
"PAYPAL"          // PayPal payment processor
"MTN_MOMO"        // MTN Mobile Money
"ORANGE_MONEY"    // Orange Money
"BANK"            // Bank processing
"CASH"            // Cash handling
"OTHER"           // Other payment provider
```

---

## Complete Workflow Examples

### Example 1: Flight Booking Flow

**Step 1: User Books via Travelopro**
```typescript
// Frontend calls Travelopro
const traveloproResponse = await bookFlight({
  origin: 'NYC',
  destination: 'LAX',
  passengers: 2,
  // ... other details
});
// Returns: { bookingReference, pnr, customerInfo, flightDetails }
```

**Step 2: Submit to Client API**
```typescript
// In order-ticket route after success
const response = await fetch('/api/bookings/flight', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    bookingReference: traveloproResponse.uniqueId,
    pnr: traveloproResponse.pnr,
    route: `${origin} → ${destination}`,
    departureDate: traveloproResponse.departureDate,
    passengers: traveloproResponse.passengers,
    cabinClass: traveloproResponse.cabinClass,
    totalAmount: traveloproResponse.totalAmount,
    currency: traveloproResponse.currency,
    paymentStatus: "PAID",
    status: "CONFIRMED",
    user: {
      firstName: traveloproResponse.customerInfo.firstName,
      lastName: traveloproResponse.customerInfo.lastName,
      email: traveloproResponse.customerInfo.email,
      phone: traveloproResponse.customerInfo.phone
    },
    payment: {
      amount: traveloproResponse.totalAmount,
      currency: traveloproResponse.currency,
      paymentMethod: traveloproResponse.paymentMethod,
      paymentProvider: traveloproResponse.paymentProvider,
      referenceId: traveloproResponse.paymentReference,
      status: "PAID",
      processedAt: new Date().toISOString(),
      description: "Flight booking payment"
    }
  }),
});
```

**Step 3: Client API Forwards to Admin**
```typescript
// Client route calls server action
const result = await submitFlightBooking(body);
// Action makes authenticated request to admin backend
```

**Step 4: Payment Confirmation (Optional)**
```typescript
// When payment is confirmed (via webhook or manual confirmation)
const paymentResult = await updateFlightPaymentStatus({
  bookingReference: traveloproResponse.uniqueId,
  paymentStatus: 'PAID',
  paymentMethod: 'CREDIT_CARD',
  paymentProvider: 'STRIPE',
  referenceId: 'stripe_pi_123456789',
  processedAt: new Date().toISOString(),
  description: 'Payment confirmed via Stripe webhook'
});

if (paymentResult.success) {
  console.log('✅ Payment confirmed for booking:', paymentResult.data.bookingReference);
  // Booking status automatically updated to 'CONFIRMED'
}
```

**Step 4: Admin Backend Stores**
```typescript
// Admin validates and stores
// 1. Create or find user
const user = await prisma.user.upsert({
  where: { email: data.user.email },
  update: {},
  create: {
    firstName: data.user.firstName,
    lastName: data.user.lastName,
    email: data.user.email,
    phone: data.user.phone,
    role: "CUSTOMER",
    status: "ACTIVE"
  }
});

// 2. Create payment record
const payment = await prisma.payment.create({
  data: {
    userId: user.id,
    bookingReference: data.bookingReference,
    bookingType: "FLIGHT",
    amount: data.payment.amount,
    currency: data.payment.currency,
    paymentMethod: data.payment.paymentMethod,
    paymentProvider: data.payment.paymentProvider,
    referenceId: data.payment.referenceId,
    status: data.payment.status,
    processedAt: data.payment.processedAt ? new Date(data.payment.processedAt) : null,
    description: data.payment.description
  }
});

// 3. Create booking record
const booking = await prisma.flightBooking.create({
  data: {
    userId: user.id,
    bookingReference: data.bookingReference,
    pnr: data.pnr,
    route: data.route,
    departureDate: new Date(data.departureDate),
    passengers: data.passengers,
    cabinClass: data.cabinClass,
    totalAmount: data.totalAmount,
    currency: data.currency,
    paymentStatus: data.paymentStatus,
    status: data.status
  }
});

// 4. Update booking index
await prisma.bookingIndex.create({
  data: {
    bookingReference: data.bookingReference,
    bookingType: "FLIGHT",
    userId: user.id,
    bookingSummary: `${data.route} - ${data.passengers} passengers`,
    travelDate: new Date(data.departureDate),
    totalAmount: data.totalAmount,
    currency: data.currency,
    status: data.status,
    paymentStatus: data.paymentStatus
  }
});

// 5. Log admin activity
await prisma.adminActivity.create({
  data: {
    adminEmail: "system@globalbush.com",
    activityType: "BOOKING_CREATED",
    description: `Flight booking created: ${data.bookingReference} for ${user.firstName} ${user.lastName}`,
    bookingReference: data.bookingReference
  }
});
```

**Step 5: View in Admin Dashboard**
```
Navigate to: http://localhost:3000/dashboard/bookings/flight
See: Booking appears in table with all details
Can: Search, filter, update status
```

---

### Example 2: Hotel Booking with Error Handling

```typescript
// Submit hotel booking with retry logic
async function submitHotelWithRetry(bookingData: any, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch('/api/bookings/hotel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (result.success) {
        console.log('✅ Hotel booking submitted:', result.data);
        return result;
      }

      // Don't retry validation errors
      if (response.status === 400 && result.details) {
        console.error('❌ Validation errors:', result.details);
        return result;
      }

      // Retry on server errors
      if (attempt < maxRetries) {
        console.log(`⏳ Retry attempt ${attempt}...`);
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        continue;
      }

      return result;
    } catch (error) {
      if (attempt === maxRetries) {
        return {
          success: false,
          error: 'Failed after multiple attempts',
        };
      }
    }
  }
}
```

---

### Example 3: Fetching Full Travelopro Details

```typescript
// Admin dashboard - fetch full booking details
async function viewFlightDetails(bookingReference: string) {
  const response = await fetch(
    `/api/travelopro/flight?bookingReference=${bookingReference}`
  );

  const result = await response.json();

  if (result.success) {
    // Display full Travelopro booking data
    console.log('Full booking details:', result.data);
    return result.data;
  } else {
    console.error('Failed to fetch details:', result.error);
    // Fallback to database summary data
  }
}
```

---

## Admin Dashboard Actions

### Module-Specific Actions

Each module has its own action file with consistent functions:

#### Flight Booking Actions
**File**: `app/actions/flight-booking-actions.ts`

```typescript
// Get bookings with filters
const result = await getFlightBookings({
  page: 1,
  pageSize: 50,
  status: 'CONFIRMED',
  search: 'john@example.com',
  paymentStatus: 'PAID'
});

// Update status
await updateFlightBookingStatus('booking-id', 'COMPLETED');

// Update payment status (NEW)
const paymentResult = await updateFlightPaymentStatus({
  bookingReference: 'GB-FLT-20251020-001',
  paymentStatus: 'PAID',
  paymentMethod: 'CREDIT_CARD',
  paymentProvider: 'STRIPE',
  referenceId: 'stripe_pi_123456789',
  processedAt: new Date().toISOString(),
  description: 'Payment confirmed via webhook'
});

// Update payment status
await updateFlightBookingPaymentStatus('booking-id', 'PAID');

// Get statistics
const stats = await getFlightBookingStats();
// Returns: { total, pending, confirmed, completed, cancelled, totalRevenue }
```

#### Hotel Booking Actions
**File**: `app/actions/hotel-booking-actions.ts`

```typescript
await getHotelBookings(filters);
await updateHotelBookingStatus(id, status);
await getHotelBookingStats();
```

#### Car Rental Booking Actions
**File**: `app/actions/car-rental-booking-actions.ts`

```typescript
await getCarRentalBookings(filters);
await updateCarRentalBookingStatus(id, status);
await getCarRentalBookingStats();
```

#### Package Booking Actions
**File**: `app/actions/package-booking-actions.ts`

```typescript
await getPackageBookings(filters);
await updatePackageBookingStatus(id, status);
await getPackageBookingStats();
```

#### Transfer Booking Actions
**File**: `app/actions/transfer-booking-actions.ts`

```typescript
await getTransferBookings(filters);
await updateTransferBookingStatus(id, status);
await getTransferBookingStats();
```

#### Visa Application Actions
**File**: `app/actions/visa-application-actions.ts`

```typescript
await getVisaApplications(filters);
await updateVisaApplicationStatus(id, status);
await getVisaApplicationStats();
```

#### Insurance Booking Actions
**File**: `app/actions/insurance-booking-actions.ts`

```typescript
await getInsuranceBookings(filters);
await updateInsuranceBookingStatus(id, status);
await getInsuranceBookingStats();
```

### Unified Actions (Cross-Module)
**File**: `app/actions/booking-actions.ts`

```typescript
// Search across all booking types
const result = await getAllBookings({
  page: 1,
  type: 'FLIGHT',              // Optional: filter by type
  status: 'CONFIRMED',          // Optional: filter by status
  search: 'john@example.com'    // Search across all fields
});

// Get dashboard statistics
const stats = await getDashboardStats();
// Returns: {
//   totalBookings,
//   pendingBookings,
//   confirmedBookings,
//   todayBookings,
//   totalRevenue,
//   bookingsByType: { FLIGHT: 100, HOTEL: 50, ... }
// }

// Get recent bookings
const recent = await getRecentBookings(10);
```

---

## Rate Limiting & Security

### Best Practices

1. **API Key Rotation**: Rotate `BOOKING_API_KEY` regularly
2. **HTTPS Only**: Use HTTPS in production
3. **Rate Limiting**: Implement rate limiting on admin endpoints
4. **Input Validation**: All inputs validated with Zod schemas
5. **SQL Injection**: Protected via Prisma ORM
6. **Error Messages**: Generic errors in production (no stack traces)

### Recommended Headers

```http
Content-Type: application/json
x-api-key: your_secure_api_key
x-request-id: unique-request-id        # For tracking
x-client-version: 1.0.0                 # For versioning
```

---

## Testing

### cURL Examples

#### Create Flight Booking
```bash
curl -X POST http://localhost:3000/api/booking/flight \
  -H "Content-Type: application/json" \
  -H "x-api-key: your_api_key" \
  -d '{
    "bookingReference": "TEST-FLT-001",
    "pnr": "ABC123",
    "route": "NYC → LAX",
    "departureDate": "2025-12-15T10:00:00Z",
    "passengers": 1,
    "cabinClass": "Economy",
    "totalAmount": 299.99,
    "currency": "USD",
    "paymentStatus": "PAID",
    "status": "CONFIRMED",
    "user": {
      "firstName": "Test",
      "lastName": "User",
      "email": "test@example.com",
      "phone": "+1234567890"
    },
    "payment": {
      "amount": 299.99,
      "currency": "USD",
      "paymentMethod": "CREDIT_CARD",
      "paymentProvider": "STRIPE",
      "referenceId": "stripe_pi_test123",
      "status": "PAID",
      "processedAt": "2025-10-20T10:30:00Z",
      "description": "Test flight booking payment"
    }
  }'
```

#### Get All Bookings
```bash
curl -X GET "http://localhost:3000/api/booking/flight?page=1&limit=10" \
  -H "x-api-key: your_api_key"
```

#### Search Specific Booking
```bash
curl -X GET "http://localhost:3000/api/booking/flight?bookingReference=TEST-FLT-001" \
  -H "x-api-key: your_api_key"
```

#### Update Flight Payment Status
```bash
curl -X PUT http://localhost:3000/api/booking/flight \
  -H "Content-Type: application/json" \
  -H "x-api-key: your_api_key" \
  -d '{
    "bookingReference": "TEST-FLT-001",
    "paymentStatus": "PAID",
    "paymentMethod": "CREDIT_CARD",
    "paymentProvider": "STRIPE",
    "referenceId": "stripe_pi_123456789",
    "processedAt": "2025-10-20T10:30:00Z",
    "description": "Payment confirmed via Stripe webhook"
  }'
```

### Postman Collection

Import this collection structure:

```json
{
  "info": {
    "name": "GlobalBush Travel API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "auth": {
    "type": "apikey",
    "apikey": [
      { "key": "key", "value": "x-api-key", "type": "string" },
      { "key": "value", "value": "{{API_KEY}}", "type": "string" }
    ]
  },
  "variable": [
    { "key": "BASE_URL", "value": "http://localhost:3000" },
    { "key": "API_KEY", "value": "your_api_key_here" }
  ]
}
```

---

## Environment Variables

### Client (.env.local)
```bash
# Travelopro Configuration
TRAVELOPRO_API_URL=https://api.travelopro.com
TRAVELPRO_API_USERID=your_user_id
TRAVELPRO_API_PASSWORD=your_password
TRAVELPRO_API_IPADDRESS=your_ip
TRAVELPRO_API_ENVIRONMENT=Test

# Admin Backend Connection
ADMIN_API_URL=http://localhost:3000
BOOKING_API_KEY=your_secure_api_key

# Application
BASE_URL=http://localhost:3001
```

### Admin (.env.local)
```bash
# Database
DATABASE_URL="mysql://root:admin@localhost:3306/globalbush"

# Travelopro Configuration
TRAVELOPRO_API_URL=https://api.travelopro.com
TRAVELPRO_API_USERID=your_user_id
TRAVELPRO_API_PASSWORD=your_password
TRAVELPRO_API_IPADDRESS=your_ip
TRAVELPRO_API_ENVIRONMENT=Test

# Security
BOOKING_API_KEY=your_secure_api_key
```

---

## Database Schema Summary

### Core Tables (Unified Schema)

1. **User** - Centralized customer/user information
2. **Payment** - Universal payment tracking for all booking types
3. **Booking** - Central booking record with polymorphic service relations
4. **Flight** - Flight-specific details (linked to Booking)
5. **Hotel** - Hotel-specific details (linked to Booking)
6. **CarRental** - Car rental details (linked to Booking)
7. **Package** - Package details (linked to Booking)
8. **Transfer** - Transfer details (linked to Booking)
9. **Visa** - Visa application details (linked to Booking)
10. **Insurance** - Insurance policy details (linked to Booking)
11. **AdminActivity** - Admin action logging
12. **EmailHistory** - Email communication tracking

### Key Schema Features

- **Unified Booking Model**: Single `Booking` table with polymorphic service relations
- **User Centralization**: All customer data stored in `User` table
- **Payment Integration**: Direct 1:1 relation between `Booking` and `Payment`
- **Service Details**: Each service type has its own detail table
- **Data Integrity**: Foreign key constraints ensure referential integrity
- **Flexible Relations**: `serviceType` field determines which service detail is linked
- **Booking Reference**: Unique identifier across all booking types

### Indexes

**Booking table** has indexes on:
- `userId` (for user relations)
- `bookingReference` (unique)
- `serviceType` (for filtering by booking type)
- `status` (for status filtering)
- `createdAt` (for date-based queries)

**User table** has indexes on:
- `email` (unique)
- `role` (for role-based filtering)
- `status` (for user status filtering)

**Payment table** has indexes on:
- `bookingId` (unique, for booking relations)
- `status` (for payment status filtering)
- `paymentMethod` (for payment method filtering)
- `referenceId` (for provider transaction lookup)

**Service detail tables** (Flight, Hotel, etc.) have indexes on:
- Primary identifier (pnr, hotelCode, confirmationNumber, etc.)
- Primary date field (departureDate, checkInDate, etc.)
- `bookingReference` (unique, for cross-referencing)

### Unified Schema Benefits

1. **Single Query Access**: Fetch all booking data (user, payment, service details) in one query
2. **Consistent Relations**: All bookings follow the same relationship pattern
3. **Type Safety**: Polymorphic relations with proper TypeScript support
4. **Scalable Design**: Easy to add new service types without schema changes
5. **Data Integrity**: Foreign key constraints prevent orphaned records
6. **Performance**: Optimized indexes for common query patterns

### Example: Complete Booking Query

```typescript
// Get flight booking with all related data
const booking = await prisma.booking.findUnique({
  where: { bookingReference: 'GB-FLT-001' },
  include: {
    user: true,        // Customer information
    payment: true,     // Payment details
    flight: true,      // Flight-specific details
  }
});

// Result includes:
// - booking.id, bookingReference, serviceType, status, createdAt
// - user.firstName, lastName, email, phone
// - payment.amount, currency, paymentMethod, status
// - flight.pnr, route, departureDate, passengers, cabinClass
```

---

## Monitoring & Logging

### Admin Activity Logging

All booking creations and status updates are logged to `AdminActivity` table:

```typescript
{
  id: "clx...",
  adminEmail: "system@globalbush.com",
  activityType: "BOOKING_CREATED",
  description: "Flight booking created: GB-FLT-001 for John Doe",
  bookingReference: "GB-FLT-001",
  metadata: null,
  createdAt: "2025-10-20T10:30:00Z"
}
```

### Activity Types

- `BOOKING_CREATED` - New booking created
- `STATUS_UPDATE` - Booking status changed
- `PAYMENT_STATUS_UPDATE` - Payment status changed
- `EMAIL_SENT` - Confirmation email sent

---

## Troubleshooting

### Common Issues

#### "Booking reference already exists"
- **Cause**: Duplicate submission
- **Solution**: Check if booking was already created; safe to ignore if duplicate

#### "Validation failed"
- **Cause**: Invalid data format
- **Solution**: Check `details` field for specific field errors

#### "Network error: Unable to reach admin server"
- **Cause**: Admin backend not running or wrong URL
- **Solution**: Verify `ADMIN_API_URL` and ensure admin backend is running

#### "Travelopro API not configured"
- **Cause**: Missing Travelopro credentials
- **Solution**: Set all `TRAVELPRO_API_*` environment variables

---

## API Versioning

### Current Version: v1

Future versions will be accessible via:
```
/api/v2/booking/<module>
```

Breaking changes will be communicated via:
1. API version headers
2. Deprecation warnings
3. Migration guides

---

## Support

For API support and questions:
- **Email**: dev@globalbush.com
- **Documentation**: `/docs/API_DOCUMENTATION.md`
- **Issue Tracker**: GitHub Issues

---

**Document Version**: 1.1.0  
**Last Updated**: December 20, 2024  
**Status**: Production Ready ✅

