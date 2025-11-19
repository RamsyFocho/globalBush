import { PackageBookingSubmitType } from '../travelopro/flight-module/types'

export function transformPackageBooking(
  payload: any,
  res: any,
  bookingReq: any
): PackageBookingSubmitType {
  const activity = payload.activities[0] // Assuming single activity for simplicity
  const leadPassenger = payload.lead_passanger
  return {
    bookingReference: res.confirmationNumber || payload.client_reference,
    packageId: activity.option_code,
    packageName: res.activities[0].activityName || '', // From res, as not in payload
    destination: bookingReq.destination,
    from: bookingReq.from,
    to: bookingReq.to,
    duration: (() => {
      // Calculate duration in days (inclusive) between from and to
      const from = bookingReq.from
      const to = bookingReq.to
      if (!from || !to) return 1
      try {
        const fromDate = new Date(from)
        const toDate = new Date(to)
        // Add 1 to include both from and to as full days if to >= from
        const diffTime = toDate.getTime() - fromDate.getTime()
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1
        return diffDays > 0 ? diffDays : 1
      } catch {
        return 1
      }
    })(),
    travelers: activity.paxes.adult.first_name.length, // Number of adults
    totalAmount: bookingReq.totalAmount,
    currency: bookingReq.currency,
    paymentStatus: undefined, // Not available
    status: res.status.toUpperCase() as 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'FAILED',
    user: {
      firstName: leadPassenger.first_name,
      lastName: leadPassenger.last_name,
      email: leadPassenger.email_id,
      phone: leadPassenger.phone,
    },
    // payment: {
    //   amount: bookingReq.totalAmount, 
    //   currency: bookingReq.currency, 
    //   paymentMethod: '', // Not available
    //   paymentProvider: '', // Not available
    //   referenceId: undefined, // Not available
    //   status: 'PENDING', // Default
    //   processedAt: undefined, // Not available
    //   description: undefined, // Not available
    // },
  }
}
