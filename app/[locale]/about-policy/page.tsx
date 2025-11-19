'use client'

import React from 'react'

const PolicyTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl font-semibold text-purple-700 border-l-4 border-purple-500 pl-3">
    {children}
  </h2>
)

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen  bg-gradient-to-br from-purple-50 via-white to-purple-100 py-10 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className=" text-purple-500 py-10 px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="max-w-2xl mx-auto text-gray-500 text-sm sm:text-base">
            Learn how Global Bush Travel protects and handles your personal information with care and transparency.
          </p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-8 text-gray-800 text-[15px] leading-relaxed">
          <section>
            <p className="text-gray-600 mb-4">
              Global Bush Travel and Tourism Agency, based in Douala, Cameroon, is a licensed, IATA-accredited tour operator and DMC CAMEROON.
              Authorized by the Ministry of Tourism, we have proudly served clients since 2010.
            </p>
          </section>

          <section>
            <PolicyTitle>About This Policy</PolicyTitle>
            <p className="mt-2 text-justify">
              This Privacy Policy, together with our Cookie Policy and Terms of Service, outlines how Global Bush Travel collects, uses, and
              protects your personal information when you interact with our services. This includes our website, mobile apps, customer support,
              and research activities.
            </p>
            <p className="mt-2 text-justify">
              We regularly review this Policy to ensure it reflects our current practices. Updates will appear on this page. For major changes,
              we will notify you via email or on our platforms.
            </p>
          </section>

          <section>
            <PolicyTitle>What Personal Data We Collect</PolicyTitle>
            <p className="mt-2 text-justify">
              We collect data to help plan and manage your trips efficiently. This includes information you provide directly (like contact or
              payment details) and data collected automatically (like device or browser type).
            </p>
          </section>

          <section>
            <PolicyTitle>Why We Use Your Data</PolicyTitle>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>To process bookings and manage your travel plans.</li>
              <li>To improve services and ensure a personalized experience.</li>
              <li>To comply with legal and regulatory requirements.</li>
              <li>To send marketing updates — only with your consent.</li>
            </ul>
          </section>

          <section>
            <PolicyTitle>When We Share Data</PolicyTitle>
            <p className="mt-2 text-justify">
              We only share your information when necessary — for example, with hotels, airlines, or tour partners helping fulfill your bookings.
              Each partner processes your data according to their own privacy terms.
            </p>
          </section>

          <section>
            <PolicyTitle>Where We Process Data</PolicyTitle>
            <p className="mt-2 text-justify">
              We store your information in secure data centers worldwide, partnering only with providers that meet international data protection standards.
            </p>
          </section>

          <section>
            <PolicyTitle>Advertising and Cookies</PolicyTitle>
            <p className="mt-2 text-justify">
              We use cookies and related technologies to enhance your browsing experience and deliver relevant content. You can manage your cookie preferences in your browser settings at any time.
            </p>
          </section>

          <section>
            <PolicyTitle>Data Retention</PolicyTitle>
            <p className="mt-2 text-justify">
              We keep personal data only as long as needed for the purpose it was collected — including legal or accounting requirements. Once no longer needed, it’s securely deleted or anonymized.
            </p>
          </section>

          <section>
            <PolicyTitle>Data Protection</PolicyTitle>
            <p className="mt-2 text-justify">
              We use industry-standard security protocols to protect your data from unauthorized access or misuse. Your privacy and trust are our top priorities.
            </p>
          </section>

          <section>
            <PolicyTitle>Your Rights</PolicyTitle>
            <p className="mt-2 text-justify">
              You have the right to access, correct, or delete your data, and to withdraw consent for marketing at any time. To exercise your rights, contact us directly.
            </p>
          </section>

          <section>
            <PolicyTitle>Contact Us</PolicyTitle>
            <p className="mt-2 text-justify">
              <strong>Global Bush Travel & Tourism Agency</strong>
              <br />
              Carrefour Samuel Eto’o Fils, Douala Bonamoussadi, Cameroon
              <br />
              <strong>Email:</strong>{' '}
              <a href="mailto:info@globalbushtravel.com" className="text-purple-700 underline">
                info@globalbushtravel.com
              </a>
              <br />
              <strong>Phone:</strong> +237 233 477 000
            </p>
          </section>
        </div>

        
      </div>
    </main>
  )
}
