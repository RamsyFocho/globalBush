'use client'

import React, { ComponentType, SVGProps } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FaMoon, FaSun } from 'react-icons/fa6'
import { IoMdPartlySunny } from 'react-icons/io'
import { Filters, useFlightSearch } from '@/context/FlightSearchContext'
import { IoAirplane } from 'react-icons/io5'

interface ExpandedSection {
  outboundJourney: boolean
  returnJourney: boolean
  stops: boolean
  other: boolean
  airlines: boolean
}

const stopOptions = [
  { key: 'direct', label: 'Direct' },
  { key: 'oneStop', label: '1 Stop' },
  { key: 'multiplStops', label: 'Multiple (1+) Stops' },
] as const

const timeOptions = [
  {
    key: 'morning',
    label: 'Morning (06:00 - 11:59)',
    Icon: IoMdPartlySunny,
  },
  {
    key: 'afternoon',
    label: 'Afternoon (12:00 - 17:59)',
    Icon: FaSun,
  },
  {
    key: 'evening',
    label: 'Evening (18:00 - 23:59)',
    Icon: FaMoon,
  },
] as const

const FlightFilterSidebar = ({
  originDestinationInfo,
  journeyType,
}: {
  originDestinationInfo: any[]
  journeyType: string
}) => {
  const { filters, setFilters, flights, airlines, getAirport } =
    useFlightSearch()
  
  const [expandedSections, setExpandedSections] =
    React.useState<ExpandedSection>({
      outboundJourney: true,
      returnJourney: true,
      stops: true,
      other: true,
      airlines: true,
    })

  const toggleSection = (section: keyof ExpandedSection) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const updateFilter = <
    K extends keyof Filters,
    SubKey extends keyof Filters[K] = keyof Filters[K],
  >(
    category: K,
    subcategory?: SubKey,
    value?: Filters[K][SubKey] | boolean | number
  ) => {
    setFilters((prev: Filters) => {
      if (subcategory) {
        return {
          ...prev,
          [category]: {
            ...(prev[category] as object),
            [subcategory]: value,
          },
        }
      }
      return {
        ...prev,
        [category]: value,
      }
    })
  }

  const updateAirlineFilter = (airlineCode: string, checked: boolean) => {
    setFilters((prev) => ({
      ...prev,
      airlines: {
        ...prev.airlines,
        [airlineCode]: checked,
      },
    }))
  }

  const CheckboxFilterBox = ({
    label,
    checked,
    onChange,
  }: {
    label: string
    checked: boolean
    onChange: (param: boolean) => void
  }) => (
    <label
      className={cn(
        'flex items-end mr-5 space-x-2 text-lg cursor-pointer transition-colors p-2 rounded-md',
        checked
          ? 'bg-primary/10 text-primary'
          : 'hover:bg-yellow-100 text-gray-800'
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onChange(!checked)}
        className="form-checkbox h-5 w-5 text-primary focus:ring-primary rounded border-gray-300 mt-0.5"
      />
      <span className="text-sm leading-[14px] block text-gray-700 font-medium">
        {label}
      </span>
    </label>
  )

  const renderJourneySection = (
    title: string,
    stopsKey: 'outboundStops' | 'returnStops',
    timeKey: 'outboundTime' | 'returnTime'
  ) => (
    <div className="mb-6 space-y-4">
      <div
        className="flex justify-between items-center cursor-pointer mb-2"
        onClick={() =>
          toggleSection(
            stopsKey === 'outboundStops' ? 'outboundJourney' : 'returnJourney'
          )
        }
      >
        <h3 className="font-medium text-gray-700">{title}</h3>
        {expandedSections[
          stopsKey === 'outboundStops' ? 'outboundJourney' : 'returnJourney'
        ] ? (
          <ChevronUp size={16} />
        ) : (
          <ChevronDown size={16} />
        )}
      </div>

      {expandedSections[
        stopsKey === 'outboundStops' ? 'outboundJourney' : 'returnJourney'
      ] && (
        <>
          <div className="text-sm text-gray-500 mb-2">Stops</div>
          <div className="grid gap-2">
            {stopOptions.map((option) => (
              <CheckboxFilterBox
                key={option.key}
                label={option.label}
                checked={filters[stopsKey][option.key]}
                onChange={(value) => updateFilter(stopsKey, option.key, value)}
              />
            ))}
          </div>

          <div className="text-sm font-semibold text-gray-900 mt-4 mb-2">
            Depart Time
          </div>
          <div className="grid gap-2">
            {timeOptions.map((opt) => (
              <CheckboxFilterBox
                key={opt.key}
                label={opt.label}
                checked={filters[timeKey][opt.key]}
                onChange={(value) => updateFilter(timeKey, opt.key, value)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )

  const availableAirline = airlines.filter((airline) => {
    for (const itinerary of flights) {
      if (
        itinerary?.FareItinerary?.ValidatingAirlineCode === airline.AirLineCode
      ) {
        return true
      }
    }
    return false
  })

  return (
    <div className="w-80 hidden lg:block bg-white p-5 h-full overflow-y-auto">
      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>

        <div className="">
          <div className="flex flex-col space-y-1.5">
            <ul>
              {originDestinationInfo.map((info, index) => (
                <li
                  className="flex items-center text-sm gap-1.5"
                  key={info.airportOriginCode + index + info.airportOriginCode}
                >
                  <span>{getAirport(info?.airportOriginCode || '')?.City}</span>

                  <IoAirplane />
                  <span>
                    {getAirport(info?.airportDestinationCode || '')?.City}
                  </span>
                </li>
              ))}
            </ul>

            <div>
              <h1 className="font-bold text-gray-900">Flight Results</h1>{' '}
              <p className="text-sm text-gray-500">
                {journeyType} • {flights.length} flights found
              </p>
            </div>
          </div>
        </div>

        {/* Airlines */}
        <div className="mb-6">
          <div
            className="flex justify-between items-center cursor-pointer mb-3"
            onClick={() => toggleSection('airlines')}
          >
            <h3 className="font-medium text-gray-700">Airlines</h3>
            {expandedSections.airlines ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </div>

          {expandedSections.airlines && (
            <div className="grid gap-2 max-h-48 overflow-y-auto">
              {availableAirline.map((airline) => (
                <label
                  key={airline.AirLineCode}
                  className={cn(
                    'flex items-end space-x-2 text-lg cursor-pointer transition-colors p-2 rounded-md',
                    filters.airlines[airline.AirLineCode]
                      ? 'bg-primary/10 text-primary'
                      : 'hover:bg-yellow-100 text-gray-800'
                  )}
                >
                  <input
                    type="checkbox"
                    checked={filters.airlines[airline.AirLineCode] || false}
                    onChange={(e) =>
                      updateAirlineFilter(airline.AirLineCode, e.target.checked)
                    }
                    className="form-checkbox h-5 w-5 text-primary focus:ring-primary rounded border-gray-300"
                  />
                  <span className="text-sm leading-[14px] block text-gray-700 font-medium">
                    {airline.AirLineName}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Outbound Journey */}
        {renderJourneySection(
          'Outbound Journey',
          'outboundStops',
          'outboundTime'
        )}

        {/* Return Journey */}
        {renderJourneySection('Return Journey', 'returnStops', 'returnTime')}

        {/* Other Filters */}
        <div className="mb-6">
          <div
            className="flex justify-between items-center cursor-pointer mb-3"
            onClick={() => toggleSection('other')}
          >
            <h3 className="font-medium text-gray-700">Other Filters</h3>
            {expandedSections.other ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </div>

          {expandedSections.other && (
            <div className="space-y-3">
              <label
                className={cn(
                  'flex items-center space-x-2 p-2 rounded-md cursor-pointer transition-colors',
                  filters.refundable
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-yellow-100 text-gray-800'
                )}
              >
                <input
                  type="checkbox"
                  checked={filters.refundable}
                  onChange={(e) =>
                    updateFilter('refundable', undefined, e.target.checked)
                  }
                  className="form-checkbox h-4 w-4 text-primary focus:ring-primary rounded border-gray-300"
                />
                <span className="text-sm font-medium">Refundable</span>
              </label>

              <label
                className={cn(
                  'flex items-center space-x-2 p-2 rounded-md cursor-pointer transition-colors',
                  filters.eTicket
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-yellow-100 text-gray-800'
                )}
              >
                <input
                  type="checkbox"
                  checked={filters.eTicket}
                  onChange={(e) =>
                    updateFilter('eTicket', undefined, e.target.checked)
                  }
                  className="form-checkbox h-4 w-4 text-primary focus:ring-primary rounded border-gray-300"
                />
                <span className="text-sm font-medium">E-Ticket Available</span>
              </label>
            </div>
          )}
        </div>

        {/* Clear All Button */}
        <button
          className="w-full py-2 px-4 border border-primary text-primary rounded-md text-sm font-medium hover:bg-primary hover:text-white transition-colors"
          onClick={() =>
            setFilters({
              outboundTime: {
                morning: false,
                afternoon: false,
                evening: false,
              },
              returnTime: {
                morning: false,
                afternoon: false,
                evening: false,
              },
              outboundStops: {
                direct: false,
                oneStop: false,
                multiplStops: false,
              },
              returnStops: {
                direct: false,
                oneStop: false,
                multiplStops: false,
              },
              refundable: false,
              eTicket: false,
              airlines: {},
            })
          }
        >
          Clear All Filters
        </button>
      </div>
    </div>
  )
}

export default FlightFilterSidebar
