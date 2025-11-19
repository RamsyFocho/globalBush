'use client'

import { format, addDays, isValid } from 'date-fns'
import { useEffect, useState } from 'react'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import type { DateRange } from 'react-day-picker'

type Props = {
  calendarMode: 'single' | 'range'
  borderStyle?: boolean
  value: {
    departureDate: Date
    returnDate?: Date
  }
  onChange: (value: { departureDate: Date; returnDate?: Date }) => void
}

const DepartureAndReturnDateSelector = ({
  calendarMode,
  borderStyle = true,
  value,
  onChange,
}: Props) => {
  // keep local state synced with parent
  const [singleDate, setSingleDate] = useState<Date | undefined>(
    value.departureDate
  )
  const [rangeDate, setRangeDate] = useState<DateRange | undefined>({
    from: value.departureDate,
    to: value.returnDate ?? addDays(value.departureDate, 7),
  })

  useEffect(() => {
    if (calendarMode === 'single' && singleDate) {
      onChange({ departureDate: singleDate })
    } else if (calendarMode === 'range' && rangeDate?.from) {
      onChange({
        departureDate: rangeDate.from,
        returnDate: rangeDate.to,
      })
    }
  }, [singleDate, rangeDate])

  const getDisplayText = () => {
    if (calendarMode === 'single') {
      return singleDate && isValid(singleDate)
        ? format(singleDate, 'd MMM yy')
        : 'Select a date'
    }
    if (!rangeDate?.from && !rangeDate?.to) return 'Departure - Return'
    return `${
      rangeDate?.from && isValid(rangeDate.from)
        ? format(rangeDate.from, 'd MMM yy')
        : 'departure'
    } → ${rangeDate?.to && isValid(rangeDate.to) ? format(rangeDate.to, 'd MMM yy') : 'return'}`
  }

  return (
    <div className="h-full w-64">
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={`flex flex-col justify-center h-full w-full px-5 ${
              borderStyle ? 'border-r-2 border-primary' : ''
            } text-left`}
          >
            <label className="text-gray-500 text-sm">When?</label>
            <span className="text-gray-800 line-clamp-1">
              {getDisplayText()}
            </span>
          </button>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          className="w-auto top-full p-0 border-none shadow-lg rounded-xl overflow-hidden"
        >
          {calendarMode === 'single' ? (
            <Calendar
              mode="single"
              selected={singleDate}
              onSelect={setSingleDate}
              className="bg-white p-4"
              disabled={{ before: new Date() }}
            />
          ) : (
            <Calendar
              mode="range"
              selected={rangeDate}
              onSelect={setRangeDate}
              numberOfMonths={2}
              className="bg-white p-4"
              disabled={{ before: new Date() }}
            />
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default DepartureAndReturnDateSelector
