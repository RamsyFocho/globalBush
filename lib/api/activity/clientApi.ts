// lib/api/clientApi.ts
async function callInternal(path: string, body?: any) {
  const res = await fetch(`/api/holidays/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  const text = await res.text()
  let json
  try { 
    json = text ? JSON.parse(text) : {}
  } catch {
    json = { raw: text }
  }

  if (!res.ok)
    throw new Error(
      json.error || json.message || `Request failed (${res.status})`
    )
  return json
}

export const clientApi = {
  cities: () => callInternal('cities'),
  currencies: (payload: any) => callInternal('currencies', payload),
  languages: (payload: any) => callInternal('languages', payload),
  hotels: (payload: any) => callInternal('hotels', payload),
  search: (payload: any) => callInternal('search', payload),
  details: (payload: any) => callInternal('details', payload),
  booking: (payload: any) => callInternal('booking', payload),
  cancel: (payload: any) => callInternal('cancel', payload),
  bookingDetails: (payload: any) => callInternal('booking-details', payload),
}
