// components/booking-form/ContactInformation.tsx
import React from 'react'
import CustomPhoneInput from './CustomPhoneInput'

interface ContactInfoState {
  customerEmail: string
  customerPhone: string
}

interface ContactInformationProps {
  contactInfo: ContactInfoState
  updateContactInfo: (field: keyof ContactInfoState, value: string) => void
}

const ContactInformation: React.FC<ContactInformationProps> = ({
  contactInfo,
  updateContactInfo,
}) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="example@email.com"
            value={contactInfo.customerEmail}
            onChange={(e) => updateContactInfo('customerEmail', e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <CustomPhoneInput
            value={contactInfo.customerPhone}
            onChange={(value: any) =>
              updateContactInfo('customerPhone', value || '')
            }
            
          />
        </div>
      </div>
    </div>
  )
}

export default ContactInformation
