// Type for full hotel search payload (matches API doc)
export interface HotelSearchPayload {
  // user_id: string;
  // user_password: string;
  // access: string;
  // ip_address: string;
  checkin: string
  checkout: string
  city_name: string
  country_name: string
  occupancy: Array<{
    room_no: number
    adult: number
    child: number
    child_age: number[]
  }>
  requiredCurrency: string
}

// Type for hotel API response (partial, extend as needed)
export interface HotelSearchApiResponse {
  status: {
    sessionId: string
    moreResults: boolean
    nextToken: string
    totalResults: number
  }
  itineraries: any[]
}
// New: Search hotels with full payload (API doc format)

// Hotel service for free/mock hotel API integration
export interface Hotel {
  id: string
  name: string
  address: string
  city: string
  country: string
  rating: number
  price: number
  currency: string
  images: string[]
  amenities: string[]
  description: string
  reviews: {
    count: number
    average: number
  }
  coordinates: {
    lat: number
    lng: number
  }
}

export interface HotelSearchParams {
  destination: string
  checkIn: string
  checkOut: string
  rooms: number
  guests: number
  priceRange?: [number, number]
  rating?: number
}
export interface CitySuggestion {
  id: number
  city_name: string
  country_name: string
  latitude?: string
  longitude?: string
}
export interface PaxDetails {
  room_no: number
  adult?: {
    title: string[]
    firstName: string[]
    lastName: string[]
  }
  child?: {
    title: string[]
    firstName: string[]
    lastName: string[]
  }
}
export interface HotelBookingRequest {
  sessionId: string
  productId: string
  tokenId: string
  rateBasisId: string
  clientRef: string
  customerEmail: string
  customerPhone: string
  bookingNote: string
  paxDetails: PaxDetails[]
}
export interface HotelBookingResponse {
  status: string
  supplierConfirmationNum: string
  referenceNum: number
  clientRefNum: string
  productId: string
  roomBookDetails: {
    hotelId: string
    checkIn: string
    checkOut: string
    days: number
    currency: string
    NetPrice: string
    fareType: string
    cancellationPolicy: string
    customerEmail: string
    customerPhone: string
    rooms: {
      name: string
      description: string
      boardType: string
      paxDetails: {
        name: string[]
      }
    }[]
  }
  error: string
}
class HotelService {
  private baseUrl = process.env.HOTEL_API_URL
  private userId = process.env.TRAVELPRO_API_USERID
  private password = process.env.TRAVELPRO_API_PASSWORD
  private ipAddress = process.env.TRAVELPRO_API_IPADDRESS
  private access = process.env.TRAVELPRO_API_ENVIRONMENT

  // async searchHotels(params: HotelSearchParams): Promise<Hotel[]> {
  private cities: CitySuggestion[] = []
  /**
   * Fetches cities. Uses cached list if available, otherwise fetches from API.
   */
  async fetchCities(): Promise<CitySuggestion[]> {
    // Otherwise fetch fresh from API
    this.cities = await this.fetchCitiesFromAPI()
    return this.cities
  }
  /**
   * Filter cities by query (case-insensitive).
   */
  private filterCities(
    query: string,
    cities: CitySuggestion[]
  ): CitySuggestion[] {
    if (typeof query !== 'string') return []
    const lowerQuery = query.toLowerCase()
    return cities.filter(
      (city) =>
        city.city_name.toLowerCase().includes(lowerQuery) ||
        city.country_name.toLowerCase().includes(lowerQuery)
    )
  }
  /**
   * Fetch cities list from API (without filtering).
   */
  //  async fetchCitiesFromAPI(): Promise<CitySuggestion[]> {
  //   try {
  //     console.log('Ip address ', this.ipAddress)
  //     console.log("Api url ==>", this.baseUrl)
  //     const response = await fetch(
  //       // `${this.baseUrl}/cities?from=1&to=6&user_id=${this.userId}&user_password=${this.password}&ip_address=${this.ipAddress}&access=${this.access}`
  //       `${this.baseUrl}/cities?from=1&to=95000&user_id=${this.userId}&user_password=${this.password}&ip_address=${this.ipAddress}&access=${this.access}`
  //     )

  //     if (!response.ok) {
  //       throw new Error(`API responded with status ${response.status}`)
  //     }

  //     const data = await response.json()
  //     console.log('API data:', data)

  //     if (data?.cities && Array.isArray(data.cities)) {
  //       return data.cities
  //     }

  //     return []
  //   } catch (error) {
  //     console.error('Error fetching cities from API:', error)
  //     return (error);

