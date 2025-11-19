// components/Hotel/email/hotel-booking-confirmation-email.tsx
import React from 'react';

interface BookingData {
  status: string
  supplierConfirmationNum: string
  referenceNum: string
  clientRefNum: string
  productId: string
  roomBookDetails: {
    hotelId: string
    hotelName: string
    address: string
    latitude: string
    longitude: string
    postalCode: string
    email: string
    phone: string
    image: string | null
    city: string
    country: string
    rating: string
    checkIn: string
    checkOut: string
    days: string
    currency: string
    NetPrice: string
    fareType: string
    cancellationPolicy: string
    cancelReferenceNum: string | null
    customerEmail: string | null
    customerPhone: string
    bookingDateTime: string
    rooms: Array<{
      name: string
      description: string
      boardType: string
      paxDetails: {
        name: string[]
      }
    }>
  }
  error: string
}

interface BookingConfirmationProps {
  bookingData: BookingData
}

export function HotelBookingConfirmationEmail({ bookingData }: BookingConfirmationProps) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://globalbushtravel.com';
  const cancelUrl = `${baseUrl}/hotels/cancel?supplierConfirmationNum=${encodeURIComponent(bookingData.supplierConfirmationNum)}&referenceNum=${encodeURIComponent(bookingData.referenceNum)}`;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: string, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(parseFloat(amount));
  };

  const getCancellationPolicySummary = () => {
    const policies = bookingData.roomBookDetails.cancellationPolicy.split('|t|');
    return policies[0];
  };

  const getTotalGuests = () => {
    return bookingData.roomBookDetails.rooms.reduce((total, room) => {
      return total + room.paxDetails.name.length;
    }, 0);
  };

  const getChildrenCount = () => {
    return bookingData.roomBookDetails.rooms.reduce((count, room) => {
      return count + room.paxDetails.name.filter((name) => name.includes('(age')).length;
    }, 0);
  };

  const getAdultsCount = () => {
    return getTotalGuests() - getChildrenCount();
  };

  
  const styles = {
    container: {
      maxWidth: '600px',
      margin: '0 auto',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
      fontFamily: 'Arial, sans-serif',
    },
    header: {
      padding: '24px',
      borderBottom: '1px solid #e5e7eb',
      textAlign: 'center' as const,
    },
    section: {
      padding: '24px',
      borderBottom: '1px solid #e5e7eb',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(1, 1fr)',
      gap: '16px',
    },
    flexBetween: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    button: {
      display: 'inline-block',
      backgroundColor: '#dc2626',
      color: 'white',
      padding: '12px 24px',
      borderRadius: '8px',
      textDecoration: 'none',
      textAlign: 'center' as const,
      fontWeight: '600',
    }
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.header}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', margin: '0 0 8px 0' }}>
          <img src="https://globalbushtravel.com/og-image.png" alt="Global Bush Travel & Tours" />  Global Bush Travel & Tours
          </h1>
          <p style={{ color: '#6b7280', margin: 0 }}>Your trusted travel partner</p>
        </div>

        <div style={{ padding: '32px 0' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827', margin: '0 0 8px 0' }}>
            Thanks! Your booking is confirmed
          </h1>
          <p style={{ fontSize: '18px', color: '#6b7280', margin: 0 }}>
            at {bookingData.roomBookDetails.hotelName}
          </p>
        </div>
      </div>

      
      <div style={{ ...styles.section, backgroundColor: '#f9fafb' }}>
        <div style={styles.grid}>
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px', fontWeight: '500', margin: '0 0 4px 0' }}>
              Confirmation Number
            </p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827', margin: 0 }}>
              {bookingData.clientRefNum}
            </p>
          </div>
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px', fontWeight: '500', margin: '0 0 4px 0' }}>PIN Code</p>
            <p style={{ fontSize: '18px', fontWeight: '600', color: '#374151', margin: 0 }}>1038</p>
            <p style={{ fontSize: '12px', color: '#6b7280', margin: '4px 0 0 0' }}>Keep this confidential</p>
          </div>
        </div>
      </div>

      {/* Hotel Information */}
      <div style={styles.section}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827', margin: '0 0 16px 0' }}>
          {bookingData.roomBookDetails.hotelName}
        </h2>
        
        <div style={styles.grid}>
          <div>
            <p style={{ color: '#374151', fontWeight: '500', margin: '0 0 8px 0' }}>Address</p>
            <p style={{ color: '#6b7280', margin: '0 0 4px 0' }}>
              {bookingData.roomBookDetails.address}
            </p>
            <p style={{ color: '#6b7280', margin: 0 }}>
              {bookingData.roomBookDetails.city}, {bookingData.roomBookDetails.country}
            </p>
          </div>
          
          <div>
            <p style={{ color: '#374151', fontWeight: '500', margin: '0 0 8px 0' }}>Phone</p>
            <p style={{ color: '#6b7280', margin: 0 }}>
              {bookingData.roomBookDetails.phone}
            </p>
          </div>

          <div>
            <p style={{ color: '#374151', fontWeight: '500', margin: '0 0 8px 0' }}>Email</p>
            <p style={{ color: '#6b7280', margin: 0 }}>
              {bookingData.roomBookDetails.email}
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: '#dbeafe', border: '1px solid #93c5fd', borderRadius: '8px', padding: '16px', marginTop: '16px' }}>
          <h3 style={{ fontWeight: '600', color: '#1e40af', margin: '0 0 8px 0' }}>Getting Into the Property</h3>
          <p style={{ color: '#1e40af', margin: 0, fontSize: '14px' }}>
            The property will send you check-in instructions by email before your arrival.
          </p>
        </div>
      </div>

      {/* Reservation Details */}
      <div style={styles.section}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827', margin: '0 0 24px 0' }}>
          Reservation Details
        </h2>
        
        <div style={styles.grid}>
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px', fontWeight: '500', margin: '0 0 4px 0' }}>Check-in</p>
            <p style={{ color: '#111827', fontWeight: '600', margin: '0 0 4px 0' }}>
              {formatDate(bookingData.roomBookDetails.checkIn)}
            </p>
            <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>From 2:00 PM</p>
          </div>
          
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px', fontWeight: '500', margin: '0 0 4px 0' }}>Check-out</p>
            <p style={{ color: '#111827', fontWeight: '600', margin: '0 0 4px 0' }}>
              {formatDate(bookingData.roomBookDetails.checkOut)}
            </p>
            <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Until 12:00 PM</p>
          </div>

          <div>
            <p style={{ color: '#6b7280', fontSize: '14px', fontWeight: '500', margin: '0 0 4px 0' }}>Your reservation</p>
            <p style={{ color: '#111827', fontWeight: '600', margin: 0 }}>
              {bookingData.roomBookDetails.days} night
              {parseInt(bookingData.roomBookDetails.days) > 1 ? 's' : ''}
            </p>
          </div>
          
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px', fontWeight: '500', margin: '0 0 4px 0' }}>You booked for</p>
            <p style={{ color: '#111827', fontWeight: '600', margin: 0 }}>
              {getAdultsCount()} adult{getAdultsCount() > 1 ? 's' : ''}, {getChildrenCount()} child{getChildrenCount() > 1 ? 'ren' : ''}
            </p>
          </div>
        </div>
      </div>

      
      <div style={styles.section}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827', margin: '0 0 16px 0' }}>
          Room Details
        </h2>
        <div style={styles.grid}>
          {bookingData.roomBookDetails.rooms.map((room, roomIndex) => (
            <div key={roomIndex} style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '16px', marginBottom: '16px' }}>
              <h3 style={{ fontWeight: '600', color: '#111827', margin: '0 0 8px 0' }}>
                {room.name}
              </h3>
              <p style={{ color: '#6b7280', fontSize: '14px', margin: '0 0 12px 0' }}>
                {room.description}
              </p>
              
              <div>
                <p style={{ color: '#374151', fontWeight: '500', margin: '0 0 8px 0' }}>Guests in this room:</p>
                {room.paxDetails.name.map((guest, guestIndex) => (
                  <p key={guestIndex} style={{ color: '#6b7280', fontSize: '14px', margin: '0 0 4px 0' }}>
                    • {guest}
                  </p>
                ))}
              </div>
              
              <p style={{ color: '#7c3aed', fontWeight: '500', fontSize: '14px', margin: '8px 0 0 0' }}>
                {room.boardType}
              </p>
            </div>
          ))}
        </div>
      </div>

      
      <div style={styles.section}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827', margin: '0 0 16px 0' }}>
          Price Details
        </h2>
        <div style={styles.grid}>
          <div style={styles.flexBetween}>
            <span style={{ color: '#6b7280' }}>
              Room Total ({bookingData.roomBookDetails.days} night{parseInt(bookingData.roomBookDetails.days) > 1 ? 's' : ''})
            </span>
            <span style={{ fontWeight: '600' }}>
              {formatCurrency(bookingData.roomBookDetails.NetPrice, bookingData.roomBookDetails.currency)}
            </span>
          </div>
          <div style={styles.flexBetween}>
            <span style={{ color: '#6b7280' }}>Taxes & Fees</span>
            <span style={{ color: '#6b7280' }}>Included</span>
          </div>
          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '12px', marginTop: '8px' }}>
            <div style={styles.flexBetween}>
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>Total Price</span>
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
                {formatCurrency(bookingData.roomBookDetails.NetPrice, bookingData.roomBookDetails.currency)}
              </span>
            </div>
          </div>
        </div>
        
        <div style={{ backgroundColor: '#dcfce7', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '12px', marginTop: '16px' }}>
          <p style={{ color: '#166534', fontSize: '14px', textAlign: 'center', margin: 0 }}>
            ✅ You've paid {formatCurrency(bookingData.roomBookDetails.NetPrice, bookingData.roomBookDetails.currency)}
          </p>
        </div>
      </div>

      
      <div style={{ ...styles.section, backgroundColor: '#fffbeb', borderColor: '#fed7aa' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#92400e', margin: '0 0 16px 0' }}>
          Cancellation Policy
        </h2>
        <p style={{ color: '#92400e', margin: '0 0 16px 0' }}>
          {getCancellationPolicySummary()}
        </p>
        <div style={{ backgroundColor: 'white', border: '1px solid #fdba74', borderRadius: '8px', padding: '16px' }}>
          <p style={{ color: '#92400e', fontSize: '14px', margin: 0 }}>
            <strong>Important:</strong> This booking is {bookingData.roomBookDetails.fareType.toLowerCase()}.
            {bookingData.roomBookDetails.fareType === 'Non-Refundable' &&
              ' The total price of the reservation will be charged if canceled.'}
          </p>
        </div>
      </div>

      
      <div style={{ ...styles.section, backgroundColor: '#fef2f2', borderColor: '#fecaca' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#991b1b', margin: '0 0 16px 0' }}>
          Need to Cancel?
        </h2>
        <p style={{ color: '#991b1b', fontSize: '14px', margin: '0 0 16px 0' }}>
          You can cancel your booking by clicking the button below. Please note cancellation fees may apply based on the policy.
        </p>
        <a href={cancelUrl} style={styles.button}>
          Cancel Booking
        </a>
      </div>

      
      <div style={{ ...styles.section, backgroundColor: '#f9fafb' }}>
        <div style={styles.grid}>
          <div>
            <h3 style={{ fontWeight: 'bold', color: '#111827', margin: '0 0 16px 0' }}>
              Global Bush Travel & Tours
            </h3>
            <div style={styles.grid}>
              <div>
                <p style={{ color: '#374151', fontWeight: '500', margin: '0 0 4px 0' }}>Address</p>
                <p style={{ color: '#6b7280', fontSize: '14px', margin: '0 0 4px 0' }}>Bonamoussadi Douala</p>
                <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Carrefour Eto'o Bonamoussadi</p>
              </div>
              <div>
                <p style={{ color: '#374151', fontWeight: '500', margin: '0 0 4px 0' }}>Phone</p>
                <p style={{ color: '#6b7280', fontSize: '14px', margin: '0 0 4px 0' }}>(+237) 233 47 70 00</p>
                <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>(+237) 677 24 66 24</p>
              </div>
              <div>
                <p style={{ color: '#374151', fontWeight: '500', margin: '0 0 4px 0' }}>Email</p>
                <a href="mailto:info@globalbushtratour.com" style={{ color: '#6b7280', fontSize: '14px', textDecoration: 'none' }}>
                  info@globalbushtratour.com
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '24px', marginTop: '24px', textAlign: 'center' as const }}>
          <p style={{ color: '#6b7280', fontSize: '12px', margin: '0 0 4px 0' }}>
            Copyright © 2024 Global Bush Travel & Tours. All rights reserved.
          </p>
          <p style={{ color: '#6b7280', fontSize: '12px', margin: 0 }}>
            When communicating with your booked accommodations, you're agreeing to the processing of the communications as set out in our Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}