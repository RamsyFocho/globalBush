'use client'

import { ArrowLeft, Plane } from 'lucide-react'
import { Button } from '../ui/button'

const NoResultsState = () => {
  const goBack = () => {
    window.history.back()
  }

  return (
    <div className="min-h-[60vh] flex items-center flex-1 justify-center bg-gray-50 px-4">
      <div className="flex flex-col space-y-2.5 items-center max-w-md">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
          <Plane className="w-8 h-8 text-gray-600" />
        </div>

        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          No Flights Found
        </h1>

        <p className="text-gray-600 mb-6 text-center">
          Try changing your search or adjusting filters.
        </p>

        <Button
          onClick={goBack}
          className="self-center flex items-center justify-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Go Back</span>
        </Button>
      </div>
    </div>
  )
}

export default NoResultsState
