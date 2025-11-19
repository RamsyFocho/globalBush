// components/PassengerSelector.tsx
'use client'

import { useState, useRef, useEffect } from 'react'
import { FaCaretDown, FaUser } from 'react-icons/fa6'
import { cn } from '@/lib/utils'
import { useFlightSearchStore } from '@/stores/flight-search-store'

interface PassengerSelectorProps {
  className?: string
}

const classes = ['Economy', 'Premium Economy', 'Business', 'First Class']
const passengerTypesInfo = [
  { label: 'Adults', sublabel: '(12+)', key: 'adults' },
  { label: 'Children', sublabel: '(2-11)', key: 'children' },
  { label: 'Infants', sublabel: '(0-2)', key: 'infants' },
]

export default function PassengerSelector({
  className,
}: PassengerSelectorProps) {
  const { cabin, setCabin } = useFlightSearchStore()

  const [openPassenger, setOpenPassenger] = useState(false)
  const [openClass, setOpenClass] = useState(false)
  const selectorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectorRef.current &&
        !selectorRef.current.contains(event.target as Node)
      ) {
        setOpenClass(false)
        setOpenPassenger(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const increment = (type: keyof typeof cabin.passengers) => {
    const maxValues = { adults: 9, children: 8, infants: 4 }
    if (cabin.passengers[type] < maxValues[type]) {
      const newPassengers = {
        ...cabin.passengers,
        [type]: cabin.passengers[type] + 1,
      }
      setCabin({ ...cabin, passengers: newPassengers })
    }
  }

  const decrement = (type: keyof typeof cabin.passengers) => {
    const minValue = type === 'adults' ? 1 : 0
    if (cabin.passengers[type] > minValue) {
      const newPassengers = {
        ...cabin.passengers,
        [type]: cabin.passengers[type] - 1,
      }
      setCabin({ ...cabin, passengers: newPassengers })
    }
  }

  const handleClassChange = (newClass: string) => {
    setCabin({ ...cabin, class: newClass })
    setOpenClass(false)
  }

  const totalPassengers = Object.values(cabin.passengers).reduce(
    (total, count) => total + count,
    0
  )

  return (
    <div className={cn('flex items-center gap-4', className)} ref={selectorRef}>
      {/* Passengers */}
      <div className="relative">
        <button
          className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-100 transition text-gray-700"
          onClick={() => {
            setOpenPassenger((prev) => !prev)
            setOpenClass(false)
          }}
        >
          <FaUser className="text-gray-600" />
          <span className="font-medium">{totalPassengers} Passengers</span>
          <FaCaretDown className="text-gray-600" />
        </button>

        {/* Passenger Dropdown */}
        {openPassenger && (
          <div className="absolute left-0 top-full mt-1 w-64 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-4 space-y-4">
            <h3 className="font-semibold text-gray-800">Select Passengers</h3>
            <div className="space-y-3">
              {passengerTypesInfo.map((item) => (
                <div
                  key={item.key}
                  className="flex justify-between items-center"
                >
                  <span className="text-gray-700">
                    {item.label}{' '}
                    <span className="text-gray-400 text-sm">
                      {item.sublabel}
                    </span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      className="w-6 h-6 rounded border flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 text-sm"
                      onClick={() =>
                        decrement(item.key as keyof typeof cabin.passengers)
                      }
                      disabled={
                        item.key === 'adults'
                          ? cabin.passengers[
                              item.key as keyof typeof cabin.passengers
                            ] <= 1
                          : cabin.passengers[
                              item.key as keyof typeof cabin.passengers
                            ] <= 0
                      }
                    >
                      −
                    </button>
                    <span className="w-4 text-center font-medium text-sm">
                      {
                        cabin.passengers[
                          item.key as keyof typeof cabin.passengers
                        ]
                      }
                    </span>
                    <button
                      type="button"
                      className="w-6 h-6 rounded border flex items-center justify-center text-gray-600 hover:bg-gray-100 text-sm"
                      onClick={() =>
                        increment(item.key as keyof typeof cabin.passengers)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              className="bg-primary hover:bg-yellow-500 transition py-2 rounded w-full text-white font-medium"
              onClick={() => setOpenPassenger(false)}
            >
              Done
            </button>
          </div>
        )}
      </div>

      {/* Class */}
      <div className="relative">
        <button
          onClick={() => {
            setOpenClass((prev) => !prev)
            setOpenPassenger(false)
          }}
          className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-100 transition text-gray-700"
        >
          <span className="font-medium">{cabin.class}</span>
          <FaCaretDown className="text-gray-600" />
        </button>

        {/* Class Dropdown */}
        {openClass && (
          <div className="absolute right-0 top-full mt-1 w-48 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-3">
            <h3 className="font-semibold text-gray-800 mb-2">Cabin Class</h3>
            <div className="grid gap-1">
              {classes.map((cls) => (
                <button
                  key={cls}
                  onClick={() => handleClassChange(cls)}
                  className={cn(
                    'w-full text-left px-2 py-1.5 rounded transition text-sm',
                    cls === cabin.class
                      ? 'bg-primary text-white font-medium'
                      : 'hover:bg-gray-100 text-gray-700'
                  )}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
