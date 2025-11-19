// components/FlightDateSelector.tsx
'use client'

import { format, isSameDay, startOfDay, addDays, isBefore } from 'date-fns'
import { useEffect, useState } from 'react'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { FaCaretDown, FaCalendarAlt } from 'react-icons/fa'
import { cn } from '@/lib/utils'

interface FlightDateSelectorProps {
  label: string
  value: Date
  onSelect: (value: Date) => void
  className?: string
  minDate?: Date
  maxDate?: Date
  departDate?: Date
  isReturn?: boolean
}

const FlightDateSelector: React.FC<FlightDateSelectorProps> = ({
  label,
  value,
  onSelect,
  className,
  minDate,
  maxDate,
  departDate,
  isReturn = false,
}) => {
  const [date, setDate] = useState<Date>(value)
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Check for mobile screen
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Sync with parent value changes
  useEffect(() => {
    if (value && !isSameDay(value, date)) {
      setDate(value)
    }
  }, [value, date])

  const today = startOfDay(new Date())

  // Fixed: Clean date calculation logic
  const getMinDate = (): Date => {
    // Use explicit minDate if provided
    if (minDate) return minDate
    
    if (isReturn && departDate) {
      // For return date: minimum is day after depart date
      const minReturnDate = addDays(departDate, 1)
      // Ensure it's not in the past compared to today
      return isBefore(minReturnDate, today) ? today : minReturnDate
    }
    
    // For depart date or return without depart date: minimum is today
    return today
  }

  const getMaxDate = (): Date => {
    return maxDate || new Date(today.getFullYear() + 1, today.getMonth(), today.getDate())
  }

  const minDateValue = getMinDate()
  const maxDateValue = getMaxDate()

  const handleDateSelect = (newDate: Date | undefined) => {
    if (newDate) {
      setDate(newDate)
      onSelect(newDate)
      setIsOpen(false)
    }
  }

  // Fixed: Clear validation logic
  const isToday = isSameDay(date, today)
  const isPastDate = isBefore(date, today)
  const isBeforeDepartDate = isReturn && departDate && isBefore(date, addDays(departDate, 1))
  const isValidDate = !isPastDate && !isBeforeDepartDate

  // Fixed: Get appropriate quick select dates
  const getQuickSelectDates = () => {
    if (!isReturn) {
      return [
        { label: 'Today', date: today },
        { label: 'Tomorrow', date: addDays(today, 1) }
      ]
    } else {
      const baseDate = departDate || today
      return [
        { 
          label: departDate ? 'Next Day' : 'Today', 
          date: addDays(baseDate, departDate ? 1 : 0) 
        },
        { 
          label: departDate ? '1 Week After' : 'Next Week', 
          date: addDays(baseDate, 7) 
        }
      ]
    }
  }

  const quickSelectOptions = getQuickSelectDates()

  return (
    <div className={cn('h-full w-full bg-white', className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              'flex flex-col items-start justify-center h-full w-full p-2 sm:p-3 transition-all duration-200 hover:bg-gray-50 group relative',
              isOpen && 'bg-gray-50',
              !isValidDate && 'bg-red-50'
            )}
            aria-label={`Select ${label.toLowerCase()} date`}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
          >
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-1 mb-0.5">
                <FaCalendarAlt className={cn(
                  'w-3 h-3 transition-colors',
                  !isValidDate 
                    ? 'text-red-400' 
                    : 'text-gray-400 group-hover:text-primary'
                )} />
                <span className={cn(
                  'text-sm font-medium transition-colors',
                  !isValidDate
                    ? 'text-red-600'
                    : 'text-gray-600 group-hover:text-primary'
                )}>
                  {label}
                </span>
                <FaCaretDown
                  className={cn(
                    'transition-all duration-200',
                    !isValidDate
                      ? 'text-red-400'
                      : 'text-gray-400 group-hover:text-primary',
                    isOpen && 'rotate-180'
                  )}
                />
              </div>
              
              {/* Status badges */}
              <div className="flex items-center gap-1">
                {isToday && (
                  <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-medium">
                    Today
                  </span>
                )}
                {isPastDate && (
                  <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-medium">
                    Past
                  </span>
                )}
                {isBeforeDepartDate && (
                  <span className="text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded font-medium">
                    Invalid
                  </span>
                )}
              </div>
            </div>

            {/* Date display */}
            <div>
              <div className="flex items-baseline gap-1">
                <span
                  className={cn(
                    'text-lg md:text-3xl font-bold transition-colors',
                    !isValidDate ? 'text-red-600' : 'text-gray-900'
                  )}
                >
                  {format(date, 'dd')}
                </span>
                <span
                  className={cn(
                    'font-medium text-sm transition-colors',
                    !isValidDate ? 'text-red-500' : 'text-gray-700'
                  )}
                >
                  {format(date, 'MMM yy')}
                </span>
              </div>
              <p
                className={cn(
                  'text-xs text-left transition-colors m-0',
                  !isValidDate ? 'text-red-500' : 'text-gray-600'
                )}
              >
                {format(date, 'EEEE')}
              </p>
            </div>

            {/* Bottom indicator */}
            <div
              className={cn(
                'absolute inset-x-0 bottom-0 h-0.5 transition-all duration-200',
                isOpen 
                  ? 'bg-primary' 
                  : !isValidDate
                  ? 'bg-red-400'
                  : 'bg-transparent'
              )}
            />
          </button>
        </PopoverTrigger>

        <PopoverContent
          align={isMobile ? 'center' : 'start'}
          className={cn(
            'p-0 border-none shadow-xl rounded-xl overflow-hidden bg-white',
            isMobile ? 'w-screen max-w-sm' : 'w-auto'
          )}
          sideOffset={8}
        >
          <div className="bg-white">
            {isMobile && (
              <div className="p-4 bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                <h3 className="font-semibold text-gray-900 text-center">
                  Select {label} Date
                </h3>
                <p className="text-sm text-gray-600 text-center mt-1">
                  Currently: {format(date, 'EEEE, MMMM d, yyyy')}
                </p>
                {isReturn && departDate && (
                  <p className="text-xs text-gray-500 text-center mt-1">
                    Departure: {format(departDate, 'MMM d, yyyy')}
                  </p>
                )}
              </div>
            )}

            <div className="p-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDateSelect}
                disabled={(date) => {
                  const isBeforeMin = isBefore(date, minDateValue)
                  const isAfterMax = isBefore(maxDateValue, date)
                  return isBeforeMin || isAfterMax
                }}
                initialFocus={isOpen}
                className={cn('bg-white', isMobile && 'w-full')}
                // ... your existing classNames
              />

              {/* Quick selection buttons */}
              {isMobile && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2 text-center">
                    Quick Select
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {quickSelectOptions.map((option, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleDateSelect(option.date)}
                        className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Validation messages */}
            <div className="px-4 py-3 bg-gray-50 border-t">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Selected:</span>
                <span className="font-medium text-gray-900">
                  {format(date, 'MMM d, yyyy')}
                </span>
              </div>
              
              {!isValidDate && (
                <div className="text-xs text-red-600 text-center space-y-1">
                  {isPastDate && (
                    <p>{isReturn ? 'Return' : 'Departure'} date cannot be in the past</p>
                  )}
                  {isBeforeDepartDate && departDate && (
                    <p>Return date must be after {format(departDate, 'MMM d, yyyy')}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default FlightDateSelector