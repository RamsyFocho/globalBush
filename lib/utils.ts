import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// export function formatCurrency(amount: number, currency = "XAF") {
// 	const formattedXAF = new Intl.NumberFormat("fr-GQ", {
// 		// 'fr-GQ' for French in Equatorial Guinea (example locale)
// 		style: "currency",
// 		currency: currency,
// 		maximumFractionDigits: 2,
// 		currencyDisplay: "code",
// 		minimumFractionDigits: 2,
// 	}).format(amount);

// 	return formattedXAF;
// }

export function formatCurrency(amount: number, currency = 'XAF') {
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    style: 'decimal',
    currency,
  }).format(amount)

  return `${formatted} ${currency}`
}

export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric characters except spaces and hyphens
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with a single hyphen
    .trim() // Trim leading/trailing whitespace and hyphens
}

// lib/utils.ts

// Helper for Duffel's conditions object
export function formatCondition(obj: any, label: string) {
  if (!obj) return 'N/A'
  if (typeof obj === 'string') return obj
  if (typeof obj === 'object') {
    if ('allowed' in obj) {
      if (obj.allowed === true) {
        if (obj.penalty_amount && obj.penalty_currency) {
          return `${label} allowed with a penalty of ${obj.penalty_amount} ${obj.penalty_currency}`
        }
        return `${label} allowed`
      } else {
        return `${label} not allowed`
      }
    }
    return JSON.stringify(obj)
  }
  return String(obj)
}

// Defensive date formatting (support multiple field names)
export function safeFormatDate(dateString: any, fallback?: any) {
  const val = dateString || fallback
  if (!val) return 'N/A'
  const date = new Date(val)
  return isNaN(date.getTime())
    ? 'N/A'
    : date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
}
export function safeFormatTime(dateString: any, fallback?: any) {
  const val = dateString || fallback
  if (!val) return 'N/A'
  const date = new Date(val)
  return isNaN(date.getTime())
    ? 'N/A'
    : date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
}

// Helper to format ISO 8601 durations (e.g., PT7H43M)
export function formatISODuration(duration: string) {
  if (!duration) return 'N/A'
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?/)
  if (!match) return duration
  const [, hours, minutes] = match
  return `${hours ? hours + 'h ' : ''}${minutes ? minutes + 'm' : ''}`.trim()
}

export const cabinClassMap = (cabinClass: string) => {
	const classMap: Record<string, string> = {
		F: "First Class",
		C: "Business Class",
		W: "Premium Economy",
		Y: "Economy Class",
	};

	return classMap[cabinClass] || cabinClass || "Economy Class";
};
