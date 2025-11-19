// components/booking-form/PhoneInput.tsx
import React from 'react'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'

interface PhoneInputProps {
  value: string
  onChange: (value: string) => void
  required?: boolean
}

const CustomPhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  required = false,
}) => {
  return (
    <PhoneInput
      international
      defaultCountry="CM"
      value={value}
      onChange={onChange}
      required={required}
      placeholder="Enter phone number"
      className="w-full px-3 py-2 border bg-white border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}

export default CustomPhoneInput
