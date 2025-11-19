import { useQuery } from "@tanstack/react-query"
import { CitySuggestion } from "../utils/citySearch"
import { getCachedData, setCachedData } from "../db/indexedDB"
import { makeRequest } from "./api-clients"

export const useGetHotelCities = () => {
  const cacheKey = ['hotels', 'cities']
  return useQuery({
    queryKey: cacheKey,
    queryFn: async (): Promise<CitySuggestion[]> => {
      const cachedData = await getCachedData<CitySuggestion[]>(cacheKey.join('-'))
      
      // Using Cached cities
      console.info("Checking if there's data in the cache for hitel cities")
      if (cachedData) {
      // if (cachedData && cachedData.cities!==null && Array.isArray(cachedData) && cachedData.length > 0) {
        console.log('Using Cached hotel cities =>>',cachedData.cities)
        return cachedData
        // return cachedData.cities
      }

      // No cached cities, fetch from api
      // const data = await makeRequest<CitySuggestion[]>('GET', '/api/hotels/cities/search')
      const response = await fetch("/api/hotels/cities/search");
      const data = await response.json();
      console.log("Using Cities fetched from API payload >>====>>",data);
      // save to cache
      await setCachedData(cacheKey.join('-'), data)
      return data
    },
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 2, // 2 hours
  })
}