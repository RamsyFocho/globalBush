// lib/currencyUtils.ts
import axios from 'axios'

export interface ICurrency {
  currency: {
    code: string
    name: string
  }
  flag: string
  countryCode: string
  country: string
}
// Get list of supported currencies
export async function fetchCurrencyList(): Promise<ICurrency[]> {
  try {
    const res = await axios.get(
      'https://restcountries.com/v3.1/all?fields=currencies,flags,name'
    )

    const currencyList: ICurrency[] = []

    for (const country of res.data) {
      const { currencies, flags, cca3, name } = country
      if (!currencies || !flags) continue

      const flag = flags?.svg

      for (const code of Object.keys(currencies)) {
        currencyList.push({
          currency: { code, name: currencies[code].name },
          flag,
          countryCode: cca3,
          country: name?.common,
        })
      }
    }

    // Sort alphabetically by currency code
    return currencyList.sort((a, b) =>
      a.currency.code.localeCompare(b.currency.code)
    )
  } catch (error) {
    console.error('Failed to fetch currency list:', error)
    return []
  }
}
// Get user’s country using IP
export async function fetchUserCurrency(): Promise<string> {
  try {
    const res = await axios.get('https://ipapi.co/json/')
    return res.data.currency || 'XAF'
  } catch {
    return 'XAF'
  }
}
