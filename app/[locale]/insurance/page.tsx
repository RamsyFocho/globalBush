"use client"
import ClaimsAndContact from '@/components/insurance/ClaimsAndContact'
import CoverageGrid from '@/components/insurance/CoverageGrid'
import HeroSearch from '@/components/insurance/HeroSearch'
import { HowItWorks } from '@/components/insurance/HowItWorks'
import InsuranceIntro from '@/components/insurance/InsuranceIntro'
import { InsuranceCompanies } from '@/components/insurance/InsuranceCompanies'
import StatsSection from '@/components/insurance/StatsSection'
// import Testimonials from '@/components/insurance/Testimonials'

// TravelInsuranceBody.jsx
// A fully responsive, SEO- and UX-focused travel insurance page body
// Built with Tailwind CSS utility classes. This file exports a single React
// component and contains many small presentational components below.
// NOTE: Header and Footer intentionally omitted per request.

export default function TravelInsuranceBody() {
  return (
    <main className="bg-white text-slate-900 antialiased">
      {/* HERO */}
      <section className="relative bg-gradient-to-r from-sky-50 via-white to-white pt-2 md:pt-10 md:pb-16 lg:pt-16 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSearch />
        </div>
      </section>

      {/* How it works + media */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 lg:-mt-12">
        <HowItWorks />
      </section>

      {/* Trust & Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <InsuranceIntro />
      </section>

      {/* Best companies grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <InsuranceCompanies />
      </section>

      {/* Coverage cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <CoverageGrid />
      </section>

      {/* Secured contract + Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <StatsSection />
      </section>

      {/* Testimonials */}
      {/* <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <Testimonials />
      </section> */}

      {/* Claims + contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-16">
        <ClaimsAndContact />
      </section>
    </main>
  )
}




/* ---------------------------- Accessibility notes ------------------------ */
// - All inputs have labels where appropriate (some are sr-only for visual simplicity)
// - Buttons include aria labels where the text itself might not be descriptive
// - Visual hierarchy uses headings (h1/h2/h3) for SEO and screen readers

/* ---------------------------- Usage notes --------------------------------
To integrate:
1. Place this file inside your React or Next.js project (e.g. components/TravelInsuranceBody.jsx)
2. Ensure Tailwind CSS is configured in your project (this code uses Tailwind utility classes)
3. Import and render <TravelInsuranceBody /> inside a page. The file purposely
   does not include header or footer so it fits into your existing layout.

Design fidelity notes:
- Uses Tailwind rounded cards, light indigo/sapphire palette, soft shadows,
  and grid layout to match the supplied design aesthetic.
- Replace placeholder images with real photography and connect the
  search/contact handlers to your backend for production.
------------------------------------------------------------------------- */
