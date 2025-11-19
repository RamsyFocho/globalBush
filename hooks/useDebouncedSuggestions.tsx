import { useEffect, useRef, useState } from 'react'

interface Destination {
  id: number
  longitude: string
  latitude: string
  country: string
  city: string
  place: string
  locationCode: string
  type: string // "AP" or "AC"
}

export function useDebouncedSuggestions(query: string, type: 'AP' | 'AC') {
  const [suggestions, setSuggestions] = useState<Destination[]>([])
  const [loading, setLoading] = useState(false)

  // Cache results globally for a query (independent of type)
  const cache = useRef<Record<string, Destination[]>>({})

  useEffect(() => {
    if (!query || query.length < 3) {
      setSuggestions([])
      return
    }

    // ✅ Check cache first
    if (cache.current[query]) {
      setSuggestions(cache.current[query].filter((s) => s.type === type))
      return
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true)

        const res = await fetch(`/api/transfers/destinations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ destination: query }),
        })

        if (!res.ok) throw new Error('Failed to fetch suggestions')

        const data: Destination[] = await res.json()

        // ✅ Save full data in cache once
        cache.current[query] = data

        // Then filter based on type
        setSuggestions(data.filter((s) => s.type === type))
      } catch (error) {
        console.error(error)
        setSuggestions([])
      } finally {
        setLoading(false)
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [query, type])

  return { suggestions, loading }
}
