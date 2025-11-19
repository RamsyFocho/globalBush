import { TriangleAlert } from 'lucide-react'

interface ErrorDisplayProps {
  message?: string
  onRetry?: () => void
}

export function ErrorDisplay({
  message = 'An unexpected error occurred.',
  onRetry,
}: ErrorDisplayProps) {
  return (
    <div className="h-[100vh] flex flex-col items-center justify-center bg-red-50 border border-red-200 rounded-lg shadow-sm text-red-700">
      <TriangleAlert className="h-12 w-12 mb-4 text-red-500" />
      <h3 className="text-xl font-semibold mb-2">Error</h3>
      <p className="text-center mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  )
}
