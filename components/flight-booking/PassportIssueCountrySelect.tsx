// components/booking-form/PassportIssueCountrySelect.tsx
import React from 'react'
import CountrySelect from './CounrtySelect'

interface PassportIssueCountrySelectProps {
  value?: string
  onChange: (value: string) => void
  required?: boolean
}

const PassportIssueCountrySelect: React.FC<PassportIssueCountrySelectProps> = ({
  value,
  onChange,
  required = false,
}) => {
  return (
    <CountrySelect
      value={value}
      onChange={onChange}
      placeholder="Select Passport Issue Country"
      required={required}
    />
  )
}

export default PassportIssueCountrySelect
