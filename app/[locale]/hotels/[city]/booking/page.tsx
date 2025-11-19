'use client'
import React, { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'react-toastify'
import {
  User,
  Baby,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Bed,
  Trash2,
  Mail,
  Phone,
  MessageSquare,
  AlertCircle,
} from 'lucide-react'

interface GuestInfo {
  title: string
  firstName: string
  lastName: string
}

interface RoomOccupancy {
  room_no: number
  adult: GuestInfo[]
  child?: GuestInfo[]
}

interface BookingData {
  sessionId: string
  productId: string
  tokenId: string
  rateBasisId: string
  clientRef: string
  customerEmail: string
  customerPhone: string
  bookingNote: string
  paxDetails: RoomOccupancy[]
}

interface OccupancyData {
  room_no: number
  adult: number
  child: number
  child_age: number[]
}

export default function BookingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('sessionId') || ''
  const productId = searchParams.get('productId') || ''
  const tokenId = searchParams.get('tokenId') || ''
  const rateBasisId = searchParams.get('rateBasisId') || ''
  const hotelName = searchParams.get('hotelName') || ''
  const hotelAddress = searchParams.get('hotelAddress') || ''
  const maxOccupancy = parseInt(searchParams.get('maxOccupancy') || '2')

  // Safely get occupancy data from localStorage
  const [occupancy, setOccupancy] = useState<OccupancyData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const hotelSearchData = localStorage.getItem('hotelSearchData')
      if (hotelSearchData) {
        const parsedData = JSON.parse(hotelSearchData)
        const occupancyData = parsedData.occupancy || []
        setOccupancy(occupancyData)
        console.log('Occupancy data:', occupancyData)
      } else {
        console.warn('No hotel search data found in localStorage')
        // Set default occupancy if none found
        setOccupancy([{ room_no: 1, adult: 1, child: 0, child_age: [] }])
      }
    } catch (error) {
      console.error('Error reading occupancy data:', error)
      // Set default occupancy on error
      setOccupancy([{ room_no: 1, adult: 1, child: 0, child_age: [] }])
    } finally {
      setIsLoading(false)
    }
  }, [])

  const [numberOfRooms, setNumberOfRooms] = useState(() => {
    const rooms = searchParams.get('rooms')
    return rooms ? parseInt(rooms, 10) : 1
  })

  const generateClientRef = () => {
    return 'TDB' + Math.floor(10000 + Math.random() * 90000)
  }

  const [currentStep, setCurrentStep] = useState(1)
  const [bookingData, setBookingData] = useState<BookingData>({
    sessionId,
    productId,
    tokenId,
    rateBasisId,
    clientRef: generateClientRef(),
    customerEmail: '',
    customerPhone: '',
    bookingNote: '',
    paxDetails: [],
  })

  // Initialize paxDetails when occupancy data is loaded
  // Initialize paxDetails only once or when occupancy changes (not on every re-render)
  useEffect(() => {
    if (isLoading || occupancy.length === 0) return

    if (!sessionId || !productId || !tokenId) {
      toast.error('Missing required parameters')
      return
    }

    setBookingData((prevData) => {
      // If paxDetails already exist, don't overwrite them
      if (prevData.paxDetails.length > 0) {
        // If occupancy increased, add new rooms only
        if (occupancy.length > prevData.paxDetails.length) {
          const newRooms = occupancy
            .slice(prevData.paxDetails.length)
            .map((roomOcc, i) => ({
              room_no: prevData.paxDetails.length + i + 1,
              adult: Array.from({ length: roomOcc.adult }, () => ({
                title: '',
                firstName: '',
                lastName: '',
              })),
              child:
                roomOcc.child > 0
                  ? Array.from({ length: roomOcc.child }, () => ({
                      title: '',
                      firstName: '',
                      lastName: '',
                    }))
                  : undefined,
            }))

          return {
            ...prevData,
            paxDetails: [...prevData.paxDetails, ...newRooms],
          }
        }
        return prevData
      }

      // If no paxDetails yet, initialize all
      const initialPaxDetails = occupancy
        .slice(0, numberOfRooms)
        .map((roomOcc, i) => ({
          room_no: i + 1,
          adult: Array.from({ length: roomOcc.adult }, () => ({
            title: '',
            firstName: '',
            lastName: '',
          })),
          child:
            roomOcc.child > 0
              ? Array.from({ length: roomOcc.child }, () => ({
                  title: '',
                  firstName: '',
                  lastName: '',
                }))
              : undefined,
        }))

      return {
        ...prevData,
        paxDetails: initialPaxDetails,
      }
    })
  }, [isLoading, occupancy])

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [bookingResponse, setBookingResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check if all guest information is completely filled
  const isAllGuestInfoFilled = (): boolean => {
    if (bookingData.paxDetails.length === 0) return false

    for (const room of bookingData.paxDetails) {
      // Check all adults in the room
      for (const adult of room.adult) {
        if (
          !adult.title?.trim() ||
          !adult.firstName?.trim() ||
          !adult.lastName?.trim()
        ) {
          return false
        }
      }

      // Check all children in the room
      if (room.child) {
        for (const child of room.child) {
          if (
            !child.title?.trim() ||
            !child.firstName?.trim() ||
            !child.lastName?.trim()
          ) {
            return false
          }
        }
      }
    }
    return true
  }

  // Check if all required guests are added based on occupancy
  const isAllGuestsAdded = (): boolean => {
    if (bookingData.paxDetails.length === 0) return false

    for (let i = 0; i < bookingData.paxDetails.length; i++) {
      const room = bookingData.paxDetails[i]
      const roomOccupancy = occupancy[i]

      if (!roomOccupancy) continue

      // Check if all required adults are added
      if (room.adult.length !== roomOccupancy.adult) {
        return false
      }

      // Check if all required children are added
      const currentChildren = room.child?.length || 0
      if (currentChildren !== roomOccupancy.child) {
        return false
      }
    }
    return true
  }

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      if (!bookingData.customerEmail)
        newErrors.customerEmail = 'Email is required'
      else if (!/\S+@\S+\.\S+/.test(bookingData.customerEmail))
        newErrors.customerEmail = 'Email is invalid'

      if (!bookingData.customerPhone)
        newErrors.customerPhone = 'Phone number is required'
    } else if (step === 2) {
      // Check if all required guests are added
      if (!isAllGuestsAdded()) {
        newErrors.guests =
          'Please add all required guests based on your occupancy selection'
      }

      // Check if all guest information is filled
      if (!isAllGuestInfoFilled()) {
        newErrors.guestInfo = 'Please fill all guest information completely'
      }

      // Detailed validation for each guest
      bookingData.paxDetails.forEach((room, roomIndex) => {
        room.adult.forEach((adult, adultIndex) => {
          if (!adult.title?.trim())
            newErrors[`room-${roomIndex}-adult-${adultIndex}-title`] =
              'Title is required'
          if (!adult.firstName?.trim())
            newErrors[`room-${roomIndex}-adult-${adultIndex}-firstName`] =
              'First name is required'
          if (!adult.lastName?.trim())
            newErrors[`room-${roomIndex}-adult-${adultIndex}-lastName`] =
              'Last name is required'
        })

        room.child?.forEach((child, childIndex) => {
          if (!child.title?.trim())
            newErrors[`room-${roomIndex}-child-${childIndex}-title`] =
              'Title is required'
          if (!child.firstName?.trim())
            newErrors[`room-${roomIndex}-child-${childIndex}-firstName`] =
              'First name is required'
          if (!child.lastName?.trim())
            newErrors[`room-${roomIndex}-child-${childIndex}-lastName`] =
              'Last name is required'
        })
      })
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    } else {
      // Show specific error messages
      if (currentStep === 2) {
        if (!isAllGuestsAdded()) {
          toast.error('Please add all required guests before proceeding')
        } else if (!isAllGuestInfoFilled()) {
          toast.error('Please fill all guest information completely')
        } else {
          toast.error('Please fix all errors before proceeding')
        }
      }
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setBookingData({
      ...bookingData,
      [name]: value,
    })
  }

  const updateGuestInfo = (
    roomIndex: number,
    type: 'adult' | 'child',
    guestIndex: number,
    field: keyof GuestInfo,
    value: string
  ) => {
    const updatedPaxDetails = [...bookingData.paxDetails]
    const guests = [...(updatedPaxDetails[roomIndex][type] as GuestInfo[])]
    guests[guestIndex] = { ...guests[guestIndex], [field]: value }
    updatedPaxDetails[roomIndex] = {
      ...updatedPaxDetails[roomIndex],
      [type]: guests,
    }

    setBookingData({
      ...bookingData,
      paxDetails: updatedPaxDetails,
    })

    // Clear specific error when user starts typing
    const errorKey = `room-${roomIndex}-${type}-${guestIndex}-${field}`
    if (errors[errorKey]) {
      const newErrors = { ...errors }
      delete newErrors[errorKey]
      setErrors(newErrors)
    }
  }

  // Add guest restricted by room occupancy
  const addGuest = (roomIndex: number, type: 'adult' | 'child') => {
    const roomOccupancy = occupancy[roomIndex]

    if (!roomOccupancy) {
      toast.error('Room configuration not found.')
      return
    }

    const updatedPaxDetails = [...bookingData.paxDetails]
    const guests = [...(updatedPaxDetails[roomIndex][type] as GuestInfo[])]

    // Check adult limits
    if (type === 'adult' && guests.length >= roomOccupancy.adult) {
      toast.error(
        `Maximum ${roomOccupancy.adult} adults allowed in Room ${roomIndex + 1}.`
      )
      return
    }

    // Check child limits
    if (type === 'child' && guests.length >= roomOccupancy.child) {
      toast.error(
        `Maximum ${roomOccupancy.child} children allowed in Room ${roomIndex + 1}.`
      )
      return
    }

    guests.push({ title: '', firstName: '', lastName: '' })
    updatedPaxDetails[roomIndex] = {
      ...updatedPaxDetails[roomIndex],
      [type]: guests,
    }

    setBookingData({
      ...bookingData,
      paxDetails: updatedPaxDetails,
    })
  }

  const removeGuest = (
    roomIndex: number,
    type: 'adult' | 'child',
    guestIndex: number
  ) => {
    const updatedPaxDetails = [...bookingData.paxDetails]
    const guests = [...(updatedPaxDetails[roomIndex][type] as GuestInfo[])]

    // Don't remove if it would go below the required minimum
    const roomOccupancy = occupancy[roomIndex]
    if (
      roomOccupancy &&
      type === 'adult' &&
      guests.length <= roomOccupancy.adult
    ) {
      toast.error(
        `At least ${roomOccupancy.adult} adults are required in Room ${roomIndex + 1}.`
      )
      return
    }

    guests.splice(guestIndex, 1)
    updatedPaxDetails[roomIndex] = {
      ...updatedPaxDetails[roomIndex],
      [type]: guests,
    }

    setBookingData({
      ...bookingData,
      paxDetails: updatedPaxDetails,
    })
  }

  // Add room restricted by occupancy
  const addRoom = () => {
    setBookingData((prev) => {
      if (prev.paxDetails.length >= occupancy.length) {
        toast.error('You cannot add more rooms than selected in your search.')
        return prev
      }

      const newRoomIndex = prev.paxDetails.length
      const roomOccupancy = occupancy[newRoomIndex]

      if (!roomOccupancy) {
        toast.error('No more rooms available in your booking.')
        return prev
      }

      const newRoom: RoomOccupancy = {
        room_no: newRoomIndex + 1,
        adult: Array.from({ length: roomOccupancy.adult }, () => ({
          title: '',
          firstName: '',
          lastName: '',
        })),
        child:
          roomOccupancy.child > 0
            ? Array.from({ length: roomOccupancy.child }, () => ({
                title: '',
                firstName: '',
                lastName: '',
              }))
            : undefined,
      }

      return {
        ...prev,
        paxDetails: [...prev.paxDetails, newRoom],
      }
    })

    setNumberOfRooms((prev) => prev + 1)
  }

  // Remove room ensuring we don't go below 1
  const removeRoom = (roomIndex: number) => {
    if (bookingData.paxDetails.length <= 1) {
      toast.error('At least one room is required.')
      return
    }

    const updatedPaxDetails = bookingData.paxDetails.filter(
      (_, index) => index !== roomIndex
    )

    // Re-number rooms
    updatedPaxDetails.forEach((room, index) => {
      room.room_no = index + 1
    })

    setBookingData({
      ...bookingData,
      paxDetails: updatedPaxDetails,
    })
    setNumberOfRooms((prev) => Math.max(1, prev - 1))
  }

  const transformPayload = (data: BookingData) => {
    return {
      ...data,
      hotelName,
      hotelAddress,
      paxDetails: data.paxDetails.map((room) => {
        const transformGroup = (group?: GuestInfo[]) => {
          if (!group || group.length === 0) return undefined
          return {
            title: group.map((g) => g.title),
            firstName: group.map((g) => g.firstName),
            lastName: group.map((g) => g.lastName),
          }
        }

        return {
          room_no: room.room_no,
          adult: transformGroup(room.adult),
          child: transformGroup(room.child),
        }
      }),
    }
  }

  interface BookingResponse {
    bookingId: string
    status: string
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validateStep(3)) {
      setLoading(true)
      setError(null)
      const payload = transformPayload(bookingData)

      console.log('Booking data:', payload)

      try {
        const response = await fetch('/api/hotels/booking', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          const errorData = await response.json()
          console.error(errorData.error.error);
          throw new Error(errorData.error.error || 'Booking Failed!!')
        }

        const result: BookingResponse = await response.json()

        console.log('Booking result:', result)

        if (result.status?.errors) {
          toast.error(
            result.status?.errors
              .map((error: any) => error.errorMessage)
              .join(', ')
          )
          return
        }
        if (result.status?.error) {
          toast.error(result.status?.error)
          return
        }

        setBookingResponse(result)
        setCurrentStep(4) // Move to the confirmation step
      } catch (err: any) {
        setError(err.message)
        console.error("Error=>> ",err.message)
        toast.error(err.message)
        if (err.message == 'session expired or invalid sessionId') {          
          setTimeout(() => {
            console.log('3 seconds passed!')
          }, 3000) // 3000 ms = 3 seconds
          router.push('/hotels')
          return
        }
      } finally {
        setLoading(false)
      }
    }
  }

  const StepIndicator = () => (
    <div className="flex justify-center mb-10">
      <div className="flex items-center w-full max-w-md">
        {[
          { step: 1, label: 'Contact' },
          { step: 2, label: 'Guests' },
          { step: 3, label: 'Review' },
          { step: 4, label: 'Confirmation' },
        ].map(({ step, label }) => (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 ${
                  currentStep >= step
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {currentStep > step ? <CheckCircle size={24} /> : step}
              </div>
              <p
                className={`mt-2 text-sm font-medium ${
                  currentStep >= step ? 'text-blue-600' : 'text-gray-500'
                }`}
              >
                {label}
              </p>
            </div>
            {step < 4 && (
              <div
                className={`flex-1 h-1 mx-4 transition-colors duration-300 ${
                  currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )

  // Get completion status for step 2
  const getStep2CompletionStatus = () => {
    const allGuestsAdded = isAllGuestsAdded()
    const allInfoFilled = isAllGuestInfoFilled()

    return {
      allGuestsAdded,
      allInfoFilled,
      isComplete: allGuestsAdded && allInfoFilled,
    }
  }

  const step2Status = getStep2CompletionStatus()

  // Show loading state while initializing
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl bg-gray-50 min-h-screen">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking information...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl bg-gray-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Complete Your Booking
        </h1>
        <p className="text-gray-500 mb-8 text-center">
          Fill in the details to finalize your hotel reservation.
        </p>

        <StepIndicator />

        {/* Step 2 Validation Banner */}
        {currentStep === 2 && (
          <div className="mb-6 p-4 rounded-lg border-2 border-blue-200 bg-blue-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <AlertCircle className="text-blue-600 mr-3" size={20} />
                <div>
                  <h3 className="font-semibold text-blue-800">
                    Complete Guest Information Required
                  </h3>
                  <p className="text-sm text-blue-700">
                    Please fill all guest details to continue
                  </p>
                </div>
              </div>
              <div className="text-sm text-blue-800 font-medium">
                {step2Status.allGuestsAdded && step2Status.allInfoFilled ? (
                  <span className="text-green-600">✓ Ready to continue</span>
                ) : (
                  <span>
                    {!step2Status.allGuestsAdded && 'Add guests • '}
                    {!step2Status.allInfoFilled && 'Fill information'}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {currentStep === 1 && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                <User className="mr-3 text-blue-600" />
                Your Contact Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="customerEmail"
                    value={bookingData.customerEmail}
                    onChange={handleInputChange}
                    className={`w-full p-3 pl-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                      errors.customerEmail
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="your@email.com"
                  />
                  {errors.customerEmail && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.customerEmail}
                    </p>
                  )}
                </div>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    name="customerPhone"
                    value={bookingData.customerPhone}
                    onChange={handleInputChange}
                    className={`w-full p-3 pl-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                      errors.customerPhone
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="+1 234 567 8900"
                  />
                  {errors.customerPhone && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.customerPhone}
                    </p>
                  )}
                </div>
              </div>

              <div className="relative">
                <MessageSquare className="absolute left-3 top-5 text-gray-400" />
                <textarea
                  name="bookingNote"
                  value={bookingData.bookingNote}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Any special requests or notes for your stay..."
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                  <Bed className="mr-3 text-blue-600" />
                  Guest <span className="hidden md:block"> Information </span>:
                  <p className="text-sm text-gray-600 ml-2 underline font-bold">
                    {occupancy.map((room: any, index: any) => (
                      <span key={index}>
                        Room {room.room_no} : {room.adult} Adult
                        {room.adult !== 1 && 's'}
                        {room.child > 0 && (
                          <>
                            {' — '}
                            {room.child} Child{room.child !== 1 && 'ren'}
                          </>
                        )}
                        {index < occupancy.length - 1 && ' • '}
                      </span>
                    ))}
                  </p>
                </h2>
                {/* <button
                  type="button"
                  onClick={addRoom}
                  disabled={bookingData.paxDetails.length >= occupancy.length}
                  className={`flex items-center px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                    bookingData.paxDetails.length >= occupancy.length
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  <Plus size={16} className="mr-2" />
                  Add Room
                </button> */}
              </div>

              {bookingData.paxDetails.map((room, roomIndex) => {
                const roomOccupancy = occupancy[roomIndex]
                if (!roomOccupancy) return null

                const currentAdults = room.adult.length
                const currentChildren = room.child?.length || 0

                return (
                  <div
                    key={roomIndex}
                    className="border border-gray-200 rounded-xl p-6 relative transition-all hover:shadow-md"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">
                          Room {room.room_no}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {currentAdults}/{roomOccupancy.adult} adults •{' '}
                          {currentChildren}/{roomOccupancy.child} children
                        </p>
                      </div>
                      {bookingData.paxDetails.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeRoom(roomIndex)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          title="Remove Room"
                        >
                          <Trash2 size={20} />
                        </button>
                      )}
                    </div>

                    {/* Adults */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900 flex items-center">
                          <User className="mr-2 text-gray-600" />
                          Adults ({currentAdults}/{roomOccupancy.adult})
                        </h4>
                        <button
                          type="button"
                          onClick={() => addGuest(roomIndex, 'adult')}
                          disabled={currentAdults >= roomOccupancy.adult}
                          className={`text-sm flex items-center font-medium ${
                            currentAdults >= roomOccupancy.adult
                              ? 'text-gray-400 cursor-not-allowed'
                              : 'text-blue-600 hover:text-blue-800'
                          }`}
                        >
                          <Plus size={16} className="mr-1" />
                          Add Adult
                        </button>
                      </div>

                      {room.adult.map((adult, adultIndex) => (
                        <div
                          key={adultIndex}
                          className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-medium text-gray-700">
                              Adult {adultIndex + 1}
                            </span>
                            {room.adult.length > roomOccupancy.adult && (
                              <button
                                type="button"
                                onClick={() =>
                                  removeGuest(roomIndex, 'adult', adultIndex)
                                }
                                className="text-red-500 hover:text-red-700"
                              >
                                <Minus size={20} />
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <select
                              value={adult.title}
                              onChange={(e) =>
                                updateGuestInfo(
                                  roomIndex,
                                  'adult',
                                  adultIndex,
                                  'title',
                                  e.target.value
                                )
                              }
                              className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                errors[
                                  `room-${roomIndex}-adult-${adultIndex}-title`
                                ]
                                  ? 'border-red-500'
                                  : 'border-gray-300'
                              }`}
                            >
                              <option value="">Title *</option>
                              <option value="Mr">Mr</option>
                              <option value="Mrs">Mrs</option>
                              <option value="Ms">Ms</option>
                              <option value="Miss">Miss</option>
                              <option value="Dr">Dr</option>
                            </select>

                            <input
                              type="text"
                              value={adult.firstName}
                              onChange={(e) =>
                                updateGuestInfo(
                                  roomIndex,
                                  'adult',
                                  adultIndex,
                                  'firstName',
                                  e.target.value
                                )
                              }
                              className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                errors[
                                  `room-${roomIndex}-adult-${adultIndex}-firstName`
                                ]
                                  ? 'border-red-500'
                                  : 'border-gray-300'
                              }`}
                              placeholder="First Name *"
                            />

                            <input
                              type="text"
                              value={adult.lastName}
                              onChange={(e) =>
                                updateGuestInfo(
                                  roomIndex,
                                  'adult',
                                  adultIndex,
                                  'lastName',
                                  e.target.value
                                )
                              }
                              className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                errors[
                                  `room-${roomIndex}-adult-${adultIndex}-lastName`
                                ]
                                  ? 'border-red-500'
                                  : 'border-gray-300'
                              }`}
                              placeholder="Last Name *"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Children */}
                    {roomOccupancy.child > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900 flex items-center">
                            <Baby className="mr-2 text-gray-600" />
                            Children ({currentChildren}/{roomOccupancy.child})
                          </h4>
                          <button
                            type="button"
                            onClick={() => addGuest(roomIndex, 'child')}
                            disabled={currentChildren >= roomOccupancy.child}
                            className={`text-sm flex items-center font-medium ${
                              currentChildren >= roomOccupancy.child
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-blue-600 hover:text-blue-800'
                            }`}
                          >
                            <Plus size={16} className="mr-1" />
                            Add Child
                          </button>
                        </div>

                        {room.child &&
                          room.child.map((child, childIndex) => (
                            <div
                              key={childIndex}
                              className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                            >
                              <div className="flex justify-between items-center mb-3">
                                <span className="font-medium text-gray-700">
                                  Child {childIndex + 1}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeGuest(roomIndex, 'child', childIndex)
                                  }
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <Minus size={20} />
                                </button>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <select
                                  value={child.title}
                                  onChange={(e) =>
                                    updateGuestInfo(
                                      roomIndex,
                                      'child',
                                      childIndex,
                                      'title',
                                      e.target.value
                                    )
                                  }
                                  className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                    errors[
                                      `room-${roomIndex}-child-${childIndex}-title`
                                    ]
                                      ? 'border-red-500'
                                      : 'border-gray-300'
                                  }`}
                                >
                                  <option value="">Title *</option>
                                  <option value="Master">Master</option>
                                  <option value="Miss">Miss</option>
                                </select>

                                <input
                                  type="text"
                                  value={child.firstName}
                                  onChange={(e) =>
                                    updateGuestInfo(
                                      roomIndex,
                                      'child',
                                      childIndex,
                                      'firstName',
                                      e.target.value
                                    )
                                  }
                                  className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                    errors[
                                      `room-${roomIndex}-child-${childIndex}-firstName`
                                    ]
                                      ? 'border-red-500'
                                      : 'border-gray-300'
                                  }`}
                                  placeholder="First Name *"
                                />

                                <input
                                  type="text"
                                  value={child.lastName}
                                  onChange={(e) =>
                                    updateGuestInfo(
                                      roomIndex,
                                      'child',
                                      childIndex,
                                      'lastName',
                                      e.target.value
                                    )
                                  }
                                  className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                                    errors[
                                      `room-${roomIndex}-child-${childIndex}-lastName`
                                    ]
                                      ? 'border-red-500'
                                      : 'border-gray-300'
                                  }`}
                                  placeholder="Last Name *"
                                />
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={addRoom}
                      disabled={
                        bookingData.paxDetails.length >= occupancy.length
                      }
                      className={`flex items-center px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                        bookingData.paxDetails.length >= occupancy.length
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }`}
                    >
                      <Plus size={16} className="mr-2" />
                      Add Room
                    </button>
                  </div>
                )
              })}

              {/* Validation Summary */}
              {!step2Status.isComplete && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <AlertCircle className="text-yellow-600 mr-3" size={20} />
                    <div>
                      <h4 className="font-semibold text-yellow-800">
                        Action Required
                      </h4>
                      <ul className="text-sm text-yellow-700 mt-1 list-disc list-inside">
                        {!step2Status.allGuestsAdded && (
                          <li>
                            Add all required guests based on your occupancy
                            selection
                          </li>
                        )}
                        {!step2Status.allInfoFilled && (
                          <li>
                            Fill all guest information completely (title, first
                            name, last name)
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Steps 3 and 4 remain the same */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800 text-center">
                Review Your Booking
              </h2>

              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-center">
                <h3 className="font-bold text-lg text-blue-800">
                  Booking Reference: {bookingData.clientRef}
                </h3>
                <p className="text-sm text-blue-700 mt-1">
                  Please save this number for your records.
                </p>
              </div>

              <div className="border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-lg text-gray-800 mb-4">
                  Contact Information
                </h3>
                <div className="space-y-2">
                  <p>
                    <span className="font-medium text-gray-600">Email:</span>{' '}
                    {bookingData.customerEmail}
                  </p>
                  <p>
                    <span className="font-medium text-gray-600">Phone:</span>{' '}
                    {bookingData.customerPhone}
                  </p>
                  {bookingData.bookingNote && (
                    <p>
                      <span className="font-medium text-gray-600">
                        Special Requests:
                      </span>{' '}
                      {bookingData.bookingNote}
                    </p>
                  )}
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-lg text-gray-800 mb-4">
                  {/* include the total number of pax details and precise the number of children and adults */}
                  Guest Details{' '}
                </h3>
                {bookingData.paxDetails.map((room, roomIndex) => (
                  <div key={roomIndex} className="mb-4 last:mb-0">
                    <h4 className="font-bold text-md text-gray-700 mb-2 border-b pb-2">
                      Room {room.room_no}
                    </h4>

                    <div className="mb-3">
                      <h5 className="font-medium text-sm text-gray-600">
                        Adults
                      </h5>
                      <ul className="list-disc list-inside ml-4 mt-1 text-gray-800">
                        {room.adult.map((adult, adultIndex) => (
                          <li key={adultIndex}>
                            {adult.title} {adult.firstName} {adult.lastName}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {room.child && room.child.length > 0 && (
                      <div>
                        <h5 className="font-medium text-sm text-gray-600">
                          Children
                        </h5>
                        <ul className="list-disc list-inside ml-4 mt-1 text-gray-800">
                          {room.child.map((child, childIndex) => (
                            <li key={childIndex}>
                              {child.title} {child.firstName} {child.lastName}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center bg-green-50 border border-green-200 p-3 rounded-lg">
                <CheckCircle className="text-green-600 mr-2" />
                <span className="text-sm text-green-800">
                  By completing this booking, you agree to the terms and
                  conditions.
                </span>
              </div>
            </div>
          )}

          {currentStep === 4 && bookingResponse && (
            <div className="space-y-6 animate-fade-in">
              {/* Header */}
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-800">
                  Booking Confirmation
                </h2>
                <p className="text-gray-500 mt-2">
                  Your reservation has been successfully processed
                </p>
              </div>

              {/* Success Banner */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-6 rounded-xl text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </div>
                </div>
                <h3 className="font-bold text-xl text-green-800">
                  Booking Confirmed!
                </h3>
                <p className="text-sm text-green-700 mt-2">
                  Your booking reference is{' '}
                  <span className="font-mono font-semibold bg-green-100 px-2 py-1 rounded">
                    {bookingResponse.supplierConfirmationNum}
                  </span>
                </p>
              </div>

              {/* Main Booking Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Booking Information */}
                <div className="space-y-6">
                  {/* Status Card */}
                  <div className="border border-gray-200 rounded-xl p-6 bg-white">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                      Booking Status
                    </h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">
                          Reference Number
                        </p>
                        <p className="font-mono text-lg font-semibold">
                          {bookingResponse.supplierConfirmationNum}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          ></path>
                        </svg>
                        {bookingResponse.status}
                      </span>
                    </div>
                  </div>

                  {/* Guest Information */}
                  <div className="border border-gray-200 rounded-xl p-6 bg-white">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        ></path>
                      </svg>
                      Guest Informations
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600">Primary Guest</p>
                        <p className="font-medium">
                          {
                            bookingResponse.roomBookDetails.rooms[0].paxDetails
                              .name[0]
                          }
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <p className="text-sm text-gray-600">Email</p>
                          <p className="font-medium text-ellipsis text-wrap ">
                            {bookingResponse.roomBookDetails.customerEmail}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Phone</p>
                          <p className="font-medium">
                            {bookingResponse.roomBookDetails.customerPhone}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Stay Details */}
                <div className="space-y-6">
                  {/* Stay Information */}
                  <div className="border border-gray-200 rounded-xl p-6 bg-white">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        ></path>
                      </svg>
                      Stay Details
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Check-in</p>
                          <p className="font-semibold text-lg">
                            {bookingResponse.roomBookDetails.checkIn}
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            ></path>
                          </svg>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Check-out</p>
                          <p className="font-semibold text-lg">
                            {bookingResponse.roomBookDetails.checkOut}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-600">Duration</p>
                          <p className="font-semibold">
                            {bookingResponse.roomBookDetails.days} Night(s)
                          </p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-600">Hotel ID</p>
                          <p className="font-semibold font-mono">
                            {bookingResponse.roomBookDetails.hotelId}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Room & Pricing */}
                  <div className="border border-gray-200 rounded-xl p-6 bg-white">
                    <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                        ></path>
                      </svg>
                      Room & Pricing
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold">
                              {bookingResponse.roomBookDetails.rooms[0].name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {
                                bookingResponse.roomBookDetails.rooms[0]
                                  .boardType
                              }
                            </p>
                          </div>
                          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800">
                            {bookingResponse.roomBookDetails.fareType}
                          </span>
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-blue-900">
                            Total Amount
                          </span>
                          <span className="text-xl font-bold text-blue-900">
                            {bookingResponse.roomBookDetails.NetPrice}{' '}
                            {bookingResponse.roomBookDetails.currency}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cancellation Policy */}
              <div className="border border-orange-200 rounded-xl p-6 bg-orange-50">
                <h3 className="font-semibold text-lg text-orange-800 mb-3 flex items-center">
                  <svg
                    className="w-5 h-5 text-orange-600 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    ></path>
                  </svg>
                  Cancellation Policy
                </h3>
                <p className="text-orange-700">
                  {bookingResponse.roomBookDetails.cancellationPolicy}
                </p>
              </div>

              {/* Additional References */}
              <div className="border border-gray-200 rounded-xl p-6 bg-white">
                <h3 className="font-semibold text-lg text-gray-800 mb-4">
                  Additional References
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Client Reference</p>
                    <p className="font-mono font-semibold">
                      {bookingResponse.clientRefNum}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Product ID</p>
                    <p className="font-mono font-semibold">
                      {bookingResponse.productId}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Reference Number</p>
                    <p className="font-mono font-semibold">
                      {bookingResponse.referenceNum}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation buttons remain the same */}
          <div className="flex justify-between mt-10">
            {currentStep > 1 && currentStep < 4 ? (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="mr-2" />
                Back
              </button>
            ) : (
              <div></div>
            )}

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                Continue
                <ArrowRight className="ml-2" />
              </button>
            ) : currentStep === 3 ? (
              <button
                type="submit"
                className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-md hover:shadow-lg"
                // disabled={loading}
              >
                {loading ? 'Processing...' : 'Complete Booking'}
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  )
}
