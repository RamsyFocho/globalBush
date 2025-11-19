import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  CalendarIcon,
  User,
  ArrowRightLeft,
  MapPin,
  MapPinned,
} from 'lucide-react'
import { format } from 'date-fns'
import Image from 'next/image'

export function TransferOptions() {
  return (
    <div className="relative">
      {/* Background image section */}
      <div
        className="relative w-full h-[35rem] sm:h-96 md:h-[28rem] lg:h-96 bg-cover bg-center flex flex-col items-center justify-center"
        style={{ backgroundImage: "url('/images/plane.jpg')" }}
      >
        {/* Overlay to darken background image for better text readability */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Content wrapper for text only */}
        <div className="relative z-10 flex flex-col items-center px-4">
          <h1 className="text-5xl font-extrabold text-white text-center mb-2 leading-tight">
            BOOK YOUR RIDE. WORLDWIDE.
          </h1>
          <p className="text-xl text-white text-center">
            Your airport transfer & chauffeur service
          </p>
        </div>
      </div>

      {/* Booking form positioned to overlap image */}
      <div className="relative -mt-36 sm:-mt-32 md:-mt-40 lg:-mt-32 px-4 pb-16">
        <div className="bg-gray-800 bg-opacity-95 rounded-lg shadow-xl p-8 max-w-5xl w-full mx-auto backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Where would you like to be picked up?
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g. 50667 Cologne, Sample Street 120"
                />
              </div>
            </div>

            {/* Drop-off Location */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Where would you like to be dropped off?
              </label>
              <div className="relative">
                <MapPinned className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g. Airport Cologne-Bonn (CGN) / Cologne Central Station"
                />
              </div>
            </div>
          </div>

          {/* Date, Time, Passengers, and Search Button */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end mb-4">
            {/* Date Picker */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Pick up date and time
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal bg-gray-700 text-white border-gray-600 hover:bg-gray-600 hover:text-white"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-gray-400" />
                    {format(new Date(), 'dd.MM.yyyy')}{' '}
                    {/* Dynamically set current date */}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-gray-700 border-gray-600 text-white">
                  <Calendar mode="single" initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            {/* Time Inputs */}
            <div className="flex space-x-1 items-end">
              <input
                type="text"
                className="w-16 p-2 border border-gray-600 rounded-md text-center bg-gray-700 text-white placeholder-gray-400"
                defaultValue="00"
              />
              <span className="flex items-center text-white text-lg font-bold">
                :
              </span>
              <input
                type="text"
                className="w-16 p-2 border border-gray-600 rounded-md text-center bg-gray-700 text-white placeholder-gray-400"
                defaultValue="00"
              />
              <div className="flex items-center px-2 py-2 border border-gray-600 rounded-md bg-gray-700 text-white">
                <span className="text-sm">(midnight)</span>
              </div>
            </div>

            {/* Passengers Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Passengers
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400"
                  defaultValue="1 Passenger"
                />
              </div>
            </div>

            {/* Search Fixed Prices Button */}
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-md shadow-lg transition-colors duration-300">
              SEARCH FIXED PRICES
            </Button>
          </div>

          {/* Return Trip and Payment Options */}
          <div className="flex justify-between items-center text-sm mt-6">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="return-trip"
                className="h-4 w-4 accent-purple-600"
              />
              <label htmlFor="return-trip" className="text-gray-300">
                Return/connection trip
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-300">
                Cashless and convenient online payments with
              </span>
              {/* You'll need to ensure these images are in your public/images directory */}
              <Image
                src="/images/paypal-logo.png"
                alt="PayPal"
                width={48}
                height={48}
              />
              <Image
                src="/images/visa-logo.png"
                alt="Visa"
                width={48}
                height={48}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
