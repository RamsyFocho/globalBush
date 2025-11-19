import axios from 'axios'
import { getCachedData, setCachedData } from '@/lib/db/indexedDB'
import { AirlineType, AirportType } from './types'

// Cache keys
const AIRPORTS_CACHE_KEY = 'travelopro:airports'
const AIRLINES_CACHE_KEY = 'travelopro:airlines'

// Cache TTL in days (airports and airlines data is relatively static)

// export async function getAirports(): Promise<AirportType[]> {
//   try {
//     // Try to get from cache first
//     const cached = await getCachedData<AirportType[]>(AIRPORTS_CACHE_KEY)
//     if (cached) {
//       console.log('✅ Airports loaded from cache')
//       return cached
//     }

//     // Cache miss - fetch from API
//     console.log('🔄 Fetching airports from API...')
//     const response = await axios.get('/api/travelopro/airports')
//     const airports = response.data
    
//     // Save to cache for future use
//     await setCachedData(AIRPORTS_CACHE_KEY, airports)
//     console.log('✅ Airports cached successfully')
    
//     return airports
//   } catch (error) {
//     console.error('❌ Error in getAirports:', error)
//     return []
//   }
// }

// export async function getAirlines(): Promise<AirlineType[]> {
//   try {
//     // Try to get from cache first
//     const cached = await getCachedData<AirlineType[]>(AIRLINES_CACHE_KEY)
//     if (cached) {
//       console.log('✅ Airlines loaded from cache')
//       return cached
//     }

//     // Cache miss - fetch from API
//     console.log('🔄 Fetching airlines from API...')
//     const response = await axios.get('/api/travelopro/airlines')
//     const airlines = response.data
    
//     // Save to cache for future use
//     await setCachedData(AIRLINES_CACHE_KEY, airlines)
//     console.log('✅ Airlines cached successfully')
    
//     return airlines
//   } catch (error) {
//     console.error('❌ Error in getAirlines:', error)
//     return []
//   }
// }
