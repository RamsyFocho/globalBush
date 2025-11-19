'use client'

import Image from 'next/image'

export default function GlobalBushPromo() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="container mx-auto px-0 grid grid-cols-1 md:grid-cols-2 md:gap-8">
        {/* Left Card - App Coming Soon */}
        <div className="bg-sky-50 md:rounded-2xl p-5 md:p-10 flex flex-col justify-center items-center text-center">
          <div className="relative w-52 h-52 mb-6">
            <Image
              src="/images/phone-plane.png" // replace with your branded phone+plane graphic
              alt="Global Bush App"
              fill
              className="object-contain"
            />
          </div>
          <h3 className="text-2xl font-semibold mb-6 text-slate-800">
            Our <span className="text-primary">Global Bush</span> app is <br />
            coming soon
          </h3>
          <div className="flex gap-4 justify-center">
            <Image
              src="/svg/play-store.svg"
              alt="Get it on Google Play"
              width={140}
              height={42}
            />
            <Image
              src="/svg/app-store.svg"
              alt="Download on the App Store"
              width={140}
              height={42}
            />
          </div>
        </div>

        {/* Right Card - Newsletter */}
        <div className="bg-white md:rounded-2xl overflow-hidden shadow-md">
          <div className="relative w-full h-48 md:h-56">
            <Image
              src="/images/newsletter-bg.png" // use a Global Bush related background (travel/destination)
              alt="Newsletter background"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="p-8">
            <h3 className="text-2xl font-semibold mb-4 text-slate-800">
              Receive the best travel deals and offers <br /> straight to your
              inbox!
            </h3>
            <form
              className="flex flex-col sm:flex-row gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                // TODO: connect with /api/subscribe or Mailchimp
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-white font-medium px-6 py-3 rounded-lg flex items-center justify-center transition-colors"
              >
                SIGN-UP
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
