// components/booking-form/PassengerForm.tsx
import React, { useState, useEffect } from 'react'
import NationalitySelect from './NationalitySelect'
import PassportIssueCountrySelect from './PassportIssueCountrySelect'
import { useIsMobile } from '@/hooks/use-mobile'

interface PassengerDataState {
  title: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  nationality: string
  passportNo: string
  passportIssueCountry: string
  passportExpiryDate: string
}

interface PassengerFormProps {
  type: 'adults' | 'children' | 'infants'
  passenger: PassengerDataState
  index: number
  title: string
  updatePassenger: (
    type: 'adults' | 'children' | 'infants',
    index: number,
    field: keyof PassengerDataState,
    value: string
  ) => void
}

const PassengerForm: React.FC<PassengerFormProps> = ({
  type,
  passenger,
  index,
  title,
  updatePassenger,
}) => {
  const isMobile = useIsMobile()

  // State for separate date fields
  const [dobDay, setDobDay] = useState('')
  const [dobMonth, setDobMonth] = useState('')
  const [dobYear, setDobYear] = useState('')
  const [expiryDay, setExpiryDay] = useState('')
  const [expiryMonth, setExpiryMonth] = useState('')
  const [expiryYear, setExpiryYear] = useState('')

  // Get today's date for validation
  const today = new Date()
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth() + 1
  const currentDay = today.getDate()

  // Initialize separate date fields when passenger data changes
  useEffect(() => {
    if (passenger.dateOfBirth) {
      const [year, month, day] = passenger.dateOfBirth.split('-')
      setDobDay(day || '')
      setDobMonth(month || '')
      setDobYear(year || '')
    }
    if (passenger.passportExpiryDate) {
      const [year, month, day] = passenger.passportExpiryDate.split('-')
      setExpiryDay(day || '')
      setExpiryMonth(month || '')
      setExpiryYear(year || '')
    }
  }, [passenger.dateOfBirth, passenger.passportExpiryDate])

  // Update the store when all date fields are complete
  const updateDateInStore = (
    day: string,
    month: string,
    year: string,
    field: 'dateOfBirth' | 'passportExpiryDate'
  ) => {
    if (
      day &&
      month &&
      year &&
      day.length === 2 &&
      month.length === 2 &&
      year.length === 4
    ) {
      const isoDate = `${year}-${month}-${day}`
      updatePassenger(type, index, field, isoDate)
    } else {
      updatePassenger(type, index, field, '')
    }
  }

  // Handle individual date field changes with auto-advance
  const handleDateFieldChange = (
    value: string,
    fieldType: 'day' | 'month' | 'year',
    dateType: 'dob' | 'expiry',
    nextRef?: React.RefObject<HTMLInputElement>
  ) => {
    // Remove non-digit characters
    const numbers = value.replace(/\D/g, '')

    // Set the value based on field type
    if (dateType === 'dob') {
      if (fieldType === 'day') {
        const limitedValue = numbers.slice(0, 2)
        setDobDay(limitedValue)
        updateDateInStore(limitedValue, dobMonth, dobYear, 'dateOfBirth')
        // Auto-advance to month if 2 digits entered
        if (limitedValue.length === 2 && nextRef?.current) {
          nextRef.current.focus()
        }
      } else if (fieldType === 'month') {
        const limitedValue = numbers.slice(0, 2)
        setDobMonth(limitedValue)
        updateDateInStore(dobDay, limitedValue, dobYear, 'dateOfBirth')
        // Auto-advance to year if 2 digits entered
        if (limitedValue.length === 2 && nextRef?.current) {
          nextRef.current.focus()
        }
      } else if (fieldType === 'year') {
        const limitedValue = numbers.slice(0, 4)
        setDobYear(limitedValue)
        updateDateInStore(dobDay, dobMonth, limitedValue, 'dateOfBirth')
      }
    } else {
      if (fieldType === 'day') {
        const limitedValue = numbers.slice(0, 2)
        setExpiryDay(limitedValue)
        updateDateInStore(
          limitedValue,
          expiryMonth,
          expiryYear,
          'passportExpiryDate'
        )
        if (limitedValue.length === 2 && nextRef?.current) {
          nextRef.current.focus()
        }
      } else if (fieldType === 'month') {
        const limitedValue = numbers.slice(0, 2)
        setExpiryMonth(limitedValue)
        updateDateInStore(
          expiryDay,
          limitedValue,
          expiryYear,
          'passportExpiryDate'
        )
        if (limitedValue.length === 2 && nextRef?.current) {
          nextRef.current.focus()
        }
      } else if (fieldType === 'year') {
        const limitedValue = numbers.slice(0, 4)
        setExpiryYear(limitedValue)
        updateDateInStore(
          expiryDay,
          expiryMonth,
          limitedValue,
          'passportExpiryDate'
        )
      }
    }
  }

  // Create refs for auto-advance functionality
  const dobMonthRef = React.useRef<HTMLInputElement>(null)
  const dobYearRef = React.useRef<HTMLInputElement>(null)
  const expiryMonthRef = React.useRef<HTMLInputElement>(null)
  const expiryYearRef = React.useRef<HTMLInputElement>(null)

  // Handle native date input change for desktop
  const handleNativeDateChange = (
    value: string,
    field: 'dateOfBirth' | 'passportExpiryDate'
  ) => {
    updatePassenger(type, index, field, value)
  }

  // Render mobile date input with separate fields
  const renderMobileDateInput = (
    label: string,
    day: string,
    month: string,
    year: string,
    onDayChange: (value: string) => void,
    onMonthChange: (value: string) => void,
    onYearChange: (value: string) => void,
    dayRef?: React.RefObject<HTMLInputElement>,
    monthRef?: React.RefObject<HTMLInputElement>,
    yearRef?: React.RefObject<HTMLInputElement>
  ) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label} *
        </label>
        <div className="flex space-x-2 items-end">
          <div className="flex-1">
            <div className="text-xs text-gray-500 mb-1 text-center">DD</div>
            <input
              ref={dayRef}
              type="text"
              inputMode="numeric"
              placeholder="DD"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
              value={day}
              onChange={(e) => onDayChange(e.target.value)}
              maxLength={2}
              pattern="\d{2}"
              required
            />
          </div>

          <div className="flex-1">
            <div className="text-xs text-gray-500 mb-1 text-center">MM</div>
            <input
              ref={monthRef}
              type="text"
              inputMode="numeric"
              placeholder="MM"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
              value={month}
              onChange={(e) => onMonthChange(e.target.value)}
              maxLength={2}
              pattern="\d{2}"
              required
            />
          </div>

          <div className="flex-1">
            <div className="text-xs text-gray-500 mb-1 text-center">YYYY</div>
            <input
              ref={yearRef}
              type="text"
              inputMode="numeric"
              placeholder="YYYY"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
              value={year}
              onChange={(e) => onYearChange(e.target.value)}
              maxLength={4}
              pattern="\d{4}"
              required
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4 mb-4">
      <h4 className="font-medium mb-4">
        {title.slice(0, -1)} {index + 1}
      </h4>

      {/* Title, First Name, Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title *
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={passenger.title}
            onChange={(e) =>
              updatePassenger(type, index, 'title', e.target.value)
            }
            required
          >
            <option value="">Select Title</option>
            {type === 'adults' && (
              <>
                <option value="Mr">Mr</option>
                <option value="Mrs">Mrs</option>
                <option value="Ms">Ms</option>
                <option value="Dr">Dr</option>
              </>
            )}
            {(type === 'children' || type === 'infants') && (
              <>
                <option value="Master">Master</option>
                <option value="Miss">Miss</option>
              </>
            )}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name *
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="First Name"
            value={passenger.firstName}
            onChange={(e) =>
              updatePassenger(type, index, 'firstName', e.target.value)
            }
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name *
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Last Name"
            value={passenger.lastName}
            onChange={(e) =>
              updatePassenger(type, index, 'lastName', e.target.value)
            }
            required
          />
        </div>
      </div>

      {/* Date of Birth and Gender */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          {isMobile ? (
            renderMobileDateInput(
              'Date of Birth',
              dobDay,
              dobMonth,
              dobYear,
              (value) =>
                handleDateFieldChange(value, 'day', 'dob', dobMonthRef),
              (value) =>
                handleDateFieldChange(value, 'month', 'dob', dobYearRef),
              (value) => handleDateFieldChange(value, 'year', 'dob'),
              undefined, // dayRef - no previous field to focus
              dobMonthRef,
              dobYearRef
            )
          ) : (
            <>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Birth *
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={passenger.dateOfBirth}
                onChange={(e) =>
                  handleNativeDateChange(e.target.value, 'dateOfBirth')
                }
                max={today.toISOString().split('T')[0]}
                required
              />
            </>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender *
          </label>
          <div className="flex space-x-4 pt-2">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name={`gender-${type}-${index}`}
                value="Male"
                className="mr-2"
                checked={passenger.gender === 'Male'}
                onChange={(e) =>
                  updatePassenger(type, index, 'gender', e.target.value)
                }
                required
              />
              Male
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name={`gender-${type}-${index}`}
                value="Female"
                className="mr-2"
                checked={passenger.gender === 'Female'}
                onChange={(e) =>
                  updatePassenger(type, index, 'gender', e.target.value)
                }
              />
              Female
            </label>
          </div>
        </div>
      </div>

      {/* Nationality and Passport Number */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nationality *
          </label>
          <NationalitySelect
            value={passenger.nationality}
            onChange={(value) =>
              updatePassenger(type, index, 'nationality', value)
            }
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Passport Number *
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Passport Number"
            value={passenger.passportNo}
            onChange={(e) =>
              updatePassenger(type, index, 'passportNo', e.target.value)
            }
            required
          />
        </div>
      </div>

      {/* Passport Issue Country and Expiry Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Passport Issue Country *
          </label>
          <PassportIssueCountrySelect
            value={passenger.passportIssueCountry}
            onChange={(value) =>
              updatePassenger(type, index, 'passportIssueCountry', value)
            }
            required
          />
        </div>

        <div>
          {isMobile ? (
            renderMobileDateInput(
              'Passport Expiry Date',
              expiryDay,
              expiryMonth,
              expiryYear,
              (value) =>
                handleDateFieldChange(value, 'day', 'expiry', expiryMonthRef),
              (value) =>
                handleDateFieldChange(value, 'month', 'expiry', expiryYearRef),
              (value) => handleDateFieldChange(value, 'year', 'expiry'),
              undefined, // dayRef - no previous field to focus
              expiryMonthRef,
              expiryYearRef
            )
          ) : (
            <>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Passport Expiry Date *
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={passenger.passportExpiryDate}
                onChange={(e) =>
                  handleNativeDateChange(e.target.value, 'passportExpiryDate')
                }
                min={today.toISOString().split('T')[0]}
                required
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default PassengerForm
