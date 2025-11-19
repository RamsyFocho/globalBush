// components/booking-form/ImportantNotice.tsx
import React from 'react'
import { Info } from 'lucide-react'

const ImportantNotice: React.FC = () => {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
      <div className="flex items-start">
        <Info className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-yellow-800 mb-1">
            Important Notice
          </h4>
          <p className="text-sm text-yellow-700">
            Please ensure all passenger details match exactly with their
            passport information. Passports must be valid for at least 6 months
            from the date of travel.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ImportantNotice
