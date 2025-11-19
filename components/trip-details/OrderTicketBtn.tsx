// components/trip-details/OrderTicketBtn.tsx
'use client'

import { useState, forwardRef, useImperativeHandle } from 'react'
import { useRouter } from 'next/navigation'
import { Ticket } from 'lucide-react'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

interface OrderTicketButtonProps {
  tripId: string
  itineraryInfo: any
  onPaymentInitiated: () => void
}

const OrderTicketButton = forwardRef(function OrderTicketButton({
  tripId,
  itineraryInfo,
  onPaymentInitiated,
}: OrderTicketButtonProps, ref) {
  const [orderingTicket, setOrderingTicket] = useState(false)
  const router = useRouter()

  const handleOrderTicket = async () => {
    // Just trigger the payment modal, don't process ticket order yet
    onPaymentInitiated()
  }

  // Expose processTicketOrder method to parent component via ref
  useImperativeHandle(ref, () => ({
    processTicketOrder
  }))

  // This function will be called from the parent component after successful payment
  const processTicketOrder = async (paymentData: any) => {
    try {
      console.log('🎫 Starting ticket order process with payment data:', paymentData)
      setOrderingTicket(true)

      // Extract customer details from itineraryInfo
      const customerInfo = itineraryInfo.CustomerInfos[0]?.CustomerInfo
      const flightDetails = itineraryInfo.ReservationItems.map(
        (item: any) =>
          `${item.ReservationItem.DepartureAirportLocationCode} → ${item.ReservationItem.ArrivalAirportLocationCode}`
      ).join(' | ')

      const departureDate =
        itineraryInfo.ReservationItems[0]?.ReservationItem.DepartureDateTime
      const totalAmount = itineraryInfo.ItineraryPricing.TotalFare.Amount

      if (!customerInfo) {
        throw new Error('Customer information not found')
      }

      // Include payment data in the ticket order request
      const requestBody = {
        ...itineraryInfo,
        paymentDetails: {
          provider: paymentData.paymentProvider,
          momoNumber: paymentData.momoNumber,
          customerName: paymentData.customerName,
          customerEmail: paymentData.customerEmail,
          amount: paymentData.amount,
          transactionId: paymentData.transactionId
        }
      }

      console.log('🎫 Calling order ticket API for trip:', tripId)
      const response = await fetch(`/api/travelopro/order-ticket/${tripId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('❌ Order ticket API error:', errorData)
        throw new Error(errorData.error?.message || 'Failed to order ticket')
      }

      const result = await response.json()
      console.log('🎫 Order ticket API response:', result)

      if (result.success) {
        toast.dismiss() // Dismiss the processing toast
        toast.success('Ticket ordered successfully!', {
          position: 'top-right',
          autoClose: 3000,
        })

        console.log('✅ Ticket successfully issued! PNR:', result.pnr)

        // Redirect after success
        setTimeout(() => {
          router.push('/')
        }, 3000)
      } else {
        throw new Error(result.error?.message || 'Failed to order ticket')
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Failed to order ticket. Please try again.'

      toast.error(errorMessage, {
        position: 'top-right',
        autoClose: 5000,
      })
      throw err // Re-throw to handle in parent component
    } finally {
      setOrderingTicket(false)
    }
  }

  return (
    <button
      onClick={handleOrderTicket}
      disabled={orderingTicket}
      className="w-full bg-primary hover:bg-primary/90 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-[1.02] disabled:hover:scale-100"
    >
      <Ticket className="w-5 h-5" />
      {orderingTicket ? 'Processing...' : 'Order Ticket & Pay'}
    </button>
  )
})

export default OrderTicketButton