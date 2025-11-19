// components/booking-form/NationalitySelect.tsx
import React from 'react'
import CountrySelect from './CounrtySelect'

interface NationalitySelectProps {
  value?: string
  onChange: (value: string) => void
  required?: boolean
}

const NationalitySelect: React.FC<NationalitySelectProps> = ({
  value,
  onChange,
  required = false,
}) => {
  return (
    <CountrySelect
      value={value}
      onChange={onChange}
      placeholder="Select Nationality"
      required={required}
    />
  )
}

export default NationalitySelect
