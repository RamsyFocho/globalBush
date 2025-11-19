import { submitFlightBooking } from '@/app/actions/admin-booking-actions'
import { generateBookingData } from '@/lib/transformers/flights'
import { NextRequest, NextResponse } from 'next/server'

// Types based on your sample
interface FlightBookingInfo {
  flight_session_id: string
  fare_source_code: string
  IsPassportMandatory: string
  fareType: string
  areaCode: string
  countryCode: string
}

interface PaxDetail {
  title: string[]
  firstName: string[]
  lastName: string[]
  dob: string[]
  nationality: string[]
  passportNo: string[]
  passportIssueCountry: string[]
  passportExpiryDate: string[]
  ExtraServiceOutbound?: string[][]
  ExtraServiceInbound?: string[][]
  ExtraServiceOutbound_1?: Array<
    Array<{
      serviceId: string
      quantity: string
      segment: string
    }>
  >
  ExtraServiceInbound_1?: Array<
    Array<{
      serviceId: string
      quantity: string
      segment: string
    }>
  >
  SeatOutbound_1?: string[][]
  SeatInbound_1?: string[][]
}

interface PaxInfo {
  clientRef: string
  postCode: string
  customerEmail: string
  customerPhone: string
  bookingNote: string
  paxDetails: Array<{
    adult: PaxDetail
    child?: PaxDetail
    infant?: PaxDetail
  }>
}

interface BookingRequest {
  flightBookingInfo: FlightBookingInfo
  paxInfo: PaxInfo
}

interface ErrorResponse {
  Errors: {
    ErrorCode: string
    ErrorMessage: string
  }
}

interface BookFlightResult {
  Errors:
    | string
    | Array<{ Errors: { ErrorCode: string; ErrorMessage: string } }>
  Status: string
  Success: string | boolean
  Target: string
  TktTimeLimit: string
  UniqueID: string
}

interface BookFlightResponse {
  BookFlightResponse?: {
    BookFlightResult: BookFlightResult
  }
  Errors?: {
    ErrorCode: string
    ErrorMessage: string
  }
}

