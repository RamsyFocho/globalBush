import Image from 'next/image'
export default function Loading() {
  return (
    <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Spinner container */}
        <div className="relative inline-block">
          {/* Outer spinning ring */}
          <div className="w-24 h-24 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin"></div>

          {/* Centered logo/image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center shadow-lg">
              <Image
                src="/og-image.png"
                alt="Global Bush Travel"
                width={64}
                height={64}
                className="w-16 h-16 rounded-full"
              />{' '}
            </div>
          </div>
        </div>

        {/* Optional loading text */}
        <p className="mt-4 text-gray-600 text-sm font-medium animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  )
}
