// components/booking-form/PassengerSection.tsx
import React, { useState } from 'react'
import { ChevronDown, ChevronUp, Info } from 'lucide-react'
import PassengerForm from './PassengerForm'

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

interface PassengerSectionProps {
  type: 'adults' | 'children' | 'infants'
  title: string
  minAge: number
  maxAge?: number
  passengers: PassengerDataState[]
  updatePassenger: (
    type: 'adults' | 'children' | 'infants',
    index: number,
    field: keyof PassengerDataState,
    value: string
  ) => void
}

const PassengerSection: React.FC<PassengerSectionProps> = ({
  type,
  title,
  minAge,
  maxAge,
  passengers,
  updatePassenger,
}) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const count = passengers.length

  return (
    <div className="mb-8">
      {/* Section Header - Clickable to expand/collapse */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors mb-4"
      >
        <div className="flex items-center">
          <h3 className="text-lg font-semibold text-left">{title} ({count})</h3>
        </div>
        <div className="flex items-center">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-600" />
          )}
        </div>
      </button>

      {/* Age Information */}
      {isExpanded && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
          <div className="flex items-start">
            <Info className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
            <p className="text-sm text-blue-800">
              {maxAge
                ? `${title} must be between ${minAge} and ${maxAge} years old.`
                : `${title} must be ${minAge}+ years old.`}
            </p>
          </div>
        </div>
      )}

      {/* Passenger Forms */}
      {isExpanded &&
        passengers.map((passenger, index) => (
          <PassengerForm
            key={`${type}-${index}`}
            type={type}
            passenger={passenger}
            index={index}
            title={title}
            updatePassenger={updatePassenger}
          />
        ))}
    </div>
  )
}

export default PassengerSection
