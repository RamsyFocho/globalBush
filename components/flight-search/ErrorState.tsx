import { motion } from 'framer-motion'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import { Button } from '../ui/button'

const ErrorState = ({
  error,
  onRetry,
  onGoBack,
}: {
  error: string
  onRetry: () => void
  onGoBack: () => void
}) => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center px-p-2.5 sm:px-6 py-12 max-w-xl mx-auto"
    >
      <div className="rounded-3xl shadow-2xl bg-white p-5 border border-red-100">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <RefreshCw className="w-8 h-8 text-red-600" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Something went wrong
        </h1>

        <p className="text-lg text-gray-600 mb-8">{error}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onRetry}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all font-semibold"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Try Again</span>
          </Button>

          <Button
            onClick={onGoBack}
            variant="outline"
            className="flex items-center justify-center space-x-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Go Back</span>
          </Button>
        </div>
      </div>
    </motion.div>
  </div>
)

export default ErrorState