  //     // return this.getMockCities() //disabled mock cities
  //   }
  // }
  async fetchCitiesFromAPI(): Promise<CitySuggestion[]> {
    const BATCH_SIZE = 500
    const MAX_CONCURRENT_REQUESTS = 4
    const FETCH_TIMEOUT = 8000 // 8 seconds timeout (adjust)

    const allCities: CitySuggestion[] = []
    let from = 1
    let hasMore = true

    // Timeout wrapper
    const safeFetch = async (url: string): Promise<CitySuggestion[]> => {
      const controller = new AbortController()
      const id = setTimeout(() => controller.abort(), FETCH_TIMEOUT)

      try {
        const res = await fetch(url, { signal: controller.signal })

        if (!res.ok) return []
        const data = await res.json()
        return Array.isArray(data.cities) ? data.cities : []
      } catch (err) {
        console.warn('Fetch failed:', err)
        return [] // Never throw → prevents full loop crash
      } finally {
        clearTimeout(id)
      }
    }

    try {
      while (hasMore) {
        const batchRequests: Promise<CitySuggestion[]>[] = []

        for (let i = 0; i < MAX_CONCURRENT_REQUESTS; i++) {
          const start = from + i * BATCH_SIZE
          const end = start + BATCH_SIZE - 1

          const url = `${this.baseUrl}/cities?from=${start}&to=${end}&user_id=${this.userId}&user_password=${this.password}&ip_address=${this.ipAddress}&access=${this.access}`

          batchRequests.push(safeFetch(url))
        }

        // Run in parallel
        const results = await Promise.all(batchRequests)

        // Merge all results
        const fetched = results.flat()
        allCities.push(...fetched)

        // 🔥 Stop condition: if ANY of the 4 batches returned < 500 → end reached
        const incompleteBatch = results.some(
          (batch) => batch.length < BATCH_SIZE
        )

        if (incompleteBatch) {
          hasMore = false
        } else {
          // Move to next set of pages
          from += BATCH_SIZE * MAX_CONCURRENT_REQUESTS
        }
      }
    } catch (err) {
      console.error('Unexpected error during fetch:', err)
    }

    console.log(`Total cities fetched: ${allCities.length}`)
    return allCities
  }

  /**
   * Fallback mock data if API fails.
   */
  private getMockCities(): CitySuggestion[] {
    return [
      { id: 1, city_name: 'New York', country_name: 'United States' },
      { id: 2, city_name: 'London', country_name: 'United Kingdom' },
      { id: 3, city_name: 'Paris', country_name: 'France' },
      { id: 4, city_name: 'Tokyo', country_name: 'Japan' },
      { id: 5, city_name: 'Sydney', country_name: 'Australia' },
    ]
  }
  async searchHotelsWithPayload(
    payload: HotelSearchPayload
  ): Promise<HotelSearchApiResponse> {
    // const apiUrl =
    //   process.env.HOTEL_API_URL || "https://your-hotel-api-endpoint.com/search";
    try {
      payload = {
        user_id: this.userId,
        user_password: this.password,
        access: this.access,
        ip_address: this.ipAddress,
        ...payload, // ✅ spread payload,
      }
      console.log('Payload sending to travelopro ', payload)
      const response = await fetch(`${this.baseUrl}/hotel_search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        throw new Error('Failed to search hotels')
      }
      const results = await response.json()
      console.log('Hotels ', results)
      return results
    } catch (error) {
      console.error('Hotel search error:', error)
      throw error
    }
  }

  /**
   * Fetch hotel details by sessionId, hotelId, productId, and tokenId
   */
  async getHotelDetails(
    sessionId: string,
    hotelId: string,
    productId: string,
    tokenId: string
  ) {
    const url = `${this.baseUrl}/hotelDetails?sessionId=${encodeURIComponent(
      sessionId
    )}&hotelId=${encodeURIComponent(hotelId)}&productId=${encodeURIComponent(
      productId
    )}&tokenId=${encodeURIComponent(tokenId)}`

    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!res.ok) {
        throw new Error(`Hotel details API error: ${res.status}`)
      }

      return await res.json()
    } catch (err) {
      console.error('Error fetching hotel details:', err)
      throw err
    }
  }

  /**
   * Fetch room rates for a given hotel
   */
  async getRoomRates(payload: {
    sessionId: string
    productId: string
    tokenId: string
    hotelId: string
  }) {
    try {
      const res = await fetch(`${this.baseUrl}/get_room_rates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error(`Room rates API error: ${res.status}`)
      }

      return await res.json()
    } catch (err) {
      console.error('Error fetching room rates:', err)
      throw err
    }
  }
  async createBooking(payload: HotelBookingRequest): Promise<BookingResponse> {
    try {
      console.log('Service payload', payload)
      const response = await fetch(`${this.baseUrl}/hotel_book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        console.log(`HTTP error! Status: ${response.status}`)
        throw new Error(`HTTP error! Status: ${response.status}`)
      }
      // const data = response.data;
      const data = await response.json()
      console.log('Awaited json ', data)
      // console.log('Awaited response ', data)
      console.log('Awaited Data ', data.data)
      return data
      // You can map or return data directly
      // return {
      //   status: data.status,
      //   supplierConfirmationNum: data.supplierConfirmationNum,
      //   referenceNum: data.referenceNum,
      //   clientRefNum: data.clientRefNum,
      //   productId: data.productId,
      //   roomBookDetails: data.roomBookDetails,
      //   error: data.error || "",
      // };
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || 'Booking failed')
    }
  }
  async bookingDetails(payload: {
    supplierConfirmationNum: string
    referenceNum: string
  }) {
    try {
      payload = {
        user_id: this.userId,
        user_password: this.password,
        access: this.access,
        ip_address: this.ipAddress,
        ...payload,
      }
      const res = await fetch(`${this.baseUrl}/bookingDetails`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error(`Booking details API error: ${res.status}`)
      }

      return await res.json()
    } catch (err) {
      console.error('Error fetching booking details:', err)
      throw err
    }
  }

  async cancelBooking(payload: any) {
    try {
      payload = {
        user_id: this.userId,
        user_password: this.password,
        access: this.access,
        ip_address: this.ipAddress,
        ...payload,
      }
      const res = await fetch(`${this.baseUrl}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error(`Booking details API error: ${res.status}`)
      }

      return await res.json()
    } catch (err) {
      console.error('Error fetching booking details:', err)
      throw err
    }
  }
}

export const hotelService = new HotelService()
