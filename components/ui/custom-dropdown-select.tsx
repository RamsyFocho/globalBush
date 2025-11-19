'use client'

import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown, X, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface DropdownOption {
  value: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  disabled?: boolean
}

interface CustomDropdownSelectProps {
  options: DropdownOption[]
  value?: string
  onChange?: (value: string, option: DropdownOption) => void
  placeholder?: string
  label?: string
  error?: string
  disabled?: boolean
  clearable?: boolean
  searchable?: boolean
  className?: string
  name?: string
  id?: string
}

export const CustomDropdownSelect: React.FC<CustomDropdownSelectProps> = ({
  options,
  value = '',
  onChange,
  placeholder = 'Select an option...',
  label,
  error,
  disabled = false,
  clearable = false,
  searchable = true,
  className,
  name,
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [focusedIndex, setFocusedIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Get selected option
  const selectedOption = options.find(opt => opt.value === value)

  // Filter options based on search
  const filteredOptions = searchTerm
    ? options.filter(opt => 
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchTerm('')
        setFocusedIndex(-1)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'Escape':
          setIsOpen(false)
          setSearchTerm('')
          setFocusedIndex(-1)
          break
        case 'ArrowDown':
          e.preventDefault()
          setFocusedIndex(prev => 
            prev < filteredOptions.length - 1 ? prev + 1 : prev
          )
          break
        case 'ArrowUp':
          e.preventDefault()
          setFocusedIndex(prev => prev > 0 ? prev - 1 : 0)
          break
        case 'Enter':
          e.preventDefault()
          if (focusedIndex >= 0 && focusedIndex < filteredOptions.length) {
            handleSelect(filteredOptions[focusedIndex])
          }
          break
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, focusedIndex, filteredOptions])

  // Scroll focused option into view
  useEffect(() => {
    if (focusedIndex >= 0 && dropdownRef.current) {
      const focusedElement = dropdownRef.current.children[focusedIndex] as HTMLElement
      if (focusedElement) {
        focusedElement.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [focusedIndex])

  const handleToggle = () => {
    if (disabled) return
    setIsOpen(!isOpen)
    if (!isOpen && searchable) {
      setTimeout(() => searchInputRef.current?.focus(), 100)
    }
  }

  const handleSelect = (option: DropdownOption) => {
    if (option.disabled) return
    onChange?.(option.value, option)
    setIsOpen(false)
    setSearchTerm('')
    setFocusedIndex(-1)
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChange?.('', { value: '', label: '' })
    setSearchTerm('')
  }

  return (
    <div className={cn('w-full', className)}>
      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}

      {/* Custom Input Wrapper */}
      <div ref={containerRef} className="relative">
        {/* Display Input */}
        <div
          onClick={handleToggle}
          className={cn(
            'relative flex items-center justify-between w-full px-4 py-3',
            'bg-white border rounded-lg cursor-pointer transition-all',
            'hover:border-gray-400',
            error ? 'border-red-500' : 'border-gray-300',
            disabled && 'bg-gray-100 cursor-not-allowed opacity-60',
            isOpen && 'ring-2 ring-purple-500 border-purple-500'
          )}
        >
          {/* Selected Value Display */}
          <div className="flex items-center flex-1 min-w-0">
            {selectedOption ? (
              <>
                {selectedOption.icon && (
                  <selectedOption.icon className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />
                )}
                <span className="text-sm text-gray-900 truncate">
                  {selectedOption.label}
                </span>
              </>
            ) : (
              <span className="text-sm text-gray-400 truncate">
                {placeholder}
              </span>
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-1 ml-2 flex-shrink-0">
            {clearable && selectedOption && !disabled && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
                tabIndex={-1}
              >
                <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
              </button>
            )}
            <ChevronDown
              className={cn(
                'w-4 h-4 text-gray-400 transition-transform',
                isOpen && 'transform rotate-180'
              )}
            />
          </div>
        </div>

        {/* Hidden Native Input for Form Submission */}
        <input
          type="hidden"
          name={name}
          id={id}
          value={value}
        />

        {/* Dropdown Menu */}
        {isOpen && (
          <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-[9998]" />

            {/* Dropdown Content */}
            <div className="absolute left-0 right-0 top-full mt-1 z-[9999] bg-white border border-gray-200 rounded-lg shadow-xl max-h-[300px] overflow-hidden">
              {/* Search Input */}
              {searchable && (
                <div className="p-2 border-b border-gray-200 bg-gray-50">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                      setFocusedIndex(-1)
                    }}
                    placeholder="Search..."
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              )}

              {/* Options List */}
              <div
                ref={dropdownRef}
                className="overflow-y-auto max-h-[240px] py-1"
              >
                {filteredOptions.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-gray-500">
                    No options found
                  </div>
                ) : (
                  filteredOptions.map((option, index) => {
                    const isSelected = option.value === value
                    const isFocused = index === focusedIndex

                    return (
                      <div
                        key={option.value}
                        onClick={() => handleSelect(option)}
                        onMouseEnter={() => setFocusedIndex(index)}
                        className={cn(
                          'flex items-center px-4 py-2.5 cursor-pointer transition-colors',
                          'hover:bg-purple-50',
                          isSelected && 'bg-purple-50 text-purple-700',
                          isFocused && 'bg-gray-100',
                          option.disabled && 'opacity-50 cursor-not-allowed hover:bg-transparent'
                        )}
                      >
                        {/* Checkmark for selected */}
                        {/* <div className="w-5 h-5 mr-2 flex items-center justify-center flex-shrink-0">
                          {isSelected && (
                            <Check className="w-4 h-4 text-purple-600" />
                          )}
                        </div> */}

                        {/* Option Icon */}
                        {option.icon && (
                          <option.icon className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />
                        )}

                        {/* Option Label */}
                        <span className={cn(
                          'text-sm flex-1',
                          isSelected ? 'font-medium text-purple-700' : 'text-gray-900'
                        )}>
                          {option.label}
                        </span>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  )
}

export default CustomDropdownSelect

