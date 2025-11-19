// components/FareRulesDisplay.tsx
import { useFlightBooking } from '@/context/FlightBookingContext'
import { Info, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react'
import React, { useState } from 'react'

interface FareRulesDisplayProps {
  fareRules?: any
}

const FareRulesDisplay = ({ fareRules }: FareRulesDisplayProps) => {
  const [expandedSections, setExpandedSections] = useState<number[]>([])
  const { getAirline } = useFlightBooking()

  // Check if fareRules data exists
  if (!fareRules?.FareRules1_1Response?.FareRules1_1Result) {
    return (
      <div className="mt-6 border-t pt-4">
        <h4 className="font-semibold mb-3 flex items-center">
          <Info className="w-4 h-4 mr-2" />
          Fare Rules & Conditions
        </h4>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-yellow-800 font-medium">
              No fare rules found
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              Fare rules and conditions are not available for this flight.
              Please contact our support team for more information.
            </p>
          </div>
        </div>
      </div>
    )
  }

  const { BaggageInfos, FareRules } =
    fareRules.FareRules1_1Response.FareRules1_1Result

  // Check if FareRules array is empty or has no valid rules
  const hasValidRules =
    FareRules &&
    FareRules.length > 0 &&
    FareRules.some(
      (rule: any) =>
        rule?.FareRule?.Rules &&
        !rule.FareRule.Rules.includes('Please refer above')
    )

  const toggleSection = (index: number) => {
    setExpandedSections((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  // Enhanced function to safely render and style HTML content
  const renderHtmlContent = (html: string) => {
    // Add CSS classes to HTML elements for better styling
    const styledHtml = html
      .replace(/<b>/g, '<b class="font-bold text-gray-900">')
      .replace(/<strong>/g, '<strong class="font-bold text-gray-900">')
      .replace(/<i>/g, '<i class="italic text-gray-700">')
      .replace(/<em>/g, '<em class="italic text-gray-700">')
      .replace(/<u>/g, '<u class="underline">')
      .replace(/<br\s*\/?>/g, '<br class="my-1">')
      .replace(/<p>/g, '<p class="mb-3">')
      .replace(/<ul>/g, '<ul class="list-disc list-inside space-y-1 mb-3">')
      .replace(/<ol>/g, '<ol class="list-decimal list-inside space-y-1 mb-3">')
      .replace(/<li>/g, '<li class="ml-4">')
      .replace(
        /<table>/g,
        '<table class="w-full border-collapse border border-gray-300 mb-3">'
      )
      .replace(
        /<th>/g,
        '<th class="border border-gray-300 bg-gray-100 px-3 py-2 text-left font-semibold">'
      )
      .replace(/<td>/g, '<td class="border border-gray-300 px-3 py-2">')
      .replace(/<tr>/g, '<tr class="hover:bg-gray-50">')
      .replace(
        /<fieldset>/g,
        '<fieldset class="border border-gray-300 rounded-lg p-3 mb-3">'
      )
      .replace(/<legend>/g, '<legend class="font-semibold text-gray-900 px-2">')
      .replace(/<h1>/g, '<h1 class="text-xl font-bold mb-3 text-gray-900">')
      .replace(/<h2>/g, '<h2 class="text-lg font-bold mb-2 text-gray-900">')
      .replace(/<h3>/g, '<h3 class="text-md font-bold mb-2 text-gray-900">')
      .replace(/<h4>/g, '<h4 class="text-sm font-bold mb-1 text-gray-900">')
      .replace(/\n/g, '<br class="my-1">')

    return (
      <div
        className="text-sm text-gray-800 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: styledHtml }}
      />
    )
  }

  // Function to render plain text with better formatting
  const renderPlainText = (text: string) => {
    const paragraphs = text.split('\n\n')
    return (
      <div className="space-y-3">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="leading-relaxed">
            {paragraph.split('\n').map((line, lineIndex) => (
              <React.Fragment key={lineIndex}>
                {line}
                {lineIndex < paragraph.split('\n').length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div className="mt-6 border-t pt-4">
      <h4 className="font-semibold mb-3 flex items-center">
        <Info className="w-4 h-4 mr-2" />
        Fare Rules & Conditions
      </h4>

      {/* Show message if no valid rules */}
      {!hasValidRules ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-yellow-800 font-medium">
              No fare rules found
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              Fare rules and conditions are not available for this flight.
              Please contact our support team for more information.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <h5 className="font-medium text-sm mb-2 text-gray-700">
            Fare Conditions
          </h5>
          {FareRules.map((rule: any, index: number) => {
            if (rule?.FareRule?.Rules?.includes('Please refer above'))
              return null
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  className="w-full p-4 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(index)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex flex-col items-start">
                      <span className="font-semibold text-sm text-gray-900">
                        {rule.FareRule.Category ||
                          `Fare Conditions ${index + 1}`}
                      </span>
                      <div className="flex space-x-2 mt-1">
                        {rule.FareRule.Airline && (
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                            {getAirline(rule.FareRule.Airline)?.AirLineName}
                          </span>
                        )}
                        {rule.FareRule.CityPair && (
                          <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                            {rule.FareRule.CityPair}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {expandedSections.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>

                {expandedSections.includes(index) && (
                  <div className="p-4 bg-gray-50 border-t border-gray-200">
                    <div className="max-h-80 overflow-y-auto">
                      {rule.FareRule.Rules.includes('<') ? (
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          {renderHtmlContent(rule.FareRule.Rules)}
                        </div>
                      ) : (
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          {renderPlainText(rule.FareRule.Rules)}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Custom CSS for additional styling */}
      <style jsx>{`
        :global(.prose-sm) {
          font-size: 0.875rem;
          line-height: 1.5;
        }
        :global(.prose-sm table) {
          font-size: 0.75rem;
        }
        :global(.prose-sm th) {
          background-color: #f8fafc;
        }
        :global(.prose-sm td) {
          background-color: white;
        }
      `}</style>
    </div>
  )
}

export default FareRulesDisplay
