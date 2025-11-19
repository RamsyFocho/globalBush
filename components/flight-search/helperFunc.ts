export const formatTime = (dateTime: Date | string) => {
  return new Date(dateTime).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export const formatDate = (dateTime: Date | string) => {
  return new Date(dateTime).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export const calculateTotalDuration = (segments: any) => {
  const firstSeg = segments[0].FlightSegment
  const lastSeg = segments[segments.length - 1].FlightSegment
  const start = new Date(firstSeg.DepartureDateTime).getTime()
  const end = new Date(lastSeg.ArrivalDateTime).getTime()
  const diffHours = Math.round((end - start) / (1000 * 60 * 60))
  return `${Math.floor(diffHours / 24)}d ${diffHours % 24}h`
}

export const getAirlineLogo = (code: string) => {
  const colors: Record<string, string> = {
    ET: 'bg-green-600',
    FA: 'bg-blue-600',
    default: 'bg-gray-600',
  }
  return colors[code] || colors.default
}