export async function POST(request: NextRequest) {
  try {
    const {
      bookingData,
      flightDetails,
    }: { bookingData: BookingRequest; flightDetails: any } =
      await request.json()

    // console.log("API PAYLOAD: ", bookingData)
    // console.log("API FLIGHT DETAILS: ", flightDetails)

    // Validate required fields
    if (!bookingData.flightBookingInfo?.flight_session_id) {
      return NextResponse.json(
        {
          Errors: {
            ErrorCode: 'FLTBOOKVAL',
            ErrorMessage: 'flight_session_id required',
          },
        } as ErrorResponse,
        { status: 400 }
      )
    }

    if (!bookingData.flightBookingInfo?.fare_source_code) {
      return NextResponse.json(
        {
          Errors: {
            ErrorCode: 'FLTBOOKVAL',
            ErrorMessage: 'fare_source_code required',
          },
        } as ErrorResponse,
        { status: 400 }
      )
    }

    // Validate passenger data
    if (
      !bookingData.paxInfo?.paxDetails ||
      bookingData.paxInfo.paxDetails.length === 0
    ) {
      return NextResponse.json(
        {
          Errors: {
            ErrorCode: 'FLTBOOKVAL',
            ErrorMessage: 'paxDetails required',
          },
        } as ErrorResponse,
        { status: 400 }
      )
    }

    // Validate contact information
    if (
      !bookingData.paxInfo.customerEmail ||
      !bookingData.paxInfo.customerPhone
    ) {
      return NextResponse.json(
        {
          Errors: {
            ErrorCode: 'FLTBOOKVAL',
            ErrorMessage: 'customerEmail and customerPhone are required',
          },
        } as ErrorResponse,
        { status: 400 }
      )
    }

    // Prepare the payload for the external API
    const payload = {
      flightBookingInfo: {
        flight_session_id: bookingData.flightBookingInfo.flight_session_id,
        fare_source_code: bookingData.flightBookingInfo.fare_source_code,
        IsPassportMandatory: bookingData.flightBookingInfo.IsPassportMandatory,
        fareType: bookingData.flightBookingInfo.fareType || 'Private',
        areaCode: bookingData.flightBookingInfo.areaCode || '237',
        countryCode: bookingData.flightBookingInfo.countryCode || 'CM',
      },
      paxInfo: {
        clientRef: bookingData.paxInfo.clientRef || `TR${Date.now()}`,
        postCode: bookingData.paxInfo.postCode || '99999',
        customerEmail: bookingData.paxInfo.customerEmail,
        customerPhone: bookingData.paxInfo.customerPhone,
        bookingNote: bookingData.paxInfo.bookingNote || 'Flight booking',
        paxDetails: bookingData.paxInfo.paxDetails.map((paxDetail) => ({
          adult: {
            title: paxDetail.adult.title,
            firstName: paxDetail.adult.firstName,
            lastName: paxDetail.adult.lastName,
            dob: paxDetail.adult.dob,
            nationality: paxDetail.adult.nationality,
            passportNo: paxDetail.adult.passportNo,
            passportIssueCountry: paxDetail.adult.passportIssueCountry,
            passportExpiryDate: paxDetail.adult.passportExpiryDate,
            ...(paxDetail.adult.ExtraServiceOutbound && {
              ExtraServiceOutbound: paxDetail.adult.ExtraServiceOutbound,
            }),
            ...(paxDetail.adult.ExtraServiceInbound && {
              ExtraServiceInbound: paxDetail.adult.ExtraServiceInbound,
            }),
            ...(paxDetail.adult.ExtraServiceOutbound_1 && {
              ExtraServiceOutbound_1: paxDetail.adult.ExtraServiceOutbound_1,
            }),
            ...(paxDetail.adult.ExtraServiceInbound_1 && {
              ExtraServiceInbound_1: paxDetail.adult.ExtraServiceInbound_1,
            }),
            ...(paxDetail.adult.SeatOutbound_1 && {
              SeatOutbound_1: paxDetail.adult.SeatOutbound_1,
            }),
            ...(paxDetail.adult.SeatInbound_1 && {
              SeatInbound_1: paxDetail.adult.SeatInbound_1,
            }),
          },
          ...(paxDetail.child && {
            child: {
              title: paxDetail.child.title,
              firstName: paxDetail.child.firstName,
              lastName: paxDetail.child.lastName,
              dob: paxDetail.child.dob,
              nationality: paxDetail.child.nationality,
              passportNo: paxDetail.child.passportNo,
              passportIssueCountry: paxDetail.child.passportIssueCountry,
              passportExpiryDate: paxDetail.child.passportExpiryDate,
              ...(paxDetail.child.ExtraServiceOutbound && {
                ExtraServiceOutbound: paxDetail.child.ExtraServiceOutbound,
              }),
              ...(paxDetail.child.ExtraServiceInbound && {
                ExtraServiceInbound: paxDetail.child.ExtraServiceInbound,
              }),
            },
          }),
          ...(paxDetail.infant && {
            infant: {
              title: paxDetail.infant.title,
              firstName: paxDetail.infant.firstName,
              lastName: paxDetail.infant.lastName,
              dob: paxDetail.infant.dob,
              nationality: paxDetail.infant.nationality,
              passportNo: paxDetail.infant.passportNo,
              passportIssueCountry: paxDetail.infant.passportIssueCountry,
              passportExpiryDate: paxDetail.infant.passportExpiryDate,
            },
          }),
        })),
      },
    }

    // console.log('PAYLOAD: ', payload)

    // Call the external flight booking API
    const externalApiResponse = await fetch(
      `${process.env.TRAVELPRO_API_BASE_URL}/booking`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    )

    // console.log("[API", externalApiResponse)

    if (!externalApiResponse.ok) {
      const errorText = await externalApiResponse.text()
      console.error('External API error:', errorText)
      console.log(externalApiResponse)

      return NextResponse.json(
        {
          Errors: {
            ErrorCode: 'EXT_API_ERROR',
            ErrorMessage: `External API returned ${externalApiResponse.status}`,
          },
        } as ErrorResponse,
        { status: externalApiResponse.status }
      )
    }

    const externalApiData: BookFlightResponse = await externalApiResponse.json()

    console.log('EXTERNAL API DATA: ', externalApiData)

    // Handle different response formats from external API
    if (externalApiData.Errors) {
      return NextResponse.json(
        {
          Errors: externalApiData.Errors,
        } as ErrorResponse,
        { status: 400 }
      )
    }

    if (externalApiData.BookFlightResponse) {
      const result = externalApiData.BookFlightResponse.BookFlightResult

      console.log('♻ [RESULT]: ', result)

      // Check if booking was successful
      if (result.Success === true || result.Success === 'true') {
        const resultData = {
          status: result.Status,
          ticketTimeLimit: result.TktTimeLimit,
          uniqueId: result.UniqueID,
          target: result.Target,
        }

        const bookingResponse = generateBookingData(
          bookingData,
          resultData,
          flightDetails
        )

        await submitFlightBooking(bookingResponse)

        return NextResponse.json({
          success: true,
          data: resultData,
          message: 'Flight booked successfully',
        })
      } else {
        // Handle booking failure
        return NextResponse.json(
          {
            success: false,
            error: result.Errors || 'Booking failed',
            details: result,
          },
          { status: 400 }
        )
      }
    }

    // Fallback for unexpected response format
    return NextResponse.json(
      {
        Errors: {
          ErrorCode: 'UNKNOWN_FORMAT',
          ErrorMessage: 'Unexpected response format from booking API',
        },
      } as ErrorResponse,
      { status: 500 }
    )
  } catch (error) {
    console.error('Flight booking error:', error)

    return NextResponse.json(
      {
        Errors: {
          ErrorCode: 'INTERNAL_ERROR',
          ErrorMessage: 'An internal server error occurred',
        },
      } as ErrorResponse,
      { status: 500 }
    )
  }
}
