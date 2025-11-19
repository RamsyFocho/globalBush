// app/api/mtn/callback/route.ts
import { NextResponse } from 'next/server'
// import { markCompleted, removeJob } from '@/lib/queue'

export async function POST(req: Request) {
  const body = await req.json()
  console.log('MTN Callback body:', body)

  // MTN specification varies, but typically you'll have referenceId or x-reference-id header.
  // Accept both possibilities:
  const referenceId = body.referenceId || body['referenceId'] || body.externalId || body.transactionReference || (req.headers.get('x-reference-id') || null)

  const status = body.status || body.transactionStatus || body.result || null

  if (!referenceId) {
    return NextResponse.json({ success: false, error: 'Missing reference id' }, { status: 400 })
  }

  // Update queue / job
  try {
    // await markCompleted(referenceId, status || 'unknown', body)
    // await removeJob(referenceId)
    // Persist to DB here - store status and details; then notify user if needed
    console.log('Callback processed for', referenceId, status)
    return NextResponse.json({ success: true, referenceId, status })
  } catch (err: any) {
    console.error('callback error', err)
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
