// app/api/transfers/search/route.ts
import { NextResponse } from 'next/server'
import { TransferService } from '@/lib/api/transfers/transfers-services'

/**
 * Expects client payload (minimal) that includes:
 *  - pickup_location (locationCode string)
 *  - dropoff_location (locationCode string)
 *  - pickup_location_code (lat,lon)
 *  - pickup_location_type (AP/AC)
 *  - dropoff_location_code
 *  - dropoff_location_type
 *  - search_currency, journey_type, adults, children, infants
 *  - arrival_date/arrival_time & departure_date/departure_time (for airport combos)
 *  - pickup_date/pickup_time (for AC-AC)
 *
 * This route injects credentials and calls the supplier search endpoint.
 */

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // // Basic validation: locations must be selected by the user (we require location codes)
    // if (!body.pickup_location || !body.dropoff_location) {
    //   return NextResponse.json({ error: "pickup_location and dropoff_location are required (select from suggestions)" }, { status: 400 });
    // }

    // // Determine combo type
    // const pickupType = body.pickup_location_type;
    // const dropoffType = body.dropoff_location_type;

    // const isAirportCombo = ["AP"].includes(pickupType) || ["AP"].includes(dropoffType);
    // const isAcToAc = pickupType === "AC" && dropoffType === "AC";

    // // validate required dates for airport combos
    // if (isAirportCombo) {
    //   if (!body.arrival_date || !body.arrival_time || !body.departure_date || !body.departure_time) {
    //     return NextResponse.json({ error: "arrival_date/arrival_time and departure_date/departure_time are required for airport transfers" }, { status: 400 });
    //   }
    // }

    // // validate required dates for accommodation-accommodation
    // if (isAcToAc) {
    //   if (!body.pickup_date || !body.pickup_time) {
    //     return NextResponse.json({ error: "pickup_date and pickup_time are required for accommodation transfers" }, { status: 400 });
    //   }
    // }

    // // Compose supplier payload according to doc (snake_case keys)
    // const supplierPayload: any = {
    //   search_currency: body.search_currency || "USD",
    //   journey_type: body.journey_type || "OneWay",
    //   adults: body.adults ?? "1",
    //   children: body.children ?? "0",
    //   infants: body.infants ?? "0",
    //   pickup_location: body.pickup_location, // locationCode
    //   dropoff_location: body.dropoff_location,
    //   pickup_location_code: body.pickup_location_code, // lat,lon
    //   pickup_location_type: body.pickup_location_type,
    //   dropoff_location_code: body.dropoff_location_code,
    //   dropoff_location_type: body.dropoff_location_type,
    //   sorting: body.sorting,
    // };

    // if (isAirportCombo) {
    //   supplierPayload.arrival_date = body.arrival_date;
    //   supplierPayload.arrival_time = body.arrival_time;
    //   supplierPayload.departure_date = body.departure_date;
    //   supplierPayload.departure_time = body.departure_time;
    // }

    // if (isAcToAc) {
    //   supplierPayload.pickup_date = body.pickup_date;
    //   supplierPayload.pickup_time = body.pickup_time;
    //   if (body.return_pickup_date) supplierPayload.return_pickup_date = body.return_pickup_date;
    //   if (body.return_pickup_time) supplierPayload.return_pickup_time = body.return_pickup_time;
    // }

    // call the service
    const svc = new TransferService()
    console.log(body)
    const supplierResp = await svc.search(body)

    // handle supplier errors (doc shows "error" key)
    if (supplierResp?.error) {
      return NextResponse.json(
        { error: supplierResp.error, raw: supplierResp },
        { status: 400 }
      )
    }

    return NextResponse.json(supplierResp)
  } catch (err: any) {
    console.error('Transfers search error:', err)
    return NextResponse.json(
      { error: err.message || 'Internal error' },
      { status: 500 }
    )
  }
}
