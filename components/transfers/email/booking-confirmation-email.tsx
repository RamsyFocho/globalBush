// components/email/booking-confirmation-email.tsx
import * as React from 'react'

interface BookingConfirmationEmailProps {
  bookingData: {
    status: string
    confirmationNumber: string
    customerName: string
    transferDescription: {
      supplierName: string
      outboundDetails: {
        transferDetails: {
          origin: string
          destination: string
          pickupDate: string
          pickupTime: string
          numUnits: string
          Vehicle: string
          vehicleImage?: string
        }
        companyDetails: {
          name: string
          contactNumber: string
          emergencyContactNumber: string
          openingHours: string
        }
      }
      returnDetails?: {
        transferDetails: {
          origin: string
          destination: string
          pickupDate: string
          pickupTime: string
          numUnits: string
          Vehicle: string
          vehicleImage?: string
        }
        companyDetails: {
          name: string
          contactNumber: string
          emergencyContactNumber: string
          openingHours: string
        }
      }
    }
  }
}

export const BookingConfirmationEmail: React.FC<
  BookingConfirmationEmailProps
> = ({ bookingData }) => {
  const {
    status = 'CONFIRMED',
    confirmationNumber = 'N/A',
    customerName = 'Valued Customer',
    transferDescription = {},
  } = bookingData

  const {
    supplierName = 'Transfer Provider',
    outboundDetails = {},
    returnDetails,
  } = transferDescription

  const {
    transferDetails: outboundTransferDetails = {},
    companyDetails: outboundCompanyDetails = {},
  } = outboundDetails

  const {
    transferDetails: returnTransferDetails = {},
    companyDetails: returnCompanyDetails = {},
  } = returnDetails || {}

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not specified'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch (error) {
      return dateString
    }
  }

  const formatTime = (timeString: string) => {
    if (!timeString) return 'Not specified'
    try {
      return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    } catch (error) {
      return timeString
    }
  }
  const baseUrl = process.env.BASE_URL || 'https://globalbushtravel.com'
  const cancellationLink = `${baseUrl}/transfers/cancel-booking?confirmation_id=${confirmationNumber}`

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
        padding: '20px',
        backgroundColor: '#f9fafb',
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: '#1e40af',
          padding: '20px',
          textAlign: 'center',
          borderRadius: '8px 8px 0 0',
        }}
      >
        <h1 style={{ color: 'white', margin: 0, fontSize: '24px' }}>
          Global Bush Travel
        </h1>
        <p style={{ color: '#dbeafe', margin: '5px 0 0 0', fontSize: '16px' }}>
          Your Journey, Our Priority
        </p>
      </div>

      {/* Main Content */}
      <div
        style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '0 0 8px 8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        }}
      >
        {/* Status Banner */}
        <div
          style={{
            backgroundColor: status === 'CONFIRMED' ? '#d1fae5' : '#fef3c7',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '25px',
            border: `2px solid ${status === 'CONFIRMED' ? '#10b981' : '#f59e0b'}`,
          }}
        >
          <h2
            style={{
              color: status === 'CONFIRMED' ? '#065f46' : '#92400e',
              margin: 0,
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            {status === 'CONFIRMED' ? '✓' : '⏳'}
            Booking {status === 'CONFIRMED' ? 'Confirmed!' : 'Processing'}
          </h2>
        </div>

        {/* Confirmation Details */}
        <div style={{ marginBottom: '25px' }}>
          <h3
            style={{
              color: '#1f2937',
              borderBottom: '2px solid #e5e7eb',
              paddingBottom: '8px',
              fontSize: '18px',
            }}
          >
            Booking Details
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginTop: '15px',
            }}
          >
            <div>
              <strong>Confirmation Number:</strong>
              <br />
              <span
                style={{
                  fontSize: '18px',
                  color: '#1e40af',
                  fontWeight: 'bold',
                }}
              >
                {confirmationNumber}
              </span>
            </div>
            <div>
              <strong>Customer Name:</strong>
              <br />
              {customerName}
            </div>
            <div>
              <strong>Supplier:</strong>
              <br />
              {supplierName}
            </div>
            <div>
              <strong>Status:</strong>
              <br />
              <span
                style={{
                  color: status === 'CONFIRMED' ? '#059669' : '#d97706',
                  fontWeight: 'bold',
                }}
              >
                {status}
              </span>
            </div>
          </div>
        </div>

        {/* Outbound Transfer */}
        <div style={{ marginBottom: '25px' }}>
          <h3
            style={{
              color: '#1f2937',
              borderBottom: '2px solid #e5e7eb',
              paddingBottom: '8px',
              fontSize: '18px',
            }}
          >
            Outbound Transfer
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginTop: '15px',
            }}
          >
            <div>
              <strong>From:</strong>
              <br />
              {outboundTransferDetails.origin || 'Not specified'}
            </div>
            <div>
              <strong>To:</strong>
              <br />
              {outboundTransferDetails.destination || 'Not specified'}
            </div>
            <div>
              <strong>Date:</strong>
              <br />
              {formatDate(outboundTransferDetails.pickupDate || '')}
            </div>
            <div>
              <strong>Time:</strong>
              <br />
              {formatTime(outboundTransferDetails.pickupTime || '')}
            </div>
            <div>
              <strong>Vehicle:</strong>
              <br />
              {outboundTransferDetails.Vehicle || 'Not specified'}
            </div>
            <div>
              <strong>Passengers:</strong>
              <br />
              {outboundTransferDetails.numUnits || '1'} unit(s)
            </div>
          </div>
        </div>

        {/* Return Transfer if exists */}
        {returnDetails && (
          <div style={{ marginBottom: '25px' }}>
            <h3
              style={{
                color: '#1f2937',
                borderBottom: '2px solid #e5e7eb',
                paddingBottom: '8px',
                fontSize: '18px',
              }}
            >
              Return Transfer
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '15px',
                marginTop: '15px',
              }}
            >
              <div>
                <strong>From:</strong>
                <br />
                {returnTransferDetails.origin || 'Not specified'}
              </div>
              <div>
                <strong>To:</strong>
                <br />
                {returnTransferDetails.destination || 'Not specified'}
              </div>
              <div>
                <strong>Date:</strong>
                <br />
                {formatDate(returnTransferDetails.pickupDate || '')}
              </div>
              <div>
                <strong>Time:</strong>
                <br />
                {formatTime(returnTransferDetails.pickupTime || '')}
              </div>
              <div>
                <strong>Vehicle:</strong>
                <br />
                {returnTransferDetails.Vehicle || 'Not specified'}
              </div>
              <div>
                <strong>Passengers:</strong>
                <br />
                {returnTransferDetails.numUnits || '1'} unit(s)
              </div>
            </div>
          </div>
        )}

        {/* Contact Information */}
        <div style={{ marginBottom: '25px' }}>
          <h3
            style={{
              color: '#1f2937',
              borderBottom: '2px solid #e5e7eb',
              paddingBottom: '8px',
              fontSize: '18px',
            }}
          >
            Contact Information
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginTop: '15px',
            }}
          >
            <div>
              <strong>Contact Number:</strong>
              <br />
              {outboundCompanyDetails.contactNumber || 'Not available'}
            </div>
            <div>
              <strong>Emergency Contact:</strong>
              <br />
              <span style={{ color: '#dc2626', fontWeight: 'bold' }}>
                {outboundCompanyDetails.emergencyContactNumber ||
                  'Not available'}
              </span>
            </div>
            <div>
              <strong>Opening Hours:</strong>
              <br />
              {outboundCompanyDetails.openingHours || '24/7'}
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div
          style={{
            backgroundColor: '#fef3c7',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '25px',
            border: '1px solid #f59e0b',
          }}
        >
          <h4 style={{ color: '#92400e', margin: '0 0 10px 0' }}>
            📋 Important Notes
          </h4>
          <ul style={{ color: '#92400e', margin: 0, paddingLeft: '20px' }}>
            <li>
              Please be ready 15 minutes before your scheduled pickup time
            </li>
            <li>Have your confirmation number and ID ready</li>
            <li>Contact the supplier directly for any changes or updates</li>
            <li>Keep the emergency contact number handy during your travel</li>
          </ul>
        </div>

        {/* Cancellation Section */}
        <div
          style={{
            backgroundColor: '#fef2f2',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid #fecaca',
            textAlign: 'center',
          }}
        >
          <h4 style={{ color: '#dc2626', margin: '0 0 15px 0' }}>
            Need to cancel your booking?
          </h4>
          <p style={{ color: '#7f1d1d', margin: '0 0 15px 0' }}>
            You can cancel your booking free of charge up to 24 hours before
            pickup time.
          </p>
          <a
            href={cancellationLink}
            style={{
              display: 'inline-block',
              backgroundColor: '#dc2626',
              color: 'white',
              padding: '12px 24px',
              textDecoration: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              fontSize: '16px',
            }}
          >
            Cancel Booking
          </a>
          <p
            style={{ color: '#7f1d1d', fontSize: '12px', margin: '10px 0 0 0' }}
          >
            Confirmation ID: {confirmationNumber}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          backgroundColor: '#1f2937',
          color: 'white',
          padding: '30px',
          borderRadius: '8px',
          marginTop: '20px',
          textAlign: 'center',
        }}
      >
        <h3 style={{ color: '#fbbf24', margin: '0 0 15px 0' }}>
          Global Bush Travel Contact
        </h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginBottom: '20px',
          }}
        >
          <div>
            <strong>📞 Customer Service</strong>
            <br />
            (+237) 233 47 70 00
            <br />
            (+237) 677 24 66 24
          </div>
          <div>
            <strong>📧 Email</strong>
            <br />
            info@globalbushtratour.com
          </div>
          <div>
            <strong>🌐 Website</strong>
            <br />
            www.globalbushtravel.com
          </div>
          <div>
            <strong>🕒 Business Hours</strong>
            <br />
            24/7 Customer Support
            <br />
            Monday - Sunday
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#374151',
            padding: '15px',
            borderRadius: '6px',
            marginTop: '15px',
          }}
        >
          <strong>📍 Global Bush Travel Headquarters</strong>
          <br />
          Carrefour Eto'o Bonamoussadi
          <br />
          Douala Cameroon
        </div>

        <div
          style={{
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid #4b5563',
          }}
        >
          <p style={{ margin: '5px 0', fontSize: '12px', color: '#9ca3af' }}>
            © {new Date().getFullYear()} Global Bush Travel. All rights
            reserved.
          </p>
          <p style={{ margin: '5px 0', fontSize: '12px', color: '#9ca3af' }}>
            This email was sent to you as part of your booking confirmation.
          </p>
        </div>
      </div>
    </div>
  )
}
