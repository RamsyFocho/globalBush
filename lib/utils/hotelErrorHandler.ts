// utils/errorHandler.ts
export interface ApiError {
  type:
    | 'access'
    | 'validation'
    | 'availability'
    | 'session'
    | 'payment'
    | 'cancellation'
    | 'no-error'
    | 'other'
  message: string
}

export function handleHotelApiError(error: any): ApiError {
  // Extract possible error message from different structures
  const rawMessage =
    error?.status?.error?.[0]?.errorMessage ||
    error?.error?.message ||
    error?.status?.error ||
    error?.errorMessage ||
    error?.status?.errorMessage ||
    error?.error ||
    null

  // ✅ If no errors detected
  if (!rawMessage) {
    return {
      type: 'no-error',
      message: 'No errors found. Response is valid.',
    }
  }
  console.log('Raw message ', rawMessage)
  // Handle specific known error cases
  switch (rawMessage) {
    case 'No Access':
      return {
        type: 'access',
        message: 'Access denied. Please check your credentials.',
      }

    case 'Invalid access':
      return { type: 'access', message: 'Invalid access key or login details.' }

    case 'Check out date must be atleast 1 day after checkin.':
      return {
        type: 'validation',
        message: 'Your check-out date must be at least one day after check-in.',
      }

    case 'Adult count required':
      return {
        type: 'validation',
        message: 'Please provide the number of adults for the booking.',
      }

    case 'Child count required':
      return {
        type: 'validation',
        message: 'Please provide the number of children for the booking.',
      }

    case 'Room Count must be integer a value':
      return {
        type: 'validation',
        message: 'Room count must be a valid integer.',
      }

    case 'City name required':
      return {
        type: 'validation',
        message: 'Please enter a city name to continue.',
      }

    case 'fetch failed':
      return {
        type: 'availability',
        message: "Make sure that you're connected to the internet",
      }

    case 'No Rooms Found':
      return {
        type: 'availability',
        message: 'No rooms are available for the selected dates.',
      }

    case 'Invalid sessionId or session expired.':
      return {
        type: 'session',
        message: 'Your session has expired. Please try again.',
      }

    case 'In-Sufficient Balance.':
      return {
        type: 'payment',
        message: 'Booking failed due to insufficient balance.',
      }

    default:
      // Handle special patterns
      if (rawMessage?.includes('Child age at room')) {
        return { type: 'validation', message: rawMessage }
      }

      if (error?.status === 'Failed' && error?.cancelled === 'FALSE') {
        return {
          type: 'cancellation',
          message: 'Cancellation failed. Please try again.',
        }
      }

      if (
        error?.status?.sessionId &&
        Array.isArray(error?.itineraries) &&
        error.itineraries.length === 0
      ) {
        return {
          type: 'availability',
          message: 'No itineraries found for this search.',
        }
      }

      return {
        type: 'other',
        message: rawMessage || 'An unexpected error occurred.',
      }
  }
}
