export interface CitySuggestion {
  id: number | string
  city_name: string
  country_name: string
}

// Normalize text: lowercase, strip diacritics, trim, collapse spaces
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenize(text: string): string[] {
  if (!text) return []
  return normalize(text)
    .split(' ')
    .filter(Boolean)
}

export class CityTrie {
  // Original data
  private cities: CitySuggestion[] = []
  // Normalized fields (aligned by index with this.cities)
  private normCity: string[] = []
  private normCountry: string[] = []
  private normJoined: string[] = []
  // Inverted index: token -> set of city indices
  private tokenToCityIds: Map<string, Set<number>> = new Map()
  // Token prefix -> set of tokens (for quick prefix matches)
  private tokenPrefixToTokens: Map<string, Set<string>> = new Map()
  // Cached top cities
  private topCitiesCache: CitySuggestion[] = []

  build(cities: CitySuggestion[]) {
    this.cities = cities || []
    this.normCity = []
    this.normCountry = []
    this.normJoined = []
    this.tokenToCityIds.clear()
    this.tokenPrefixToTokens.clear()

    this.cities.forEach((c, idx) => {
      const nCity = normalize(c.city_name)
      const nCountry = normalize(c.country_name)
      const joined = `${nCity} ${nCountry}`.trim()
      this.normCity[idx] = nCity
      this.normCountry[idx] = nCountry
      this.normJoined[idx] = joined

      // Build token index (dedupe tokens per city)
      const tokens = new Set(tokenize(joined))
      tokens.forEach((tok) => {
        if (!this.tokenToCityIds.has(tok)) this.tokenToCityIds.set(tok, new Set())
        this.tokenToCityIds.get(tok)!.add(idx)

        // Build prefix map for the token (prefix up to length 5)
        const maxPrefix = Math.min(5, tok.length)
        for (let i = 1; i <= maxPrefix; i++) {
          const pref = tok.slice(0, i)
          if (!this.tokenPrefixToTokens.has(pref)) this.tokenPrefixToTokens.set(pref, new Set())
          this.tokenPrefixToTokens.get(pref)!.add(tok)
        }
      })
    })

    // Prepare top cities cache (alphabetical by city for now)
    this.topCitiesCache = [...this.cities].sort((a, b) => a.city_name.localeCompare(b.city_name))
  }

  search(query: string, limit: number = 50): CitySuggestion[] {
    if (!this.cities.length) return []
    const nq = normalize(query)
    if (!nq) return []

    const qTokens = tokenize(nq)
    // If no tokens after normalization, do a broad includes search
    if (!qTokens.length) return []

    // Build candidate set by intersecting token result sets
    let candidateSet: Set<number> | null = null

    for (const t of qTokens) {
      // Exact token set
      let tokenCitySet = this.tokenToCityIds.get(t)

      // If no exact token, try prefix expansion
      if (!tokenCitySet) {
        const tokenVariants = this.tokenPrefixToTokens.get(t)
        if (tokenVariants && tokenVariants.size) {
          const unionSet: Set<number> = new Set()
          for (const tv of tokenVariants) {
            const s = this.tokenToCityIds.get(tv)
            if (s) s.forEach((id) => unionSet.add(id))
          }
          tokenCitySet = unionSet
        }
      }

      // As a final fallback for this token, do a limited includes scan over joined string
      if (!tokenCitySet) {
        const limited: Set<number> = new Set()
        for (let i = 0; i < this.normJoined.length; i++) {
          if (this.normJoined[i].includes(t)) limited.add(i)
          if (limited.size >= limit * 2) break
        }
        tokenCitySet = limited
      }

      // Intersect
      if (candidateSet === null) {
        candidateSet = new Set(tokenCitySet)
      } else {
        const next: Set<number> = new Set()
        tokenCitySet.forEach((id) => {
          if (candidateSet!.has(id)) next.add(id)
        })
        candidateSet = next
      }

      // Early exit if empty
      if (candidateSet.size === 0) break
    }

    // If nothing found, do a broader includes fallback on the whole query
    if (!candidateSet || candidateSet.size === 0) {
      const results: CitySuggestion[] = []
      for (let i = 0; i < this.cities.length; i++) {
        if (this.normJoined[i].includes(nq)) results.push(this.cities[i])
        if (results.length >= limit * 2) break
      }
      return this.sortResults(results, nq).slice(0, limit)
    }

    const results = Array.from(candidateSet).slice(0, limit * 2).map((id) => this.cities[id])
    return this.sortResults(results, nq).slice(0, limit)
  }

  private sortResults(results: CitySuggestion[], normQuery: string): CitySuggestion[] {
    const q = normQuery
    return results
      .slice()
      .sort((a, b) => {
        const aCity = normalize(a.city_name)
        const bCity = normalize(b.city_name)
        const aCountry = normalize(a.country_name)
        const bCountry = normalize(b.country_name)

        // Priority 1: city startsWith query
        const aStarts = aCity.startsWith(q)
        const bStarts = bCity.startsWith(q)
        if (aStarts !== bStarts) return aStarts ? -1 : 1

        // Priority 2: token presence in city
        const aCityHas = aCity.includes(q)
        const bCityHas = bCity.includes(q)
        if (aCityHas !== bCityHas) return aCityHas ? -1 : 1

        // Priority 3: country includes query
        const aCountryHas = aCountry.includes(q)
        const bCountryHas = bCountry.includes(q)
        if (aCountryHas !== bCountryHas) return aCountryHas ? -1 : 1

        // Fallback: alphabetical by city
        return aCity.localeCompare(bCity)
      })
  }

  getTopCities(limit: number = 7): CitySuggestion[] {
    if (!this.cities.length) return []
    return this.topCitiesCache.slice(0, limit)
  }
}

export const cityTrie = new CityTrie()