import type { CarRentalEmailData } from '@/lib/types'

interface CarRentalConfirmationEmailProps {
  bookingData: CarRentalEmailData
}

export const CarRentalConfirmationEmail: React.FC<CarRentalConfirmationEmailProps> = ({
  bookingData,
}) => {
  const rental = bookingData?.rentalDetails || {}

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Not specified'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch (e) {
      return dateString as string
    }
  }

  const formatDateTime = (dateTimeString?: string) => {
    if (!dateTimeString) return 'Not specified'
    try {
      return new Date(dateTimeString).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch (e) {
      return dateTimeString as string
    }
  }

  const baseUrl = process.env.BASE_URL || 'https://globalbushtravel.com'
  const cancellationLink = `${baseUrl}/car-rentals/cancel?confirmationNumber=${encodeURIComponent(
    bookingData?.confirmationNumber || ''
  )}&referenceNum=${encodeURIComponent(bookingData?.referenceNum || '')}`

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '700px',
        margin: '0 auto',
        padding: '20px',
        backgroundColor: '#f9fafb',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(90deg,#6d28d9,#4c1d95)',
          padding: '20px',
          textAlign: 'center',
          borderRadius: '8px 8px 0 0',
        }}
      >
        <h1 style={{ color: 'white', margin: 0, fontSize: '22px' }}>Car Rental Confirmed</h1>
        <p style={{ color: '#ddd6fe', margin: '6px 0 0 0' }}>
          Your {rental?.carModel || 'vehicle'} rental is confirmed.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '0 0 8px 8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.06)',
        }}
      >
        {/* References */}
        <div
          style={{
            backgroundColor: '#f5f3ff',
            padding: '16px',
            borderRadius: '6px',
            marginBottom: '24px',
            border: '1px solid #e9d5ff',
          }}
        >
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#6b21a8', fontWeight: '600' }}>
            Confirmation Number
          </p>
          <p style={{ margin: '0', fontSize: '20px', fontWeight: 'bold', color: '#4c1d95' }}>
            {bookingData?.confirmationNumber || 'N/A'}
          </p>
          <p style={{ margin: '12px 0 0 0', fontSize: '13px', color: '#6b21a8' }}>
            Reference: <strong>{bookingData?.referenceNum || 'N/A'}</strong>
          </p>
        </div>

        {/* Rental Details */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '12px' }}>
            Rental Details
          </h2>
          
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tr>
              <td style={{ padding: '8px 0', color: '#6b7280', fontSize: '14px' }}>Vehicle:</td>
              <td style={{ padding: '8px 0', color: '#1f2937', fontSize: '14px', fontWeight: '600' }}>
                {rental?.carBrand} {rental?.carModel}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', color: '#6b7280', fontSize: '14px' }}>Category:</td>
              <td style={{ padding: '8px 0', color: '#1f2937', fontSize: '14px' }}>
                {rental?.category || 'Standard'}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', color: '#6b7280', fontSize: '14px' }}>Pickup:</td>
              <td style={{ padding: '8px 0', color: '#1f2937', fontSize: '14px' }}>
                {formatDateTime(rental?.pickupDate)} - {rental?.pickupLocation}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', color: '#6b7280', fontSize: '14px' }}>Dropoff:</td>
              <td style={{ padding: '8px 0', color: '#1f2937', fontSize: '14px' }}>
                {formatDateTime(rental?.dropoffDate)} - {rental?.dropoffLocation}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', color: '#6b7280', fontSize: '14px' }}>Duration:</td>
              <td style={{ padding: '8px 0', color: '#1f2937', fontSize: '14px' }}>
                {rental?.days || 'N/A'} days
              </td>
            </tr>
          </table>
        </div>

        {/* Driver Details */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '12px' }}>
            Driver Information
          </h2>
          <p style={{ margin: '4px 0', color: '#1f2937', fontSize: '14px' }}>
            <strong>Name:</strong> {rental?.driverTitle} {rental?.driverFirstName} {rental?.driverLastName}
          </p>
          <p style={{ margin: '4px 0', color: '#1f2937', fontSize: '14px' }}>
            <strong>Email:</strong> {rental?.driverEmail}
          </p>
          <p style={{ margin: '4px 0', color: '#1f2937', fontSize: '14px' }}>
            <strong>Phone:</strong> {rental?.driverPhone}
          </p>
        </div>

        {/* Price Summary */}
        <div
          style={{
            backgroundColor: '#f3f4f6',
            padding: '16px',
            borderRadius: '6px',
            marginBottom: '24px',
          }}
        >
          <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '12px' }}>
            Price Summary
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#6b7280', fontSize: '14px' }}>Rental Price:</span>
            <span style={{ color: '#1f2937', fontSize: '14px', fontWeight: '600' }}>
              {rental?.currency} {rental?.basePrice}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#6b7280', fontSize: '14px' }}>Taxes & Fees:</span>
            <span style={{ color: '#1f2937', fontSize: '14px' }}>
              {rental?.currency} {rental?.taxes || '0.00'}
            </span>
          </div>
          <div
            style={{
              borderTop: '2px solid #d1d5db',
              paddingTop: '8px',
              marginTop: '8px',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ color: '#1f2937', fontSize: '16px', fontWeight: 'bold' }}>
              Total Price:
            </span>
            <span style={{ color: '#6d28d9', fontSize: '18px', fontWeight: 'bold' }}>
              {rental?.currency} {rental?.totalPrice || rental?.netPrice}
            </span>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div
          style={{
            backgroundColor: '#fef3c7',
            padding: '16px',
            borderRadius: '6px',
            border: '1px solid #fbbf24',
            marginBottom: '24px',
          }}
        >
          <h3 style={{ fontSize: '16px', color: '#92400e', marginBottom: '8px' }}>
            Cancellation Policy
          </h3>
          <p style={{ margin: 0, color: '#78350f', fontSize: '14px' }}>
            {rental?.cancellationPolicy || 'Please check with the rental company for cancellation terms.'}
          </p>
        </div>

        {/* Actions */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <a
            href={cancellationLink}
            style={{
              display: 'inline-block',
              backgroundColor: '#dc2626',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '14px',
              marginBottom: '12px',
            }}
          >
            Cancel Booking
          </a>
          <p style={{ margin: '12px 0 0 0', fontSize: '13px', color: '#6b7280' }}>
            Need help? Contact us at support@globalbushtravel.com
          </p>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: '32px',
            paddingTop: '16px',
            borderTop: '1px solid #e5e7eb',
            textAlign: 'center',
          }}
        >
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#6b7280' }}>
            Thank you for choosing Global Bush Travel
          </p>
          <p style={{ margin: 0, fontSize: '12px', color: '#9ca3af' }}>
            This is an automated email. Please do not reply.
          </p>
        </div>
      </div>
    </div>
  )
}

