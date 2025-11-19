import React from 'react'
import AffiliationCard from './affiliate-card'

// --- Helper Data & SVG Icon ---
// In a real application, you might fetch this data from an API.
// Placeholder images are used here. Replace `src` with your actual logo paths.
const affiliations = [
  {
    name: 'Cameroon Ministry of Tourism',
    src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/africa-in-one-country-1-1-1.jpg',
    alt: 'Cameroon Ministry of Tourism Logo',
  },
  {
    name: 'ASTA - American Society of Travel Advisors',
    src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/ASTA-unveils-new-logo-with-name-change-2.jpg',
    alt: 'ASTA Logo',
  },
  {
    name: 'Africa Tour Operators',
    src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/africa-tour-operations-2.jpg',
    alt: 'Africa Tour Operators Logo',
  },
  { name: 'IATA', src: '/IATA.jpeg', alt: 'IATA' },
  {
    name: 'Travelife Partner',
    src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/Logo-Travel-Life-2-1024x397.jpg',
    alt: 'Travelife Partner Logo',
  },
  // { name: 'TripAdvisor', src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/download-2.png', alt: 'TripAdvisor Logo' },
  {
    name: 'ATA - Africa Travel Association',
    src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/ATA-1-1-2.jpg',
    alt: 'ATA Logo',
  },
  {
    name: 'SKAL International',
    src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/skal-oternational-1-1.jpg',
    alt: 'SKAL International Logo',
  },
  {
    name: 'PCMA',
    src: 'https://www.globalbushtratour.com/wp-content/uploads/2024/11/pcma-1-1.jpg',
    alt: 'PCMA Logo',
  },
]

// A simple Handshake SVG icon for a decorative touch.
const HandshakeIcon = () => (
  <svg
    className="w-8 h-8 text-purple-600"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 17a2 2 0 0 1-2 2H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M13 17a2 2 0 0 1 2 2h4.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M15 12.5c-1.5-1-3-2-4-2s-2.5-.5-4-.5-2.5.5-4 .5-2.5 1-4 1.5S2 16 2 17v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2c0-1-1-1.5-2-2s-2-1.5-3-2-2-1-3-1.5-2-.5-3-.5-.5 0-1 .5" />
  </svg>
)

// --- Single Logo Card Component ---
// Each logo is wrapped in a "card" for a more structured and modern look.

// --- Main Affiliations Section Component (Enhanced) ---
// This is the primary component to be exported. It's designed to stand out on the page.
const AffiliationsSection = () => {
  return (
    // Assuming the parent body has a light background (e.g., bg-gray-100)
    <section className="bg-white w-full py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Section Header */}
        <div className="text-center">
          <div className="flex justify-center items-center gap-3">
            <HandshakeIcon />
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight sm:text-4xl uppercase">
              Our Affiliations
            </h2>
          </div>
          {/* Decorative Line */}
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-200 mx-auto rounded-full"></div>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
            We are proud to be partnered with leading organizations in the
            travel and tourism industry.
          </p>
        </div>

        {/* Logo Cards Grid */}
        <div className="mt-16">
          {/* Responsive grid with increased gap for better visual separation */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
            {affiliations.map((logo) => (
              <AffiliationCard key={logo.name} src={logo.src} alt={logo.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// For this preview, we export the enhanced component as the default.
export default AffiliationsSection
