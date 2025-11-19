import React from 'react'
const TermsTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-bold text-lg text-purple-600">{children}</h2>
)

export default function TermsAndConditionsPage() {
  return (
    <main className="lg:min-h-screen flex items-center justify-center px-4 py-12">
      <div className="bg-white lg:shadow-2xl rounded-2xl w-full max-w-5xl h-[80vh] flex flex-col p-2.5 sm:p-8">
        <h1 className="text-2xl md:text-4xl font-bold text-center text-purple-600 mb-4">
          Terms and Conditions
        </h1>

        {/* Scrollable Content */}
        <div className="overflow-y-auto pr-2 space-y-6 text-gray-800 text-[16px] leading-relaxed">
          <p className="text-justify">
            Welcome to <strong>Global Bush Travel</strong>! By accessing and
            using our website, services, and products, you agree to comply with
            and be bound by the following terms and conditions. Please read them
            carefully.
          </p>

          <section>
            <TermsTitle>1. Introduction</TermsTitle>
            <p className="text-justify">
              Global Bush Travel (“we”, “us”, “our”) provides travel and
              tourism-related services through this website. By using
              www.globalbushtravel.com (“the Site”), you accept these Terms and
              Conditions in full.
            </p>
          </section>

          <section>
            <TermsTitle>2. Use of the Website</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                You agree to use the Site only for lawful purposes and in a way
                that does not infringe the rights of others or restrict their
                use and enjoyment of the Site.
              </li>
              <li className="text-justify">
                You must not misuse the Site by knowingly introducing viruses or
                other harmful material or attempting unauthorized access.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>3. Booking and Reservations</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                All bookings made through Global Bush Travel are subject to
                availability and confirmation.
              </li>
              <li className="text-justify">
                Prices, availability, and schedules are subject to change
                without prior notice.
              </li>
              <li className="text-justify">
                You must provide accurate and complete information when making a
                booking.
              </li>
              <li className="text-justify">
                Any special requests will be passed on to the service providers
                but cannot be guaranteed.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>4. Payment Terms</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                Payment terms will be specified during the booking process.
              </li>
              <li className="text-justify">
                Full payment or deposit may be required to confirm your
                reservation.
              </li>
              <li className="text-justify">
                Failure to pay on time may result in cancellation of the booking
                without refund.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>5. Cancellations and Refunds</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                Cancellation policies vary depending on the service or package
                booked and will be communicated at the time of booking.
              </li>
              <li className="text-justify">
                Refunds, if applicable, will be processed according to the terms
                outlined by the relevant service providers.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>6. Travel Documents and Requirements</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                It is your responsibility to ensure you have valid travel
                documents (passport, visas, permits) and comply with local laws
                and regulations for your destination.
              </li>
              <li className="text-justify">
                Global Bush Travel is not liable for any issues arising from
                failure to meet these requirements.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>7. Liability</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                Global Bush Travel acts as an intermediary between you and
                third-party service providers (airlines, hotels, tour operators,
                etc.).
              </li>
              <li className="text-justify">
                We do not accept liability for injury, loss, damage, delay, or
                inconvenience caused by these third parties.
              </li>
              <li className="text-justify">
                To the fullest extent permitted by law, our liability is
                limited.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>8. Intellectual Property</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                All content on this website, including text, images, logos, and
                graphics, is the property of Global Bush Travel or its
                licensors.
              </li>
              <li className="text-justify">
                You may not use, reproduce, or distribute any material without
                prior written permission.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>9. Privacy Policy</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                Your personal information will be handled in accordance with our
                Privacy Policy, which is available on the website.
              </li>
              <li className="text-justify">
                By using our services, you consent to the collection and use of
                your data as outlined.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>10. Changes to Terms and Conditions</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                We reserve the right to update or modify these Terms and
                Conditions at any time without prior notice.
              </li>
              <li className="text-justify">
                Changes will be effective immediately upon posting on the
                website. Your continued use of the Site constitutes acceptance
                of the updated terms.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>11. Governing Law</TermsTitle>
            <ul className="list-disc list-inside space-y-1">
              <li className="text-justify">
                These Terms and Conditions are governed by the laws of the
                jurisdiction in which Global Bush Travel operates.
              </li>
              <li className="text-justify">
                Any disputes arising will be subject to the exclusive
                jurisdiction of the courts in that location.
              </li>
            </ul>
          </section>

          <section>
            <TermsTitle>12. Contact Information</TermsTitle>
            <p className="text-justify">
              If you have any questions or concerns about these Terms and
              Conditions, please contact us at:
              <br />
              <strong>Email:</strong>{' '}
              <a
                href="mailto:info@globalbushtravel.com"
                className="text-blue-600 underline"
              >
                info@globalbushtravel.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
