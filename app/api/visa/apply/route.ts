import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import { ResultSetHeader } from 'mysql2/promise' // Import the correct type

export async function POST(request: Request) {
  let connection
  try {
    connection = await pool.getConnection()

    const { Name, MobileNumber } = await request.json()
    if (!Name || !MobileNumber) {
      return NextResponse.json(
        { error: 'Name and Mobile Number are required' },
        { status: 400 }
      )
    }

    const now = new Date()
    const CreatedBy = Name // Or get from authentication
    const ModifiedBy = Name // Or get from authentication

    // First query with proper typing
    const [visaResult] = await connection.query<ResultSetHeader>(
      'INSERT INTO Visa (Name, MobileNumber, CreatedBy, CreatedDate, ModifiedBy, ModifiedDate) VALUES (?, ?, ?, ?, ?, ?)',
      [Name, MobileNumber, CreatedBy, now, ModifiedBy, now]
    )

    // Second query
    await connection.query(
      `INSERT INTO AdminActivity (Action, Description, Link, Status, CreatedBy, CreatedOn, ModifiedBy, ModifiedOn)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'New Visa Entry',
        `${Name} submitted a new visa record.`,
        'dashboard/visa',
        'success',
        CreatedBy,
        now,
        ModifiedBy,
        now,
      ]
    )

    await connection.commit()

    return NextResponse.json(
      {
        success: true,
        message: 'Visa record created',
        recordId: visaResult.insertId, // Now properly typed
      },
      { status: 201 }
    )
  } catch (error: any) {
    if (connection) await connection.rollback()

    console.error('Database Error Details:', error)

    return NextResponse.json(
      {
        error: 'Database operation failed',
        details: process.env.NODE_ENV === 'development' ? error.message : null,
      },
      { status: 500 }
    )
  } finally {
    if (connection) connection.release()
  }
}
