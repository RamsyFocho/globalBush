'use client'
import { useCurrency } from '@/context/CurrencyContext'
import { useEffect, useState, useRef } from 'react'
import { fetchCurrencyList, ICurrency } from '@/lib/utils/currencyUtils'
import { useRouter } from 'next/navigation'
import { ChevronDown, Search, Globe } from 'lucide-react'

export default function CurrencyDropdown() {
  const { currency, setCountry, country } = useCurrency()
  const [currencies, setCurrencies] = useState<ICurrency[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetchCurrencyList()
      .then((data: any[]) => {
        setCurrencies(data || [])
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Filter currencies based on search term
  const filteredCurrencies = currencies.filter(
    (cur) =>
      cur.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cur.currency.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Find current selected currency details
  const selectedCurrency = currencies.find(
    (cur) => cur.country === country.name
  )

  const handleCurrencySelect = (country: {
    name: string
    currency: string
  }) => {
    setCountry(country)
    setIsOpen(false)
    setSearchTerm('')
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
          <Globe className="w-4 h-4 text-gray-400" />
          <div className="w-12 h-4 bg-gray-200 animate-pulse rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="md:relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white border border-gray-200 hover:border-gray-300 rounded-lg px-3 py-2 shadow-sm transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        aria-label="Select currency"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {selectedCurrency ? (
          <>
            <img
              src={selectedCurrency.flag}
              alt={`${selectedCurrency.currency.code} flag`}
              className="w-5 h-4 object-cover rounded-sm"
              onError={(e) => {
                // Fallback if flag fails to load
                e.currentTarget.style.display = 'none'
              }}
            />
            <span className="font-medium text-gray-900 text-sm">
              {selectedCurrency.currency.code}
            </span>
          </>
        ) : (
          <>
            <Globe className="w-4 h-4 text-gray-400" />
            <span className="text-gray-500 text-sm">Select Currency</span>
          </>
        )}
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-50 md:w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-2">
          {/* Search Input */}
          <div className="px-3 py-2 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search currencies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                autoFocus
              />
            </div>
          </div>

          {/* Currency List */}
          <div className="max-h-64 overflow-y-auto">
            {filteredCurrencies.length > 0 ? (
              <ul role="listbox" className="py-1">
                {filteredCurrencies.map((cur, index) => (
                  <li key={cur.countryCode + cur.country + index} role="option">
                    <button
                      onClick={() =>
                        handleCurrencySelect({
                          currency: cur.currency.code,
                          name: cur.country,
                        })
                      }
                      className={`w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-50 transition-colors duration-150 ${
                        currency === cur.currency.code
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-900'
                      }`}
                      aria-selected={currency === cur.currency.code}
                    >
                      <img
                        src={cur?.flag}
                        alt={`${cur.currency.code} flag`}
                        className="w-6 h-4 object-cover rounded-sm flex-shrink-0"
                        onError={(e) => {
                          // Show globe icon if flag fails to load
                          e.currentTarget.style.display = 'none'
                          const parent = e.currentTarget.parentElement
                          if (parent) {
                            const globeIcon = document.createElement('div')
                            globeIcon.className =
                              'w-6 h-4 flex items-center justify-center bg-gray-100 rounded-sm flex-shrink-0'
                            globeIcon.innerHTML =
                              '<svg class="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clip-rule="evenodd"></path></svg>'
                            parent.insertBefore(globeIcon, e.currentTarget)
                          }
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm">
                            {cur.currency.code}
                          </span>
                          {currency === cur.currency.code && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          {cur.currency.name}
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-3 py-8 text-center text-gray-500">
                <Search className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm">No currencies found</p>
                <p className="text-xs text-gray-400 mt-1">
                  Try searching with a different term
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-3 py-2 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 rounded-b-lg">
            {filteredCurrencies.length} of {currencies.length} currencies shown
          </div>
        </div>
      )}
    </div>
  )
}
