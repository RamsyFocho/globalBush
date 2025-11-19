// components/FlightFormSkeleton.tsx
import React from 'react'

const FlightSearchFormSkeleton = () => {
  return (
    <div className="bg-white shadow-lg animate-pulse">
      {/* Header skeleton */}
      <div className="p-5 border-b">
        <div className="h-10 bg-gray-200 rounded-lg w-64"></div>
      </div>

      {/* Form content skeleton */}
      <div className="space-y-6 p-5">
        {/* Segment skeletons */}
        {[1].map((item) => (
          <div key={item} className="border rounded-lg p-5 bg-gray-50">
            <div className="h-5 bg-gray-200 rounded w-32 mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((field) => (
                <div key={field} className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                  <div className="h-12 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Search button skeleton */}
      <div className="p-5 border-t bg-gray-50">
        <div className="h-16 bg-gray-300"></div>
      </div>
    </div>
  )
}

export default FlightSearchFormSkeleton
