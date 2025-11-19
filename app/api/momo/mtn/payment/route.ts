// app/api/momo/mtn/payment/route.ts
import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { RequestToPay } from '@/lib/api/mtn/payment-mtn'

export async function POST(req: Request) {
  try {
    // Parse request body
    const body = await req.json()
    console.log('💰 Payment Request Body:', body)

    // Generate unique externalId if not provided
    const externalId = String(body.externalId || uuidv4())

    const payload = {
      amount: body.amount,
      momoNumber: body.momoNumber,
      externalId,
    }

    console.log('🟢 Initiating Payment =>', payload)

    const requestToPay = new RequestToPay()

    // Step 1️⃣ - Send the initial payment request
    const response = await requestToPay.execute(
      body.amount,
      body.momoNumber,
      externalId
    )

    console.log('✅ Payment Request Response:', response)

    // Narrow union type by checking discriminator properties
    if (!('referenceId' in response) || response.statusCode !== 202) {
      const errMsg = 'error' in response ? response.error : 'Unknown error'
      throw new Error(`Payment initiation failed: ${errMsg}`)
    }

    // Step 2️⃣ - Commented out server-side polling. We now return immediately
    // and let the client verify via status endpoint or callback.
    //
    // The original polling loop (kept here commented as requested):
    const maxAttempts = 30
    const intervalMs = 10_000 // 10 seconds
    let attempt = 0
    while (attempt < maxAttempts) {
      attempt++
      console.log(`🔁 Checking payment status (attempt ${attempt}/${maxAttempts})...`)
      const statusResponse = await requestToPay.checkPaymentStatus(response.referenceId)
      if (statusResponse.transactionStatus === 'SUCCESSFUL' || statusResponse.transactionStatus === 'SUCCESS') {
        console.log('✅ Payment successful:', statusResponse)
        return NextResponse.json({
          success: true,
          message: 'Payment confirmed successfully',
          externalId,
          transactionStatus: statusResponse.transactionStatus,
          momoResponse: statusResponse,
        }, { status: 200 })
      }
      if (statusResponse.transactionStatus === 'FAILED' || statusResponse.transactionStatus === 'REJECTED') {
        console.log('❌ Payment failed:', statusResponse)
        return NextResponse.json({
          success: false,
          message: 'Payment failed',
          externalId,
          transactionStatus: statusResponse.transactionStatus,
          momoResponse: statusResponse,
        }, { status: 400 })
      }
      await new Promise((resolve) => setTimeout(resolve, intervalMs))
    }
    console.log('⚠️ Payment status check timed out after 5 minutes.')
    return NextResponse.json({
      success: false,
      message: 'Payment pending for too long. Please check again later or contact support.',
      externalId,
      transactionStatus: 'PENDING_TIMEOUT',
    }, { status: 408 })

    // return NextResponse.json(
    //   {
    //     success: true,
    //     message: 'Payment request sent. Verify via status or callback.',
    //     externalId,
    //     referenceId: response.referenceId,
    //     initiationStatusCode: response.statusCode,
    //   },
    //   { status: 202 }
    // )
  } catch (error: any) {
    console.error('❌ Payment Error:', error.response?.data || error.message)
    return NextResponse.json(
      {
        success: false,
        error: error.response?.data || error.message,
      },
      { status: error.response?.status || 500 }
    )
  }
}
