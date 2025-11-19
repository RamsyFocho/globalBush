import {
  Mail,
  Calendar,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  Globe,
  User,
  AlertCircle,
  Star,
  Shield,
  ArrowRight,
  Download,
  Info,
  Building,
  CreditCard,
  FileText,
} from 'lucide-react'

export default function ActivityBookingConfirmationEmail(bookingData) {
  // Ensure bookingData exists and has required properties
  const data = bookingData || {}
  const activities = data.activities || []
  const customerName = data.customerName || 'Guest'
  const confirmationNumber = data.confirmationNumber || 'N/A'
  const status = data.status || 'CONFIRMED'
  const totalAmount = data.totalAmount || '0.00'
  const currency = data.currency || 'USD'
  const bookingDate = data.bookingDate || new Date().toISOString()

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || ''
  const cancellationUrl = `${baseUrl}/packages/activity/cancel/?confirmation_id=${confirmationNumber}`

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not specified'

    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    } catch (error) {
      return 'Invalid date'
    }
  }

  const formatDateTime = (dateString) => {
    if (!dateString) return 'Date not specified'

    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch (error) {
      return 'Invalid date'
    }
  }

  const formatCurrency = (amount, curr) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: curr || 'USD',
      minimumFractionDigits: 2,
    }).format(parseFloat(amount || 0))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Email Container */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Header Section */}
          <div className="bg-white border-b border-gray-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <img
                    src={`${process.env.NEXT_PUBLIC_BASE_URL}/globalbushLogo.ico`}
                    alt="Global Bush logo"
                    width={32}
                    height={32}
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Global Bush Travel
                  </h1>
                  <p className="text-gray-600 text-sm">
                    Worldwide Travel Experiences
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                  Confirmation #
                </p>
                <p className="text-gray-900 font-mono font-semibold text-lg">
                  {confirmationNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Status Banner */}
          <div className="bg-green-50 border-b border-green-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Booking Confirmed
                  </h2>
                  <p className="text-gray-600">
                    Your reservation has been successfully processed
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600 uppercase tracking-wider">
                  Status
                </p>
                <p className="text-gray-900 font-medium capitalize">
                  {status.toLowerCase()}
                </p>
              </div>
            </div>
          </div>

          {/* Customer Greeting */}
          <div className="px-8 py-8 border-b border-gray-200">
            <div className="max-w-3xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Dear {customerName},
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Thank you for booking with Global Bush Travel. Your adventure
                has been confirmed and we're excited to help you create
                unforgettable memories. Below you'll find all the details of
                your reservation.
              </p>
              <div className="mt-4 flex items-center gap-2 text-gray-500 text-sm">
                <Calendar className="w-4 h-4" />
                <span>Booked on {formatDateTime(bookingDate)}</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="px-8 py-8">
            {/* Activity Details */}
            {activities.map((activity, index) => {
              const activityData = activity || {}
              const cancellationPolicies =
                activityData.cancellationPolicies || []

              return (
                <div key={index} className="mb-12 last:mb-0">
                  {/* Activity Header */}
                  <div className="mb-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {activityData.activityName || 'Activity Name'}
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          <span className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-md text-sm text-gray-700">
                            <FileText className="w-4 h-4" />
                            Ref: {activityData.activityReference || 'N/A'}
                          </span>
                          <span className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-md text-sm text-gray-700">
                            <Building className="w-4 h-4" />
                            {activityData.providerName ||
                              'Provider not specified'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Activity Details Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Activity Information */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-blue-600" />
                          Activity Schedule
                        </h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center py-3 border-b border-gray-200">
                            <span className="text-gray-600">Activity Date</span>
                            <span className="font-semibold text-gray-900">
                              {formatDate(activityData.dateFrom)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-200">
                            <span className="text-gray-600">Duration</span>
                            <span className="font-semibold text-gray-900">
                              {activityData.duration || 'Not specified'}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-3">
                            <span className="text-gray-600">Activity Code</span>
                            <span className="font-semibold text-gray-900">
                              {activityData.activityCode || 'N/A'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Provider Information */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                          <Building className="w-5 h-5 text-blue-600" />
                          Service Provider
                        </h4>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="font-semibold text-gray-900 mb-2">
                            {activityData.providerName ||
                              'Provider not specified'}
                          </p>
                          <p className="text-gray-600 text-sm">
                            Meeting point details will be provided by the
                            operator
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cancellation Policy */}
                  <div className="border border-orange-200 rounded-lg bg-orange-50 p-6 mb-8">
                    <div className="flex items-start gap-4 mb-4">
                      <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          Cancellation Policy
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Please review the cancellation terms for your booking
                        </p>
                      </div>
                    </div>

                    {cancellationPolicies.length > 0 ? (
                      <div className="space-y-3">
                        {cancellationPolicies.map((policy, pIndex) => (
                          <div
                            key={pIndex}
                            className="bg-white rounded-lg p-4 border border-orange-100"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">
                                  Free cancellation until:
                                </span>
                                <p className="font-semibold text-gray-900">
                                  {formatDateTime(policy.dateFrom)}
                                </p>
                              </div>
                              <div>
                                <span className="text-gray-600">
                                  Cancellation fee after:
                                </span>
                                <p className="font-semibold text-gray-900">
                                  {formatCurrency(
                                    policy.amount,
                                    policy.currency
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600 bg-white p-3 rounded border border-orange-100">
                        Standard cancellation policy applies. Please contact us
                        for details.
                      </p>
                    )}
                  </div>
                </div>
              )
            })}

            {/* Important Information */}
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6 mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                Important Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Arrive 15 minutes before scheduled time',
                  'Bring printed or digital confirmation',
                  'Valid photo ID required for all participants',
                  'Check weather conditions and dress appropriately',
                  'Contact provider 24 hours in advance for changes',
                  'Travel insurance is recommended',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Support Contact */}
              <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-blue-600" />
                  Customer Support
                </h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Email: info@globalbush.com</p>
                  <p>Phone: (+237) 233 47 70 00</p>
                  <p>Emergency: (+237) 677 24 66 24</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Available 24/7 for urgent matters
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-4">
                <a
                  href={cancellationUrl}
                  className="w-full flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:border-red-300 hover:bg-red-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-gray-600 group-hover:text-red-600" />
                    <span className="font-medium text-gray-900 group-hover:text-red-700">
                      Cancel Booking
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                </a>

                <button className="w-full flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                    <span className="font-medium text-gray-900 group-hover:text-blue-700">
                      Download Itinerary
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-900 text-white px-8 py-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  Global Bush Travel
                </h3>
                <p className="text-gray-400 text-sm">
                  Your trusted partner for unforgettable experiences
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-400 mb-6">
                <div className="text-center">
                  <Mail className="w-4 h-4 inline-block mr-2" />
                  info@globalbush.com
                </div>
                <div className="text-center">
                  <Phone className="w-4 h-4 inline-block mr-2" />
                  (+237) 233 47 70 00
                </div>
                <div className="text-center">
                  <Globe className="w-4 h-4 inline-block mr-2" />
                  www.globalbush.com
                </div>
              </div>

              <div className="border-t border-gray-800 pt-6 text-center">
                <p className="text-gray-500 text-xs mb-2">
                  This is an automated confirmation email. Please do not reply
                  to this message.
                </p>
                <p className="text-gray-500 text-xs">
                  © 2025 Global Bush Travel Services. All rights reserved. |
                  <a href="#" className="hover:text-white ml-2">
                    Privacy Policy
                  </a>{' '}
                  |
                  <a href="#" className="hover:text-white ml-2">
                    Terms of Service
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
