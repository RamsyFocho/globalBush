import React from 'react'

export default function ContactSupportPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 bg-white shadow-lg rounded-lg">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Contact Us
        </h1>
        <p className="text-xl text-purple-700 font-semibold mb-6">
          We're Here to Support You 24/7
        </p>
        <p className="mt-4 text-gray-700 leading-relaxed max-w-2xl mx-auto">
          At **Global Bush Travel**, your journey is our priority. Whether you
          need assistance before, during, or after your trip, our dedicated
          customer support team is available around the clock via chat and phone
          to ensure a seamless travel experience.
        </p>
      </div>

      {/* Divider */}
      <div className="border-t-2 border-blue-100 my-10"></div>

      {/* Booking Services Section */}
      <section className="mb-10 p-6 bg-gray-50 rounded-lg shadow-sm">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-purple-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.001 12.001 0 002 12c0 2.75 1.139 5.246 2.956 7.044L12 22l7.044-3.956A12.001 12.001 0 0022 12c0-2.071-.822-4.045-2.288-5.529z"
            ></path>
          </svg>
          Booking Services & Special Circumstances
        </h3>
        <p className="text-gray-700 leading-relaxed">
          We understand that unexpected situations happen. If you need to cancel
          due to unforeseen medical emergencies (such as illness,
          hospitalization, or family bereavement), please submit your
          cancellation request with supporting documents within one week. Our
          team will work diligently to assist you in negotiating the best
          possible resolution.
        </p>
      </section>

      {/* Emergency Assistance Section */}
      <section className="mb-10 p-6 bg-blue-100 rounded-lg shadow-md border border-purple-500">
        <h3 className="text-2xl font-bold text-purple-500 mb-4 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-purple-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            ></path>
          </svg>
          Emergency Assistance
        </h3>
        <p className="text-purple-500 leading-relaxed">
          Should you experience any travel disruptions—**lost baggage or ID,
          illness, accidents, or other emergencies**—our **24/7 emergency
          support** is ready to provide immediate help to get your trip back on
          track.
        </p>
      </section>

      {/* Compensation Policy Section */}
      <section className="mb-10 p-6 bg-gray-50 rounded-lg shadow-sm">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
            ></path>
          </svg>
          Advance Compensation Policy
        </h3>
        <p className="text-gray-700 leading-relaxed">
          If an issue arises due to our fault, Global Bush Travel commits to
          investigating promptly and providing **advance compensation** when
          appropriate, ensuring your peace of mind throughout your journey.
        </p>
      </section>

      {/* Hotels & Accommodations Section */}
      <section className="mb-10 p-6 bg-green-50 rounded-lg shadow-md border border-green-200">
        <h3 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m-4-4h1m-1-4h1m-1 8h1M12 21v-7m8 7v-7"
            ></path>
          </svg>
          Hotels & Accommodations Guarantee
        </h3>
        <ul className="space-y-3 list-disc pl-5 text-green-700">
          <li>
            <span className="font-semibold">Booking Changes:</span> If your
            confirmed hotel booking is changed or unavailable, we'll work
            closely with the property to arrange an equivalent or better
            accommodation at **no additional cost** to you.
          </li>
          <li>
            <span className="font-semibold">No Room on Arrival:</span> Should no
            room be available upon check-in, contact us immediately. We'll
            coordinate alternative accommodations of the same standard nearby
            and cover any price differences up to the cost of your original
            first night's stay.
          </li>
          <li>
            <span className="font-semibold">Compensation:</span> Verified claims
            will be processed promptly, so please retain all invoices and
            payment receipts.
          </li>
        </ul>
        <p className="mt-4 text-sm text-green-600 italic">
          Please note our detailed room guarantee terms and conditions are
          available upon request.
        </p>
      </section>

      {/* Flight & Travel Section */}
      <section className="mb-10 p-6 bg-gray-50 rounded-lg shadow-sm">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            ></path>
          </svg>
          Flight & Travel Guarantees
        </h3>
        <ul className="space-y-3 list-disc pl-5 text-gray-700">
          <li>
            <span className="font-semibold">Price & Booking Assurance:</span> We
            guarantee the price of your flight after payment confirmation and
            will compensate you if errors on our part cause ticket issues.
          </li>
          <li>
            <span className="font-semibold">Flight Disruptions:</span> If you
            miss your flight due to our fault, we will support you with
            compensation, including refunds or replacement tickets where
            applicable.
          </li>
          <li>
            <span className="font-semibold">Flight + Hotel Packages:</span> Free
            cancellation of hotel bookings is available if you cannot arrive due
            to flight cancellations or delays beyond your control.
          </li>
          <li>
            <span className="font-semibold">
              Train and Car Rental Bookings:
            </span>{' '}
            We strive to guarantee your booking and will assist and compensate
            where service faults occur.
          </li>
        </ul>
      </section>

      {/* Airport Transfers & Tours Section */}
      <section className="mb-10 p-6 bg-yellow-50 rounded-lg shadow-md border border-yellow-200">
        <h3 className="text-2xl font-bold text-yellow-800 mb-4 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-yellow-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zm3-4h.01M17 16h.01"
            ></path>
          </svg>
          Airport Transfers & Tours
        </h3>
        <ul className="space-y-3 list-disc pl-5 text-yellow-700">
          <li>
            <span className="font-semibold">Airport Transfers:</span> If your
            driver arrives late or your service cannot be provided, we offer
            compensation or a full refund plus additional compensation as
            appropriate.
          </li>
          <li>
            <span className="font-semibold">Tours & Attractions:</span> If you
            encounter issues with your booked tickets due to our fault, you can
            purchase entrance tickets directly and receive a full refund plus
            compensation.
          </li>
        </ul>
      </section>

      {/* Contact Information Section */}
      <section className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-8 rounded-lg shadow-xl">
        <h3 className="text-3xl font-bold mb-6 text-center">How to Reach Us</h3>
        <p className="mb-6 text-lg text-center">
          For any inquiries or assistance, our dedicated customer support team
          is just a message or call away.
        </p>
        <ul className="space-y-4 text-lg text-center">
          <li className="flex items-center justify-center">
            <svg
              className="w-6 h-6 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              ></path>
            </svg>
            <span className="font-semibold">Live Chat:</span>
            <span className="ml-2">Available 24/7 on our website</span>
          </li>
          <li className="flex items-center justify-center">
            <svg
              className="w-6 h-6 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              ></path>
            </svg>
            <span className="font-semibold">Phone:</span>
            <span className="ml-2"> (+237) 677 24 66 24</span>
          </li>
          <li className="flex items-center justify-center">
            <svg
              className="w-6 h-6 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-9 13h9A2 2 0 0021 19V6a2 2 0 00-2-2H5a2 2 0 00-2 2v13a2 2 0 002 2z"
              ></path>
            </svg>
            <span className="font-semibold">Email:</span>
            <span className="ml-2">info@globalbushtratour.com</span>
          </li>
        </ul>
        <p className="mt-8 text-center text-sm opacity-80">
          Your satisfaction is our mission. We're committed to providing timely,
          effective solutions so you can travel with confidence.
        </p>
      </section>
    </div>
  )
}
