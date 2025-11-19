// lib/travelnext/service.ts
/**
 * TravelService
 * No caching - all requests are fresh
 */

const BASE_URL = process.env.ACTIVITY_BASE_URL;

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 10_000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });

    const text = await res.text();
    let json;
    try { json = text ? JSON.parse(text) : {}; } catch { json = { raw: text }; }

    if (!res.ok) {
      const msg = (json && (json.error || json.message)) || `HTTP ${res.status}`;
      const err: any = new Error(msg);
      err.status = res.status;
      err.body = json;
      throw err;
    }
    return json;
  } catch (err: any) {
    if ((err as any).name === "AbortError") {
      const e: any = new Error("Request timed out");
      e.status = 504;
      throw e;
    }
    throw err;
  } finally {
    clearTimeout(id);
  }
}

export class TravelService {
  private userId = process.env.TRAVELPRO_API_USERID;
  private password = process.env.TRAVELPRO_API_PASSWORD;
  private ipAddress = process.env.TRAVELPRO_API_IPADDRESS;
  private access = process.env.TRAVELPRO_API_ENVIRONMENT;

  constructor(private baseUrl = BASE_URL, private defaultTimeout = 12_000) { }

  public async callExternal(endpoint: string, payload: object, isPayloadNeeded: boolean, isCredNeeded: boolean, timeoutMs?: number) {
    const url = `${this.baseUrl}/${endpoint}`;
    console.log("Calling external endpoint:", endpoint);
    console.log("Payload:", payload);
    
    if (isPayloadNeeded && isCredNeeded) {
      console.log("With credentials and payload");
      return fetchWithTimeout(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: this.userId,
          user_password: this.password,
          ip_address: this.ipAddress,
          access: this.access,
          ...payload
        }),
      }, timeoutMs ?? this.defaultTimeout);
    } else if (isPayloadNeeded && !isCredNeeded) {
      console.log("With payload only (no credentials)");
      return fetchWithTimeout(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }, timeoutMs ?? this.defaultTimeout);
    } else {
      console.log("With credentials only (no additional payload)");
      return fetchWithTimeout(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: this.userId,
          user_password: this.password,
          ip_address: this.ipAddress,
          access: this.access
        }),
      }, timeoutMs ?? this.defaultTimeout);
    }
  }

  /**
   * Get cities - no caching, always fresh request
   */
  async cities(payload: any = {}) {
    try {
      console.log("Fetching cities with payload:", payload);
      
      // Call external cities endpoint
      const data = await this.callExternal("cities", payload, false,true);
      console.log("Cities API response:", data);

      // Normalize response - handle different response formats
      let normalized: any[] = [];
      
      if (Array.isArray(data)) {
        normalized = data;
      } else if (Array.isArray(data?.cities)) {
        normalized = data.cities;
      } else if (data?.cities && typeof data.cities === 'object') {
        // If cities is an object, convert to array
        normalized = Object.values(data.cities);
      } else if (data?.data && Array.isArray(data.data)) {
        normalized = data.data;
      } else {
        console.warn("Unexpected cities response format:", data);
        normalized = [];
      }

      console.log(`Found ${normalized.length} cities`);
      return normalized;
    } catch (error) {
      console.error("Error fetching cities:", error);
      throw error;
    }
  }

  async search(payload: any) {
    if (!payload.currency) throw Object.assign(new Error("currency is required"), { status: 400 });
    if (!payload.paxes) throw Object.assign(new Error("paxes is required"), { status: 400 });
    if (!(payload.city_code || payload.hotel_code || payload.geo_code)) {
      throw Object.assign(new Error("At least one of city_code, hotel_code, or geo_code is required"), { status: 400 });
    }
    return this.callExternal("search", payload, true, true, 15_000);
  }
  async bookingDetails(payload: any) {
    console.log("payload in the booking detail method", payload);
    if (!payload.confirmation_id) throw Object.assign(new Error("confirmation_id is required"), { status: 400 });
    return this.callExternal("booking_details", payload, true, true, 15_000);
  }

  async details(payload: any) {
    const { session_id, activity_code, option_code } = payload;
    if (!session_id || !activity_code || !option_code) {
      throw Object.assign(new Error("session_id, activity_code and option_code are required"), { status: 400 });
    }
    console.log("In the travel Service, payload =>> ", payload);
    const result = await this.callExternal("details", payload, true, false);
    console.log("Result =>> ", result);
    return result;
  }

  async booking(payload: any) {
    if (!payload.session_id) throw Object.assign(new Error("session_id is required"), { status: 400 });
    if (!payload.lead_passanger) throw Object.assign(new Error("lead_passanger is required"), { status: 400 });
    if (!Array.isArray(payload.activities) || payload.activities.length === 0) {
      throw Object.assign(new Error("activities array is required"), { status: 400 });
    }
    return this.callExternal("activity_booking", payload, true, false, 20_000);
  }

  async cancel(payload: any) {
    console.log("payload in the cancel method", payload);

    if (!payload.confirmation_id) throw Object.assign(new Error("confirmation_id is required"), { status: 400 });
    return this.callExternal("cancel", payload, true, false);
  }

 
}

export default TravelService;