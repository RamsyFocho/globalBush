// app/api/search/route.ts
import { NextResponse } from 'next/server'
import { getTravelService } from '@/lib/api/activity/instance'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    console.log("Seach body", body);
    const payload = {
      city_code:body.cities.code,
      from_date : body.from_date,
      to_date: body.to_date,
      paxes : body.paxes,
      currency :body.currency
    }
    
    // delegate heavy validation to service.search
    const svc = getTravelService()
    const data = await svc.search(payload)
    return NextResponse.json(data, { status: 200 })
  } catch (err: any) {
    const status = err.status || 500
    return NextResponse.json(
      { error: err.message || 'Internal Server Error' },
      { status }
    )
  }
}
