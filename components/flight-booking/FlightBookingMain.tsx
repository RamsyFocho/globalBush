// FlightBookingMain.tsx
'use client'

import React, { useState } from 'react'
import FlightSection from './FlightSection'
import FlightBookingForm from './FlightBookingForm'
import FlightBookingSideBar from './FlightBookingSideBar'
import FareRulesDisplay from './FareRulesDisplay'
import BookingSummary from './BookingSummary'

interface FlightBookingMainProps {
  fareItinerary: any
  sessionId: string
  fareRules: any
  flightDetails?: {
    route?: string
    departureDate?: string
    cabinClass?: string
    passengers?: number
  }
}

type ViewState = 'form' | 'summary'

const FlightBookingMain: React.FC<FlightBookingMainProps> = ({
  fareItinerary,
  sessionId,
  fareRules,
  flightDetails,
}) => {
  const [currentView, setCurrentView] = useState<ViewState>('form')
  const [bookingData, setBookingData] = useState<any>(null)

  // Extract data from fareItinerary
  const flightType = fareItinerary?.DirectionInd
  const airItineraryFareInfo = fareItinerary?.AirItineraryFareInfo
  const originDestinationOptions = fareItinerary?.OriginDestinationOptions

  const outboundOriginDestinations = originDestinationOptions?.[0]
  const returnOriginDestinations = originDestinationOptions?.[1]

  const handleShowSummary = (data: any) => {
    setBookingData(data)
    setCurrentView('summary')
  }

  const handleBackToForm = () => {
    setCurrentView('form')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-y-8 lg:gap-x-8">
          {/* Main Content */}
          <div className="w-full lg:col-span-2 space-y-6">
            {/* Flight Details */}
            <FlightSection
              flightSegments={outboundOriginDestinations}
              title="Outbound Flight"
            />

            {returnOriginDestinations && (
              <FlightSection
                flightSegments={returnOriginDestinations}
                title="Return Flight"
              />
            )}

            {/* Fare Rules */}
            {fareRules && <FareRulesDisplay fareRules={fareRules} />}

            {/* Conditional Rendering based on view */}
            {/* {currentView === 'form' && (
              <FlightBookingForm
                fareItinerary={fareItinerary}
                sessionId={sessionId}
                flightDetails={flightDetails}
                onShowSummary={handleShowSummary}
              />
            )} */}
            {currentView === 'form' ? (
              <FlightBookingForm
                fareItinerary={fareItinerary}
                sessionId={sessionId}
                flightDetails={flightDetails}
                onShowSummary={handleShowSummary}
              />
            ) : (
              <BookingSummary
                className='hidden md:block'
                bookingData={bookingData}
                fareItinerary={fareItinerary}
                sessionId={sessionId}
                onBackToForm={handleBackToForm}
              />
            )}

            {/* Terms and Conditions - Only show in form view */}
            {currentView === 'form' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Seat/meals is not available for this flight.
                  </p>
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="terms"
                      className="mt-1 mr-3"
                      required
                    />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                      By proceeding you agree you have read and accepted our{' '}
                      <a
                        href="/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        Terms and Conditions
                      </a>{' '}
                      and{' '}
                      <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        Privacy Policy
                      </a>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Booking Summary */}
          <FlightBookingSideBar
            fareInfo={airItineraryFareInfo}
            flightType={flightType}
            originDestinationOptions={originDestinationOptions}
          />
          {currentView !== 'form' && (
            <BookingSummary
              bookingData={bookingData}
              fareItinerary={fareItinerary}
              sessionId={sessionId}
              className='md:hidden'
              onBackToForm={handleBackToForm}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default FlightBookingMain
