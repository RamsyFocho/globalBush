import { NextResponse } from 'next/server';
import { RequestToPay } from '@/lib/api/mtn/payment-mtn';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, momoNumber } = body;

    const rtp = new RequestToPay();
    const result = await rtp.execute(amount, momoNumber);

    if ('referenceId' in result) {
      return NextResponse.json({
        success: true,
        message: 'Payment request sent. Awaiting confirmation via callback.',
        referenceId: result.referenceId,
        externalId: result.externalId,
      });
    } else {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 });
    }
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
