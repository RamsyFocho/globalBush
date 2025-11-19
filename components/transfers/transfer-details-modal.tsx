'use client'
import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Clock,
  Users,
  Luggage,
  Shield,
  CreditCard,
  Star,
  MapPin,
  Info,
  Calendar,
  DollarSign,
  Route,
  AlertCircle,
  CheckCircle,
  Loader2,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useRouter } from 'next/navigation'

interface TransferDetailsModalProps {
  product: any
  formatCurrency: (amount: number, currency: string) => string
  formatTime: (minutes: number) => string
  globalSessionId: string
  children: React.ReactNode
}

export function TransferDetailsModal({
  product,
  formatCurrency,
  formatTime,
  globalSessionId,
  children,
}: TransferDetailsModalProps) {
  const router = useRouter()
  const [isLoading, setLoading] = useState(false)
  const hasTransactionFees =
    product.pricing?.transactionFees &&
    Object.values(product.pricing.transactionFees).some(
      (fee: any) => parseFloat(fee) > 0
    )
  const handleRedirectBooking = (product) => {
    console.log('----activated----')
    console.log('Booking Parameters:', globalSessionId)
    setLoading(true)

    if (!globalSessionId) {
      alert('Missing booking information. Please try again.')
      setLoading(false)
      return
    }
    localStorage.setItem('transfersProduct', JSON.stringify(product))
    console.log('product chosen', product)
    const params = new URLSearchParams({
      session_id: globalSessionId,
    })
    router.push(`/transfers/booking?${params.toString()}`)
    setLoading(false)
  }
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {product.general?.productType || 'Transfer Details'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section with Image and Basic Info */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/2">
              <div className="relative rounded-lg overflow-hidden bg-gray-200 aspect-video mb-4">
                <img
                  src={
                    product.general?.vehicleImage ||
                    'https://via.placeholder.com/400x300?text=Vehicle+Image'
                  }
                  alt={product.general?.productType || 'Vehicle'}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src =
                      'https://via.placeholder.com/400x300?text=Vehicle+Image'
                  }}
                />
                {product.general?.rating && (
                  <div className="absolute top-3 left-3 bg-white px-3 py-2 rounded-full flex items-center gap-2 text-sm font-semibold shadow-lg">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    {product.general.rating}
                    <span className="text-gray-600">
                      ({product.general?.numberOfReviews || 0} reviews)
                    </span>
                  </div>
                )}
              </div>

              {/* Company Logo and Info */}
              {product.general?.companyLogo && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <img
                    src={product.general.companyLogo}
                    alt={product.general?.transferCompany || 'Company'}
                    className="w-12 h-12 object-contain rounded"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {product.general?.transferCompany || 'Transfer Company'}
                    </p>
                    <p className="text-sm text-gray-600">Licensed operator</p>
                  </div>
                </div>
              )}
            </div>

            <div className="md:w-1/2 space-y-4">
              {/* Pricing */}
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Pricing
                </h3>
                {product.pricing?.oldPrice &&
                  parseFloat(product.pricing.oldPrice) >
                    parseFloat(product.pricing.price || 0) && (
                    <p className="text-gray-500 line-through text-lg">
                      {formatCurrency(
                        parseFloat(product.pricing.oldPrice),
                        product.pricing.currency
                      )}
                    </p>
                  )}
                <p className="text-3xl font-bold text-gray-900">
                  {formatCurrency(
                    parseFloat(product.pricing?.price || 0),
                    product.pricing?.currency
                  )}
                </p>
                {product.pricing?.oldPrice &&
                  parseFloat(product.pricing.oldPrice) >
                    parseFloat(product.pricing.price || 0) && (
                    <p className="text-green-600 font-medium">
                      Save{' '}
                      {Math.round(
                        (1 -
                          parseFloat(product.pricing.price || 0) /
                            parseFloat(product.pricing.oldPrice)) *
                          100
                      )}
                      %
                    </p>
                  )}
                {product.general?.priceExpires && (
                  <div className="flex items-center gap-1 mt-2 text-orange-600 text-sm">
                    <AlertCircle className="h-4 w-4" />
                    Price expires in {product.general.priceExpires} minutes
                  </div>
                )}
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">
                    {formatTime(parseInt(product.general?.transferTime || 0))}
                  </span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Users className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">
                    Up to {product.general?.maxPax || 4} pax
                  </span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Luggage className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">
                    {product.general?.luggage || 2} bags
                  </span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Route className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">
                    {product.general?.maxStops || 0} stops
                  </span>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Detailed Information */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Vehicle Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-500" />
                Vehicle Details
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Vehicle Type:</span>
                  <span className="font-medium">
                    {product.general?.productType || 'N/A'}
                  </span>
                </div>

                {product.general?.vehicleClass && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vehicle Class:</span>
                    <span className="font-medium">
                      {product.general.vehicleClass}
                    </span>
                  </div>
                )}

                {product.general?.vehicleMake && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Make:</span>
                    <span className="font-medium">
                      {product.general.vehicleMake}
                    </span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-600">Capacity:</span>
                  <span className="font-medium">
                    {product.general?.minPax} - {product.general?.maxPax}{' '}
                    passengers
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Luggage:</span>
                  <span className="font-medium">
                    {product.general?.luggage} large +{' '}
                    {product.general?.smallBagAllowance} small bags
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Transfer Time:</span>
                  <span className="font-medium">
                    {formatTime(parseInt(product.general?.transferTime || 0))}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Stops:</span>
                  <span className="font-medium">
                    {product.general?.minStops === product.general?.maxStops
                      ? `${product.general?.maxStops || 0} stops`
                      : `${product.general?.minStops || 0} - ${product.general?.maxStops || 0} stops`}
                  </span>
                </div>
              </div>
            </div>

            {/* Booking & Payment */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                Booking & Payment
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cancellation:</span>
                  <span className="font-medium flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    {product.general?.canxHours}h free cancellation
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Refund:</span>
                  <span className="font-medium">
                    {product.general?.canxPerc}% refund
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Card Payment:</span>
                  <span className="font-medium flex items-center gap-1">
                    {product.general?.isCardPaymentAvailable ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Available
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                        Not available
                      </>
                    )}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Deposit Required:</span>
                  <span className="font-medium">
                    {product.general?.isDeposit === '1' ? 'Yes' : 'No'}
                  </span>
                </div>

                {product.pricing?.carbonOffset &&
                  parseFloat(product.pricing.carbonOffset) > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Carbon Offset:</span>
                      <span className="font-medium text-green-600">
                        {formatCurrency(
                          parseFloat(product.pricing.carbonOffset),
                          product.pricing?.currency
                        )}
                      </span>
                    </div>
                  )}
              </div>
            </div>
          </div>

          {/* Transaction Fees */}
          {hasTransactionFees && (
            <>
              <Separator />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                  <CreditCard className="h-5 w-5 text-purple-500" />
                  Transaction Fees
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(product.pricing.transactionFees).map(
                    ([method, fee]) => {
                      const feeAmount = parseFloat(fee as string)
                      if (feeAmount <= 0) return null

                      return (
                        <div
                          key={method}
                          className="flex justify-between p-2 bg-gray-50 rounded text-sm"
                        >
                          <span className="capitalize">
                            {method.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <span className="font-medium">
                            {formatCurrency(
                              feeAmount,
                              product.pricing?.currency
                            )}
                          </span>
                        </div>
                      )
                    }
                  )}
                </div>
              </div>
            </>
          )}

          {/* Action Button */}
          <div className="pt-4">
            <button
              onClick={() => handleRedirectBooking(product)}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all transform hover:scale-[1.02] shadow-lg"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <span>
                  Select Transfer -{' '}
                  {formatCurrency(
                    parseFloat(product.pricing?.price || 0),
                    product.pricing?.currency
                  )}
                </span>
              )}
            </button>
            <p className="text-center text-sm text-gray-500 mt-2">
              Free cancellation up to {product.general?.canxHours} hours before
              transfer
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
