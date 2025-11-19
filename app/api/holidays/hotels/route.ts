// app/api/hotels/route.ts
import { NextResponse } from 'next/server'
import { getTravelService } from '@/lib/api/activity/instance'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    // const required = [
    //   'user_id',
    //   'user_password',
    //   'access',
    //   'ip_address',
    //   'from',
    //   'to',
    // ]
    // for (const f of required) {
    //   if (body[f] === undefined || body[f] === null)
    //     return NextResponse.json({ error: `${f} is required` }, { status: 400 })
    // }

    // from/to must be numbers
    const from = Number(body.from)
    const to = Number(body.to)
    if (
      !Number.isInteger(from) ||
      !Number.isInteger(to) ||
      from < 1 ||
      to < from
    ) {
      return NextResponse.json(
        { error: "Invalid 'from'/'to' range" },
        { status: 400 }
      )
    }

    const svc = getTravelService()
    const data = await svc.hotels({ ...body, from, to })
    return NextResponse.json(data, { status: 200 })
  } catch (err: any) {
    const status = err.status || 500
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status }
    )
  }
}
