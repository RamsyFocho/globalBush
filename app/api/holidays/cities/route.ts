// app/api/transfers/destinations/route.ts
import { NextResponse } from "next/server";
import { getTravelService } from "@/lib/api/activity/instance"; // adjust import to your instance getter
import { generateCityStructuredData } from "@/lib/seo/structuredData";

type Destination = {
  id: number;
  countryCode:string;
  // longitude: string;
  // latitude: string;
  country?: string;
  name?: string;
  place?: string;
  code?: string;
  type?: string; // AP or AC
};

function matchesQuery(item: Destination, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return false;
  return (
    (item.name && item.name.toLowerCase().includes(s)) ||
    (item.country && item.country.toLowerCase().includes(s)) ||
    (item.countryCode && item.countryCode.toLowerCase().includes(s)) ||
    (item.code && item.code.toLowerCase().includes(s))
  );
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const q = (url.searchParams.get("q") || "").trim();
    const typeFilter = (url.searchParams.get("type") || "").toUpperCase(); // "AP" | "AC" | ""
    const limit = Math.max(1, Math.min(50, Number(url.searchParams.get("limit") || "10")));
    const format = (url.searchParams.get("format") || "").toLowerCase();

    

    const svc = getTravelService();
    const all: Destination[] = await svc.cities(); // returns normalized array

    // If JSON-LD structured data is requested
    if (format === 'jsonld') {
      const siteUrl = process.env.NEXT_PUBLIC_BASE_URL|| 'https://globalbush.com';
      const jsonld = all.slice(0, limit).map((city) =>
        generateCityStructuredData({
          name: city.name || city.place || 'City',
          description: `${city.name || city.place || 'City'} travel destination in ${city.country || ''}`.trim(),
          image: `${siteUrl}/images/cities/${(city.code || city.name || 'city').toString().toLowerCase().replace(/\s+/g, '-')}.jpg`,
          url: `${siteUrl}/packages/cities/${(city.code || city.name || 'city').toString().toLowerCase().replace(/\s+/g, '-')}`,
          country: {
            name: city.country || '',
            url: `${siteUrl}/packages/countries/${(city.countryCode || '').toLowerCase()}`,
          },
        })
      );
      return NextResponse.json(jsonld, { status: 200 });
    }

    if (!q || q.length < 1) {
      return NextResponse.json(all, { status: 200 });
    }
    
    // let results = all.filter((it) => matchesQuery(it, q));

    // if (typeFilter) {
    //   results = results.filter((r) => (r.type || "").toUpperCase() === typeFilter);
    // }

    // // sort by relevance: place startsWith or city startsWith first
    // results.sort((a, b) => {
    //   const qa = q.toLowerCase();
    //   const score = (it: Destination) => {
    //     const p = (it.place || "").toLowerCase();
    //     const c = (it.city || "").toLowerCase();
    //     if (p.startsWith(qa)) return 0;
    //     if (c.startsWith(qa)) return 1;
    //     if (p.includes(qa)) return 2;
    //     if (c.includes(qa)) return 3;
    //     return 4;
    //   };
    //   return score(a) - score(b);
    // });

    // return NextResponse.json(results.slice(0, limit));
  } catch (err: any) {
    console.error("Destinations route error:", err);
    const status = err?.status || 500;
    return NextResponse.json({ error: err?.message || "Internal Server Error" }, { status });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
     console.log("body sent =>", body);
    // const q = (body.q || body.destination || "").trim();
    // const typeFilter = (body.type || "").toUpperCase();
    // const limit = Math.max(1, Math.min(50, Number(body.limit || 10)));

    
    const svc = getTravelService();
    const all: Destination[] = await svc.cities();
    return NextResponse.json(all, { status: 200 });
    // if (!q || q.length < 1) {
    //   // return all cities (maybe with a safe default limit, e.g. 50)
    //   // const limited = all.slice(0, limit);
    // }
    
    // let results = all.filter((it) => matchesQuery(it, q));
    // if (typeFilter) results = results.filter((r) => (r.type || "").toUpperCase() === typeFilter);

    // results.sort((a, b) => {
    //   const qa = q.toLowerCase();
    //   const score = (it: Destination) => {
    //     const p = (it.place || "").toLowerCase();
    //     const c = (it.city || "").toLowerCase();
    //     if (p.startsWith(qa)) return 0;
    //     if (c.startsWith(qa)) return 1;
    //     if (p.includes(qa)) return 2;
    //     if (c.includes(qa)) return 3;
    //     return 4;
    //   };
    //   return score(a) - score(b);
    // });
    // console.log("Results =>",results);
    
    // return NextResponse.json(results);
  } catch (err: any) {
    console.error("Destinations POST error:", err);
    const status = err?.status || 500;
    return NextResponse.json({ error: err?.message || "Internal Server Error" }, { status });
  }
}
