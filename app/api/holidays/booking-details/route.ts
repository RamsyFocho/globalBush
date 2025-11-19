// app/api/booking-details/route.ts
import { NextResponse } from 'next/server'
import { getTravelService } from '@/lib/api/activity/instance'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    // const required = [
    //   // 'user_id',
    //   // 'user_password',
    //   // 'access',
    //   // 'ip_address',
    //   'confirmation_id',
    // ]
    console.log("Body/payload ",body)
    const payload ={
      confirmation_id : body
    }
    // for (const f of required) {
    //   if (!body[f])
    //     return NextResponse.json({ error: `${f} is required` }, { status: 400 })
    // }
    const svc = getTravelService()
    const data = await svc.bookingDetails(payload)
    console.log(data)
    if(data.error){
      const status = 400
      return NextResponse.json(
        { error: data.error },
        { status }
      )
    }
    return NextResponse.json(data, { status: 200 })
  } catch (err: any) {
    const status = err.status || 500
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status }
    )
  }
}
