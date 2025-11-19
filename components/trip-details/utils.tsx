// components/trip/utils.tsx
import { FaUserAlt, FaChild, FaBaby, FaUser } from 'react-icons/fa'

export const getPassengerIcon = (type: string) => {
  switch (type) {
    case 'ADT':
      return <FaUserAlt className="w-4 h-4" />
    case 'CHD':
      return <FaChild className="w-4 h-4" />
    case 'INF':
      return <FaBaby className="w-4 h-4" />
    default:
      return <FaUser className="w-4 h-4" />
  }
}

export const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'confirmed':
    case 'booked':
      return 'bg-green-100 text-green-800 border-green-200'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    case 'cancelled':
      return 'bg-red-100 text-red-800 border-red-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

export const formatFrancs = (amount: string) => {
  const numberAmount = parseFloat(amount)
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numberAmount)
}
