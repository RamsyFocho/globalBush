import { BookingReqInternal } from './types'

function toSnake(obj: any): any {
  // simple shallow snake_case converter for keys (use lodash or swift implementation for deeper)
  const out: any = {}
  for (const k of Object.keys(obj)) {
    const snake = k.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
    out[snake] = obj[k]
  }
  return out
}

export class TransferService {
  private base = process.env.TRANSFERS_BASE_URL
  private userId = process.env.TRAVELPRO_API_USERID
  private password = process.env.TRAVELPRO_API_PASSWORD
  private ipAddress = process.env.TRAVELPRO_API_IPADDRESS
  private access = process.env.TRAVELPRO_API_ENVIRONMENT

  async destinationsAuto(payload: any) {
    payload = {
      user_id: this.userId,
      user_password: this.password,
      ip_address: this.ipAddress,
      access: this.access,
      ...payload,
    }
    console.log('Payload => ', payload)
    const res = await fetch(`${this.base}/destinations_auto`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return res.json()
    // return res;
  }

  async search(payload: any) {
    payload = {
      user_id: this.userId,
      user_password: this.password,
      ip_address: this.ipAddress,
      access: this.access,
      ...payload,
    }
    const res = await fetch(`${this.base}/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return res.json()
  }

  // payloadInternal is in camelCase; convert to snake_case for supplier per doc
  async book(payloadInternal: any) {
    console.log('Payload => ', payloadInternal)
    const res = await fetch(`${this.base}/transfer_booking`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadInternal),
    })
    return res.json()
  }

  async bookingDetails(confirmationId: string) {
    const res = await fetch(`${this.base}/booking_details`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: this.userId,
        user_password: this.password,
        ip_address: this.ipAddress,
        access: this.access,
        confirmation_id: confirmationId,
      }),
    })
    return res.json()
  }

  async cancel(confirmationId: string) {
    const res = await fetch(`${this.base}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: this.userId,
        user_password: this.password,
        ip_address: this.ipAddress,
        access: this.access,
        confirmation_id: confirmationId,
      }),
    })
    return res.json()
  }
}
