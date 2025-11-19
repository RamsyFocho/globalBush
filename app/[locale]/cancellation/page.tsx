export default function CancellationPolicyPage() {
  return (
    <main className="lg:min-h-screen flex items-center justify-center px-4 py-12">
      <div className="bg-white lg:shadow-2xl rounded-2xl p-2.5 md:p-8 sm:p-10 max-w-2xl w-full animate-fade-in">
        <h1 className="text-2xl md:text-4xl font-bold text-purple-600 mb-6 text-center">
          Cancellation Policy
        </h1>
        <div className="text-gray-700 space-y-5 leading-relaxed">
          <p className="text-justify">
            At{' '}
            <span className="font-semibold text-purple-600">
              Global Bush Travel
            </span>
            , all bookings are
            <span className="font-semibold"> final</span>. Once your reservation
            is confirmed,
            <span className="text-red-600 font-medium">
              {' '}
              cancellations are not eligible for any refunds
            </span>
            .
          </p>
          <p className="text-justify">
            We strongly encourage you to carefully review your travel plans
            before confirming your booking. By proceeding with your reservation,
            you acknowledge and accept that
            <span className="text-red-600 font-medium">
              {' '}
              no refunds will be issued
            </span>{' '}
            for cancellations, no-shows, or changes made after the booking is
            finalized.
          </p>
          <p className="text-purple-600 font-medium">
            Thank you for understanding.
          </p>
        </div>
      </div>
    </main>
  )
}
