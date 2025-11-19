import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise'

export async function POST(request: Request) {
  let connection

  try {
    console.log('Flight booking API called')
    connection = await pool.getConnection()
    console.log('Successfully connected to MySQL database')

    const {
      traveller,
      selectedAddOns,
      selectedHotel,
      flightId,
      totalAmount,
      payment,
    } = await request.json()

    console.log('Received booking data:', {
      traveller: traveller?.firstName + ' ' + traveller?.lastName,
      selectedAddOns,
      selectedHotel,
      flightId,
      totalAmount,
      paymentMethod: payment?.method,
    })

    // Validate required data
    if (
      !traveller ||
      !traveller.email ||
      !traveller.firstName ||
      !traveller.lastName
    ) {
      console.log('Validation failed: Missing traveller information')
      return NextResponse.json(
        { error: 'Traveller information is required' },
        { status: 400 }
      )
    }

    // Validate flight_id exists before starting transaction
    if (flightId) {
      console.log('Validating flight ID:', flightId)
      const [flightCheck] = await connection.query<RowDataPacket[]>(
        'SELECT id FROM flight_details WHERE id = ?',
        [flightId]
      )

      if (flightCheck.length === 0) {
        console.log('Flight ID not found:', flightId)
        return NextResponse.json(
          { error: `Flight with ID ${flightId} does not exist` },
          { status: 400 }
        )
      }
      console.log('Flight ID validated successfully')
    }

    await connection.beginTransaction()
    console.log('Starting database transaction...')

    const now = new Date()
    const CreatedBy = `${traveller.firstName} ${traveller.lastName}`
    const ModifiedBy = CreatedBy

    // 1. Insert traveller data
    console.log('Inserting traveller data...')
    const [travellerResult] = await connection.query<ResultSetHeader>(
      `INSERT INTO travellers (
        first_name, last_name, date_of_birth, nationality, gender, 
        country_code, phone, email, passport_number, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        traveller.firstName,
        traveller.lastName,
        traveller.dateOfBirth,
        traveller.nationality,
        traveller.gender,
        traveller.countryCode,
        traveller.phone,
        traveller.email,
        traveller.passportNumber,
        now,
      ]
    )

    const travellerId = travellerResult.insertId
    console.log('Traveller inserted with ID:', travellerId)

    // 2. Insert add-ons if any selected
    const addOnsConfig = [
      { id: 'hotel', name: 'Hotel Reservation', price: 200 },
      { id: 'whatsapp', name: 'WhatsApp Ticket Delivery', price: 5 },
      { id: 'reminder', name: 'Flight Reminder Service', price: 3 },
      { id: 'meal', name: 'Special Meal', price: 25 },
      { id: 'insurance', name: 'Insurance charge', price: 15 },
    ]

    if (selectedAddOns && selectedAddOns.length > 0) {
      console.log('Inserting add-ons:', selectedAddOns)
      for (const addonId of selectedAddOns) {
        const addon = addOnsConfig.find((a) => a.id === addonId)
        if (addon) {
          await connection.query(
            `INSERT INTO add_ons (traveller_id, addon_type, price, created_at)
             VALUES (?, ?, ?, ?)`,
            [travellerId, addon.name, addon.price, now]
          )
          console.log(`Add-on inserted: ${addon.name}`)
        }
      }
    }

    // 3. Insert hotel reservation if hotel add-on is selected
    if (selectedAddOns?.includes('hotel') && selectedHotel) {
      console.log('Inserting hotel reservation:', selectedHotel)
      await connection.query(
        `INSERT INTO hotel_reservations (traveller_id, hotel_name, created_at)
         VALUES (?, ?, ?)`,
        [travellerId, selectedHotel, now]
      )
    }

    // 4. Generate booking reference
    const bookingReference = `GB${Date.now()}${Math.random()
      .toString(36)
      .substr(2, 4)
      .toUpperCase()}`
    console.log('Generated booking reference:', bookingReference)

    // 5. Insert payment data
    console.log('Inserting payment data...')
    await connection.query(
      `INSERT INTO payments (
        traveller_id, method, account_or_phone, total_amount, 
        booking_reference, booking_date, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        travellerId,
        payment?.method || 'Credit Card',
        payment?.accountOrPhone || '',
        totalAmount,
        bookingReference,
        now.toISOString().split('T')[0],
        now,
      ]
    )

    // 6. Insert booking summary (only if flightId is provided and valid)
    if (flightId) {
      console.log('Inserting booking summary...')
      await connection.query(
        `INSERT INTO booking_summary (traveller_id, flight_id, total_price, created_at)
         VALUES (?, ?, ?, ?)`,
        [travellerId, flightId, totalAmount, now]
      )
    } else {
      console.log('Skipping booking summary - no valid flight ID provided')
    }

    // 7. Insert admin activity log
    console.log('Inserting admin activity log...')
    await connection.query(
      `INSERT INTO AdminActivity (Action, Description, Link, Status, CreatedBy, CreatedOn, ModifiedBy, ModifiedOn)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'New Flight Booking',
        `${CreatedBy} completed a flight booking with reference ${bookingReference}.`,
        'dashboard/bookings',
        'success',
        CreatedBy,
        now,
        ModifiedBy,
        now,
      ]
    )

    await connection.commit()
    console.log('Transaction committed successfully')

    return NextResponse.json(
      {
        success: true,
        message: 'Flight booking saved successfully',
        data: {
          travellerId,
          bookingReference,
          totalAmount,
          bookingDate: now.toISOString().split('T')[0],
        },
      },
      { status: 201 }
    )
  } catch (error: any) {
    if (connection) {
      await connection.rollback()
      console.log('Transaction rolled back due to error')
    }

    console.error('Flight Booking API Error:', error.message)
    console.error('Full error:', error)

    // Return more specific error messages
    let errorMessage = 'Failed to save flight booking data'
    let statusCode = 500

    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      errorMessage = 'Invalid flight reference. Please select a valid flight.'
      statusCode = 400
    } else if (error.code === 'ER_DUP_ENTRY') {
      errorMessage = 'Duplicate entry detected. Please try again.'
      statusCode = 409
    }

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        details: process.env.NODE_ENV === 'development' ? error.message : null,
      },
      { status: statusCode }
    )
  } finally {
    if (connection) {
      connection.release()
      console.log('Database connection released')
    }
  }
}

// GET method remains the same
export async function GET(request: Request) {
  let connection
  try {
    connection = await pool.getConnection()
    const { searchParams } = new URL(request.url)
    const travellerId = searchParams.get('travellerId')
    const bookingReference = searchParams.get('bookingReference')

    if (!travellerId && !bookingReference) {
      return NextResponse.json(
        { error: 'Traveller ID or booking reference is required' },
        { status: 400 }
      )
    }

    let query = `
      SELECT 
        t.*,
        p.booking_reference,
        p.total_amount,
        p.method as payment_method,
        p.booking_date,
        bs.total_price,
        fd.flight_number,
        fd.departure,
        fd.arrival
      FROM travellers t
      LEFT JOIN payments p ON t.id = p.traveller_id
      LEFT JOIN booking_summary bs ON t.id = bs.traveller_id
      LEFT JOIN flight_details fd ON bs.flight_id = fd.id
      WHERE 1=1
    `

    const params: any[] = []

    if (travellerId) {
      query += ' AND t.id = ?'
      params.push(travellerId)
    } else if (bookingReference) {
      query += ' AND p.booking_reference = ?'
      params.push(bookingReference)
    }

    const [result] = await connection.query(query, params)

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error: any) {
    console.error('Get booking error:', error)
    return NextResponse.json(
      {
        error: 'Failed to retrieve booking data',
        details: process.env.NODE_ENV === 'development' ? error.message : null,
      },
      { status: 500 }
    )
  } finally {
    if (connection) connection.release()
  }
}
