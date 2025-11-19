import { NextResponse } from 'next/server';
import { getPaymentStatus } from '@/app/api/test/mtn/callback/route';
import { RequestToPay } from '@/lib/api/mtn/payment-mtn';

export async function GET(req: Request, ctx: { params: Promise<{ referenceId: string }> }) {
  const { referenceId } = await ctx.params;
  console.log("referenceId in status route ", referenceId);

  if (!referenceId) {
    return NextResponse.json({ success: false, error: 'referenceId is required' }, { status: 400 });
  }

  // Check if callback already updated status
  const callbackData = getPaymentStatus(referenceId);
  if (callbackData) {
    return NextResponse.json({ success: true, status: callbackData.status, callbackData });
  }

  // Fallback: check MTN API directly
  const rtp = new RequestToPay();
  const status = await rtp.checkPaymentStatus(referenceId);

  if ('transactionStatus' in status) {
    return NextResponse.json({ success: true, status: status.transactionStatus, transactionDetails: status.transactionDetails });
  }

  return NextResponse.json({ success: false, error: status.error || 'Unable to fetch status' }, { status: 500 });
}
