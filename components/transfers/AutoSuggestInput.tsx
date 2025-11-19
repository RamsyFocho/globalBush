'use client'
import { useState, useRef, useEffect } from 'react'
import { useDebouncedSuggestions } from '@/hooks/useDebouncedSuggestions'
import { MapPin, Plane, Hotel, Loader2, ChevronDown, X } from 'lucide-react'

interface Props {
  label: string
  type: 'AP' | 'AC' // expected type for this field
  onSelect: (location: any) => void // passes full location object back
  value?: string // Optional controlled value
  error?: string // Optional error message
  required?: boolean // Optional required field indicator
}

export default function AutoSuggestInput({
  label,
  type,
  onSelect,
  value = '',
  error,
  required = false,
}: Props) {
  const [query, setQuery] = useState(value)
  const [isOpen, setIsOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const { suggestions, loading } = useDebouncedSuggestions(query, type)
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLUListElement>(null)

  // Update internal state if value prop changes
  useEffect(() => {
    setQuery(value)
  }, [value])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
    setIsOpen(true)
  }

  const handleSelect = (suggestion: any) => {
    setQuery(suggestion.place)
    onSelect(suggestion)
    setIsOpen(false)
  }

  const clearInput = () => {
    setQuery('')
    onSelect(null)
    inputRef.current?.focus()
  }

  const handleFocus = () => {
    setIsFocused(true)
    if (query && suggestions.length > 0) {
      setIsOpen(true)
    }
  }

  const handleBlur = () => {
    setIsFocused(false)
    // Don't close immediately to allow for item selection
    setTimeout(() => setIsOpen(false), 200)
  }

  const Icon = type === 'AP' ? Plane : Hotel
  const placeholder =
    type === 'AP' ? 'Search airports...' : 'Search hotels or accommodations...'

  return (
    <div className="relative w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div
        className={`relative flex items-center ${
          isFocused ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
        } rounded-lg transition-all duration-200`}
      >
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <Icon size={18} />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={`w-full pl-10 pr-10 py-3 border ${
            error ? 'border-red-500' : 'border-gray-300'
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
          placeholder={placeholder}
          aria-describedby={error ? `${label}-error` : undefined}
        />

        {query && (
          <button
            type="button"
            onClick={clearInput}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Clear input"
          >
            <X size={18} />
          </button>
        )}

        {!query && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
            <ChevronDown size={18} />
          </div>
        )}
      </div>

      {error && (
        <p
          id={`${label}-error`}
          className="mt-1.5 text-sm text-red-600 flex items-center"
        >
          {error}
        </p>
      )}

      {/* Suggestions dropdown */}
      {isOpen && (query || loading) && (
        <ul
          ref={dropdownRef}
          className="absolute z-20 bg-white border border-gray-200 w-full rounded-lg mt-1 max-h-60 overflow-y-auto shadow-lg"
          role="listbox"
          aria-labelledby={`${label}-label`}
        >
          {loading ? (
            <li className="px-4 py-3 text-sm text-gray-500 flex items-center justify-center">
              <Loader2 size={16} className="animate-spin mr-2" />
              Searching...
            </li>
          ) : suggestions.length > 0 ? (
            suggestions.map((suggestion) => (
              <li
                key={suggestion.id}
                onClick={() => handleSelect(suggestion)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleSelect(suggestion)
                  }
                }}
                className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0 flex items-start"
                role="option"
                aria-selected={false}
                tabIndex={0}
              >
                <MapPin
                  size={16}
                  className="text-blue-500 mt-0.5 mr-3 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">
                    {suggestion.place}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {suggestion.city}
                    {suggestion.country ? `, ${suggestion.country}` : ''}
                  </div>
                </div>
              </li>
            ))
          ) : query && !loading ? (
            <li className="px-4 py-3 text-sm text-gray-500 italic flex items-center">
              <MapPin size={16} className="mr-2 text-gray-400" />
              {query.length > 2 &&
                (type === 'AC' ? 'No hotels found' : 'No airports found')}
            </li>
          ) : null}
        </ul>
      )}
    </div>
  )
}
