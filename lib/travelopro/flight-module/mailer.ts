import nodemailer from 'nodemailer'

// Email transporter configuration
const credentials = {
  user: process.env.GLOBAL_BUSH_BACK_OFFICE_EMAIL,
  pass: process.env.GLOBAL_BUSH_BACK_OFFICE_PASSWORD,
}

export const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: credentials,
})

// Helper functions for formatting
function formatFrancs(amount: string): string {
  return parseFloat(amount).toLocaleString('fr-FR')
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatDuration(minutes: string): string {
  const mins = parseInt(minutes)
  const hours = Math.floor(mins / 60)
  const remainingMins = mins % 60
  return `${hours}h ${remainingMins}m`
}

function getPassengerIcon(passengerType: string): string {
  switch (passengerType) {
    case 'ADT':
      return '👤'
    case 'CHD':
      return '👦'
    case 'INF':
      return '👶'
    default:
      return '👤'
  }
}

function getPassengerType(passengerType: string): string {
  switch (passengerType) {
    case 'ADT':
      return 'Adult'
    case 'CHD':
      return 'Child'
    case 'INF':
      return 'Infant'
    default:
      return passengerType
  }
}

// Function to send booking confirmation email with complete itinerary
export async function sendBookingConfirmationEmail(
  customerEmail: string,
  itineraryInfo: any,
  bookingDetails: {
    uniqueId: string
    pnr?: string
  }
) {
  const cancellationLink = `${process.env.BASE_URL}/flights/cancel-booking/${bookingDetails.uniqueId}`

  // Get primary passenger info
  const primaryPassenger = itineraryInfo.CustomerInfos[0]?.CustomerInfo
  const passengerName = primaryPassenger
    ? `${primaryPassenger.PassengerFirstName} ${primaryPassenger.PassengerLastName}`
    : 'Valued Customer'

  // Generate flight segments HTML
  const flightSegmentsHTML = itineraryInfo.ReservationItems.map(
    (item: any, index: number) => {
      const flight = item.ReservationItem
      return `
      <div class="flight-segment" style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; margin-bottom: 15px; background: #f9fafb;">
        <div class="segment-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
          <div class="airline-info" style="display: flex; align-items: center; gap: 10px;">
            <div class="airline-icon" style="width: 32px; height: 32px; background: #1e40af; color: white; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-weight: bold;">
              ${flight.MarketingAirlineCode}
            </div>
            <div>
              <div class="flight-number" style="font-weight: bold; color: #1e293b;">Flight ${flight.MarketingAirlineCode} ${flight.FlightNumber}</div>
              <div class="aircraft" style="font-size: 12px; color: #64748b;">Aircraft: ${flight.AirEquipmentType}</div>
            </div>
          </div>
          <div class="duration" style="text-align: center;">
            <div class="duration-text" style="font-size: 12px; color: #64748b;">Duration</div>
            <div class="duration-value" style="font-weight: bold; color: #1e293b;">${formatDuration(flight.JourneyDuration)}</div>
          </div>
        </div>

        <div class="route-info" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
          <div class="departure" style="text-align: center; flex: 1;">
            <div class="time" style="font-size: 18px; font-weight: bold; color: #1e293b;">${new Date(flight.DepartureDateTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
            <div class="date" style="font-size: 12px; color: #64748b;">${new Date(flight.DepartureDateTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
            <div class="airport" style="font-weight: 600; color: #374151;">${flight.DepartureAirportLocationCode}</div>
            ${flight.DepartureTerminal ? `<div class="terminal" style="font-size: 11px; color: #6b7280;">Terminal ${flight.DepartureTerminal}</div>` : ''}
          </div>

          <div class="connection" style="flex: 1; text-align: center; position: relative;">
            <div class="connection-line" style="height: 2px; background: #cbd5e1; position: absolute; top: 50%; left: 0; right: 0; transform: translateY(-50%);"></div>
            <div class="plane-icon" style="background: white; padding: 0 10px; position: relative; z-index: 1;">
              ✈️
            </div>
          </div>

          <div class="arrival" style="text-align: center; flex: 1;">
            <div class="time" style="font-size: 18px; font-weight: bold; color: #1e293b;">${new Date(flight.ArrivalDateTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
            <div class="date" style="font-size: 12px; color: #64748b;">${new Date(flight.ArrivalDateTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
            <div class="airport" style="font-weight: 600; color: #374151;">${flight.ArrivalAirportLocationCode}</div>
            ${flight.ArrivalTerminal ? `<div class="terminal" style="font-size: 11px; color: #6b7280;">Terminal ${flight.ArrivalTerminal}</div>` : ''}
          </div>
        </div>

        <div class="flight-details" style="display: flex; justify-content: space-between; font-size: 12px; color: #64748b; border-top: 1px solid #e5e7eb; padding-top: 10px;">
          <div class="class-info">
            <span style="font-weight: 600;">Class:</span> ${flight.ResBookDesigCode}
          </div>
          <div class="baggage-info">
            <span style="font-weight: 600;">Baggage:</span> ${flight.Baggage}
          </div>
          <div class="stops-info">
            <span style="font-weight: 600;">Stops:</span> ${flight.StopQuantity}
          </div>
        </div>
      </div>
    `
    }
  ).join('')

  // Generate passengers HTML
  const passengersHTML = itineraryInfo.CustomerInfos.map(
    (customer: any, idx: number) => {
      const cust = customer.CustomerInfo
      return `
      <div class="passenger-card" style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 10px; background: white;">
        <div class="passenger-header" style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
          <div class="passenger-icon" style="width: 24px; height: 24px; background: #8b5cf6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px;">
            ${getPassengerIcon(cust.PassengerType)}
          </div>
          <div>
            <div class="passenger-name" style="font-weight: bold; color: #1e293b;">${cust.PassengerTitle} ${cust.PassengerFirstName} ${cust.PassengerLastName}</div>
            <div class="passenger-type" style="font-size: 12px; color: #64748b;">${getPassengerType(cust.PassengerType)}</div>
          </div>
        </div>
        <div class="passenger-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px;">
          <div><strong>Email:</strong> ${cust.EmailAddress}</div>
          <div><strong>Phone:</strong> ${cust.PhoneNumber}</div>
          <div><strong>E-Ticket:</strong> <mark><u><i>${cust.eTicketNumber}</i></u></mark></div>
          <div><strong>Ticket's serial Number:</strong> <mark><u><i>${cust.ItemRPH}</i></u></mark></div>
          ${cust.PassportNumber ? `<div><strong>Passport:</strong> ${cust.PassportNumber}</div>` : ''}
          ${cust.PassengerNationality ? `<div><strong>Nationality:</strong> ${cust.PassengerNationality}</div>` : ''}
        </div>
      </div>
    `
    }
  ).join('')

  // Generate pricing HTML
  const pricingHTML = itineraryInfo.TripDetailsPTC_FareBreakdowns.map(
    (breakdown: any, idx: number) => {
      const fare = breakdown.TripDetailsPTC_FareBreakdown
      const passengerType = getPassengerType(fare.PassengerTypeQuantity.Code)

      return `
      <div class="fare-breakdown" style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 10px; background: white;">
        <div class="passenger-type-header" style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
          <div class="passenger-icon" style="width: 20px; height: 20px; background: #8b5cf6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px;">
            ${getPassengerIcon(fare.PassengerTypeQuantity.Code)}
          </div>
          <span style="font-weight: bold; color: #1e293b;">${passengerType} × ${fare.PassengerTypeQuantity.Quantity}</span>
        </div>
        <div class="fare-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px;">
          <div style="display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dashed #e5e7eb;">
            <span>Base Fare:</span>
            <span style="font-weight: 600;">${formatFrancs(fare.TripDetailsPassengerFare.EquiFare.Amount)} FCFA</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dashed #e5e7eb;">
            <span>Tax:</span>
            <span style="font-weight: 600;">${formatFrancs(fare.TripDetailsPassengerFare.Tax.Amount)} FCFA</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dashed #e5e7eb;">
            <span>Service Tax:</span>
            <span style="font-weight: 600;">${formatFrancs(fare.TripDetailsPassengerFare.ServiceTax.Amount)} FCFA</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dashed #e5e7eb;">
            <span>Total:</span>
            <span style="font-weight: bold; color: #059669;">${formatFrancs(fare.TripDetailsPassengerFare.TotalFare.Amount)} FCFA</span>
          </div>
        </div>
      </div>
    `
    }
  ).join('')

  const totalAmount = formatFrancs(
    itineraryInfo.ItineraryPricing.TotalFare.Amount
  )

  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flight Booking Confirmation - Global Bush</title>
    <style>
      body {
        font-family: 'Helvetica Neue', Arial, sans-serif;
        line-height: 1.6;
        color: #334155;
        margin: 0;
        padding: 0;
        background-color: #f1f5f9;
      }
      .container {
        max-width: 700px;
        margin: 20px auto;
        background: #ffffff;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 6px 16px rgba(0,0,0,0.08);
      }
      .header {
        background: linear-gradient(135deg, #1e40af, #1e3a8a);
        color: #fff;
        text-align: center;
        padding: 40px 20px 30px;
      }
      .header img {
        max-width: 160px;
        margin-bottom: 15px;
      }
      .header h1 {
        font-size: 26px;
        margin: 10px 0 5px;
      }
      .header p {
        font-size: 15px;
        opacity: 0.9;
        margin: 0;
      }
      .content {
        padding: 30px 25px;
      }
      .success-badge {
        display: inline-block;
        background: #10b981;
        color: white;
        padding: 7px 18px;
        border-radius: 20px;
        font-size: 13px;
        font-weight: bold;
        margin-bottom: 20px;
      }
      h2 {
        color: #111827;
        margin-bottom: 10px;
        font-size: 20px;
      }
      p {
        margin-bottom: 18px;
        color: #475569;
        font-size: 15px;
      }
      .section {
        margin-bottom: 30px;
      }
      .section-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 2px solid #e2e8f0;
      }
      .section-icon {
        width: 32px;
        height: 32px;
        background: #8b5cf6;
        color: white;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .section-title {
        font-size: 18px;
        font-weight: bold;
        color: #1e293b;
      }
      .booking-details {
        background: #f9fafb;
        padding: 18px;
        border-radius: 10px;
        border: 1px solid #e2e8f0;
        margin-bottom: 25px;
      }
      .detail-row {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        border-bottom: 1px dashed #cbd5e1;
      }
      .detail-row:last-child {
        border-bottom: none;
      }
      .detail-label {
        font-weight: 600;
        color: #1e293b;
      }
      .detail-value {
        color: #0f172a;
        font-weight: 500;
      }
      .detail-value.amount {
        color: #059669;
        font-size: 16px;
        font-weight: bold;
      }
      .important-note {
        background: #fff7ed;
        border-left: 4px solid #f97316;
        padding: 18px;
        border-radius: 8px;
        margin-bottom: 25px;
      }
      .important-note h3 {
        margin: 0 0 12px;
        font-size: 16px;
        color: #9a3412;
      }
      .important-note ul {
        margin: 0;
        padding-left: 18px;
        color: #92400e;
        font-size: 14px;
      }
      .contact-info {
        background: #eff6ff;
        border: 1px solid #bfdbfe;
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 30px;
        font-size: 14px;
      }
      .contact-info h4 {
        margin: 0 0 10px;
        color: #1e40af;
        font-size: 15px;
      }
      .contact-info a {
        color: #1e40af;
        text-decoration: none;
      }
      .contact-info a:hover {
        text-decoration: underline;
      }
      .cancel-section {
        text-align: center;
        margin: 30px 0;
      }
      .cancel-button {
        display: inline-block;
        background: linear-gradient(135deg, #dc2626, #b91c1c);
        color: white !important;
        padding: 14px 32px;
        border-radius: 8px;
        font-weight: bold;
        text-decoration: none;
        font-size: 15px;
        box-shadow: 0 2px 6px rgba(220, 38, 38, 0.3);
        transition: all 0.25s ease-in-out;
      }
      .cancel-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 10px rgba(220, 38, 38, 0.35);
      }
      .footer {
        text-align: center;
        padding: 20px;
        border-top: 1px solid #e5e7eb;
        font-size: 13px;
        color: #6b7280;
      }
      .footer p {
        margin: 5px 0;
      }
      .footer strong {
        color: #1e293b;
      }
      .total-amount {
        background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        color: white;
        padding: 20px;
        border-radius: 10px;
        text-align: center;
        margin: 20px 0;
      }
      .total-label {
        font-size: 16px;
        margin-bottom: 5px;
      }
      .total-value {
        font-size: 28px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <img src="https://globalbushtravel.com/GlobalBushIATA.jpeg" alt="Global Bush Logo">
        <h1>✈️ Flight Booking Confirmed</h1>
        <p>Your journey is booked and confirmed!</p>
      </div>
  
      <div class="content">
        <div class="success-badge">✅ Booking Confirmed</div>
  
        <h2>Hello ${passengerName},</h2>
        <p>Your flight booking has been successfully confirmed by 
          <strong style="color:#1e40af">Global Bush</strong>. 
          Here are your complete booking details:</p>
  
        <!-- Booking Reference -->
        <div class="booking-details">
          <div class="detail-row">
            <span class="detail-label">Booking Reference:</span>
            <span class="detail-value">${bookingDetails.uniqueId}</span>
          </div>          
          ${
            bookingDetails.pnr
              ? `
          <div class="detail-row">
            <span class="detail-label">PNR Number:</span>
            <span class="detail-value">${bookingDetails.pnr}</span>
          </div>`
              : ''
          }
          <div class="detail-row">
            <span class="detail-label">Total Amount:</span>
            <span class="detail-value amount">${totalAmount} FCFA</span>
          </div>
        </div>

        <!-- Passengers Section -->
        <div class="section">
          <div class="section-header">
            <div class="section-icon">👥</div>
            <div class="section-title">Passengers</div>
          </div>
          ${passengersHTML}
        </div>

        <!-- Flight Itinerary Section -->
        <div class="section">
          <div class="section-header">
            <div class="section-icon">✈️</div>
            <div class="section-title">Flight Itinerary</div>
          </div>
          ${flightSegmentsHTML}
        </div>

        <!-- Pricing Section -->
        <div class="section">
          <div class="section-header">
            <div class="section-icon">💰</div>
            <div class="section-title">Pricing Breakdown</div>
          </div>
          ${pricingHTML}
          
          <!-- Total Amount -->
          <div class="total-amount">
            <div class="total-label">Total Amount</div>
            <div class="total-value">${totalAmount} FCFA</div>
          </div>
        </div>
  
        <div class="important-note">
          <h3>📋 Important Travel Information</h3>
          <ul>
            <li>Please arrive at the airport at least 3 hours before departure</li>
            <li>Carry a valid government-issued ID and this confirmation</li>
            <li>Check-in online 24 hours before your flight</li>
            <li>Keep this confirmation email accessible during your journey</li>
          </ul>
        </div>
  
        <div class="contact-info">
          <h4>📞 Global Bush Support</h4>
          <p>
            <strong>Email:</strong> 
            <a href="mailto:info@globalbushtratour.com">info@globalbushtratour.com</a><br>
            <strong>Phone:</strong> 
            <a href="tel:+237233477000">(+237) 233 47 70 00</a>, 
            <a href="tel:+237677246624">(+237) 677 24 66 24</a><br>
            <strong>Hours:</strong> 24/7 Customer Support
          </p>
        </div>
  
        <div class="cancel-section">
          <p style="color:#475569; font-weight:500; margin-bottom:12px;">Need to make changes to your booking?</p>
          <a href="${cancellationLink}" class="cancel-button">🗑️ Cancel Flight Booking</a>
          <p style="font-size:12px; color:#64748b; margin-top:12px;">
            You can cancel your booking by clicking the button above or visiting:<br>
            <a href="${cancellationLink}" style="color:#2563eb;">${cancellationLink}</a>
          </p>
        </div>
      </div>
  
      <div class="footer">
        <p><strong>Thank you for choosing Global Bush!</strong></p>
        <p>Safe travels and we look forward to serving you again.</p>
        <p>&copy; ${new Date().getFullYear()} Global Bush Travel Agency. All rights reserved.<br>
          Your trusted partner in global travel experiences.</p>
      </div>
    </div>
  </body>
  </html>`

  const mailOptions = {
    from: `"Global Bush Travel" <${credentials.user}>`,
    to: customerEmail,
    subject: `✈️ Flight Booking Confirmation - ${bookingDetails.uniqueId} - Global Bush`,
    html: htmlContent,
  }

  try {
    await transporter.sendMail(mailOptions)
    console.log(
      `Global Bush booking confirmation email sent to ${customerEmail}`
    )
    return true
  } catch (error) {
    console.error('Error sending booking confirmation email:', error)
    return false
  }
}
