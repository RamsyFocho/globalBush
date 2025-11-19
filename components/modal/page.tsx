// components/Modal.tsx
'use client'
import React, { useState, useRef, useEffect } from 'react'
import { X, ChevronDown, Check } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title }) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('')
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // --- MOVE ALL HOOKS ABOVE THE CONDITIONAL RETURN ---
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsCountryDropdownOpen(false)
      }
    }

    if (isCountryDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isCountryDropdownOpen])
  // --- END OF HOOKS SECTION ---

  if (!isOpen) return null // Now this is safe, as all hooks have been called

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form Submitted:', {
      name,
      phone,
      email,
      country,
      visaTitle: title,
    })
    alert(`Application for ${title} visa submitted!\nWe'll contact you soon.`)
    setName('')
    setPhone('')
    setEmail('')
    setCountry('')
    onClose()
  }

  const countries = [
    'Select a country',
    'Singapore',
    'Dubai (UAE)',
    'Maldives',
    'Seychelles',
    'Cameroon',
    'Italy',
    'Tanzania',
    'Turkey',
    'Egypt',
    'Greece',
    'India',
    'St Lucia',
    'Bora Bora',
    'Germany',
    'France',
    'Holland',
    'England',
    'Belgium',
  ]

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto relative p-6 md:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Apply Online for {title} Visa
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Name *
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Phone *
            </label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="e.g., +1234567890"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="you@example.com"
            />
          </div>

          {/* CUSTOM DROPDOWN FOR COUNTRY */}
          <div className="relative" ref={dropdownRef}>
            <label
              htmlFor="country-display"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Choose Country *
            </label>
            <button
              type="button"
              id="country-display"
              onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
              className="mt-1 flex justify-between items-center w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <span
                className={`${country ? 'text-gray-900' : 'text-gray-500'}`}
              >
                {country || 'Select a country'}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform ${isCountryDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isCountryDropdownOpen && (
              <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                <ul className="py-1">
                  {countries.slice(1).map((c) => (
                    <li
                      key={c}
                      onClick={() => {
                        setCountry(c)
                        setIsCountryDropdownOpen(false)
                      }}
                      className="px-4 py-2 cursor-pointer hover:bg-blue-100 flex items-center justify-between"
                    >
                      <span>{c}</span>
                      {country === c && (
                        <Check className="w-4 h-4 text-blue-600" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <input type="hidden" name="country" value={country} required />
          </div>

          <button
            type="submit"
            className="w-full px-8 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default Modal
