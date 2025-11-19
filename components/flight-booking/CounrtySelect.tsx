// components/booking-form/CountrySelect.tsx
import React from 'react'
import Select from 'react-select'
import countryList from 'react-select-country-list'

export interface CountryOption {
  value: string
  label: string
}

interface CountrySelectProps {
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  className?: string
}

const CountrySelect: React.FC<CountrySelectProps> = ({
  value,
  onChange,
  placeholder = 'Select Country',
  required = false,
  className = '',
}) => {
  const countries: CountryOption[] = countryList().getData()

  const selectedOption = countries.find((country) => country.value === value)

  const customStyles = {
    control: (base: any, state: any) => ({
      ...base,
      border: '1px solid #d1d5db',
      borderRadius: '0.375rem',
      boxShadow: state.isFocused ? '0 0 0 2px #3b82f6' : 'none',
      borderColor: state.isFocused ? '#3b82f6' : '#d1d5db',
      '&:hover': {
        borderColor: state.isFocused ? '#3b82f6' : '#9ca3af',
      },
      minHeight: '42px',
      backgroundColor: 'white',
    }),
    menu: (base: any) => ({
      ...base,
      borderRadius: '0.375rem',
      boxShadow:
        '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      zIndex: 50,
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected
        ? '#3b82f6'
        : state.isFocused
          ? '#eff6ff'
          : 'white',
      color: state.isSelected ? 'white' : '#374151',
      '&:active': {
        backgroundColor: '#3b82f6',
        color: 'white',
      },
    }),
    placeholder: (base: any) => ({
      ...base,
      color: '#9ca3af',
    }),
  }

  return (
    <Select
      options={countries}
      value={selectedOption}
      onChange={(selected) => onChange(selected?.value || '')}
      placeholder={placeholder}
      required={required}
      styles={customStyles}
      className={className}
      isSearchable
      menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
      menuPosition="fixed"
    />
  )
}

export default CountrySelect
export { countryList }
