'use client'

import { useRouter } from 'next/navigation'

interface FlightTabsNavigationProps {
  flightTabs: string[]
  activeFlightTab: string
}

export function FlightTabsNavigation({
  flightTabs,
  activeFlightTab,
}: FlightTabsNavigationProps) {
  const router = useRouter()

  const handleFlightTabChange = (journeyType: string) => {
    const params = new URLSearchParams()
    params.set('tab', 'flights')
    params.set('journeyType', journeyType)

    router.replace(`?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex flex-wrap gap-4 mb-6 px-4">
      {flightTabs.map((option) => {
        const isActive = activeFlightTab === option
        return (
          <button
            type="button"
            key={option}
            onClick={() => handleFlightTabChange(option)}
            className={`relative pb-2 text-white transition-all duration-200 ${
              isActive ? 'font-bold' : 'opacity-80 hover:opacity-100'
            }`}
          >
            {option === 'Circle' ? 'Multi-city' : option}
            <span
              className={`absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 transition-transform duration-200 ${
                isActive ? 'scale-100' : 'scale-0'
              }`}
            ></span>
          </button>
        )
      })}
    </div>
  )
}
