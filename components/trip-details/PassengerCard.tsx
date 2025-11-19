// components/trip/PassengerCard.tsx
import { FaCalendarAlt, FaTicketAlt } from 'react-icons/fa'
import { MdConfirmationNumber } from 'react-icons/md'

import { Shield } from 'lucide-react'
import { format } from 'date-fns'
import { getPassengerIcon } from './utils'

interface PassengerCardProps {
  passenger: any
  index: number
}

const PassengerCard = ({ passenger, index }: PassengerCardProps) => {
  const info = passenger.CustomerInfo

  return (
    <div className="border border-purple-200 rounded-xl p-6 hover:border-purple-300 transition-colors duration-200">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
          {getPassengerIcon(info.PassengerType)}
        </div>
        <div>
          <p className="font-semibold text-lg text-gray-900">
            {info.PassengerTitle} {info.PassengerFirstName}{' '}
            {info.PassengerLastName}
          </p>
          <p className="text-sm text-gray-600 capitalize">
            {info.PassengerType === 'ADT'
              ? 'Adult'
              : info.PassengerType === 'CHD'
                ? 'Child'
                : 'Infant'}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-3 text-gray-600">
          <FaTicketAlt className="w-4 h-4 text-purple-500" />
          <span>E-Ticket Number: </span>
          <span className="font-bold text-gray-900">
            {info.eTicketNumber}
          </span>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <FaTicketAlt className="w-4 h-4 text-purple-500" />
          <span>E-Ticket serial Number: </span>
          <span className="font-bold text-gray-900">
            {info.ItemRPH}
          </span>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <FaCalendarAlt className="w-4 h-4 text-purple-500" />
          <span>Date of Birth: </span>
          <span className="font-semibold text-gray-900">
            {format(new Date(info.DateOfBirth), 'MMM dd, yyyy')}
          </span>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <Shield className="w-4 h-4 text-purple-500" />
          <span>Passenger Type: </span>
          <span className="font-semibold text-gray-900 capitalize">
            {info.PassengerType === 'ADT'
              ? 'Adult'
              : info.PassengerType === 'CHD'
                ? 'Child'
                : 'Infant'}
          </span>
        </div>
      </div>

      {(info.PassportNumber || info.EmailAddress || info.PhoneNumber) && (
        <div className="mt-4 pt-4 border-t border-purple-200 grid md:grid-cols-2 gap-4 text-sm">
          {info.PassportNumber && (
            <div className="flex items-center gap-3 text-gray-600">
              <span>Passport: </span>
              <span className="font-semibold text-gray-900">
                {info.PassportNumber}
              </span>
            </div>
          )}
          {info.EmailAddress && (
            <div className="flex items-center gap-3 text-gray-600">
              <span>Email: </span>
              <span className="font-semibold text-gray-900">
                {info.EmailAddress}
              </span>
            </div>
          )}
          {info.PhoneNumber && (
            <div className="flex items-center gap-3 text-gray-600">
              <span>Phone: </span>
              <span className="font-semibold text-gray-900">
                {info.PhoneNumber}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PassengerCard
