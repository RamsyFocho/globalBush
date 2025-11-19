import { NextResponse } from 'next/server';

// A simple in-memory store for demonstration; replace with IndexedDB or DB later
const paymentStatusMap = new Map<string, any>();

export async function POST(req: Request) {
  try {
    const callbackPayload = await req.json();
    console.log('✅ MTN Callback Received:', callbackPayload);

    const referenceId = callbackPayload?.referenceId || callbackPayload?.id;
    const status = callbackPayload?.status;

    if (referenceId) {
      paymentStatusMap.set(referenceId, callbackPayload);
      return NextResponse.json({ success: true, message: 'Callback received' });
    }

    return NextResponse.json({ success: false, error: 'No referenceId in callback' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Export for in-memory status access (or later Prisma/IndexedDB)
export function getPaymentStatus(referenceId: string) {
  return paymentStatusMap.get(referenceId);
}
