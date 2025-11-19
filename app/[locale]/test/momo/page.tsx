'use client'

import { useState } from 'react'
import MomoPaymentModal from '@/components/momo-payment-modal'

export default function MomoPaymentTestPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [price, setPrice] = useState<number>(1000)
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [referenceId, setReferenceId] = useState<string>('')
  const [status, setStatus] = useState<string>('')
  const [bookingReference, setBookingReference] =
    useState<string>('TEST-BOOK-REF')

  const handleSubmit = async (data: {
    paymentProvider: 'mtn' | 'orange'
    momoNumber: string
    customerName: string
    customerEmail: string
    amount: number
  }) => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      // Use TEST endpoints (initiate + callback-aware status)
      const res = await fetch('/api/test/mtn/initiate-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: data.amount,
          momoNumber: data.momoNumber,
        }),
      })
      const json = await res.json()
      if (!res.ok) {
        throw new Error(json?.error || 'Payment request failed')
      }
      setResult(json)
      if (json?.referenceId) {
        setReferenceId(json.referenceId)
        setStatus('PENDING')
      }
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
      setIsOpen(false)
    }
  }

  const verifyNow = async () => {
    if (!referenceId) return
    setLoading(true)
    try {
      const r = await fetch(`/api/test/mtn/status/${referenceId}`)
      const j = await r.json()

      console.log('RESPONSE: ', j)

      if (j?.status) {
        setStatus(j.status)
        if (
          j.status === 'SUCCESSFUL' ||
          j.status === 'SUCCESS' ||
          j.status === 'FAILED' ||
          j.status === 'REJECTED'
        ) {
          const finalStatus =
            j.status === 'SUCCESSFUL' || j.status === 'SUCCESS'
              ? 'PAID'
              : 'FAILED'
          await fetch('/api/test/booking/update-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              bookingReference,
              paymentStatus: finalStatus,
              referenceId,
              description: 'Updated from MoMo test manual verify',
              paymentMethod: 'MOBILE_MONEY',
              paymentProvider: 'MTN',
            }),
          })
        }
      }
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">MTN MoMo Test</h1>
      <div className="space-y-4">
        <label className="block">
          <span className="block text-sm text-gray-700 mb-2">
            Booking Reference
          </span>
          <input
            type="text"
            value={bookingReference}
            onChange={(e) => setBookingReference(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mb-4"
            placeholder="e.g. FL-ABC123"
          />
          <span className="block text-sm text-gray-700 mb-2">Amount (XAF)</span>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value || 0))}
            className="w-full border rounded-lg px-3 py-2"
            min={1}
          />
        </label>
        <button
          className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600"
          onClick={() => setIsOpen(true)}
          disabled={loading}
        >
          Open MoMo Payment Modal
        </button>

        {referenceId && (
          <button
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            onClick={verifyNow}
            disabled={loading}
          >
            Verify payment now
          </button>
        )}

        {loading && (
          <p className="text-sm text-gray-600">Submitting payment request...</p>
        )}
        {error && (
          <div className="p-3 rounded border border-red-200 bg-red-50 text-red-700">
            {error}
          </div>
        )}
        {referenceId && (
          <div className="p-3 rounded border border-blue-200 bg-blue-50 text-blue-700">
            <p className="font-medium">Reference ID</p>
            <p className="text-xs break-all">{referenceId}</p>
          </div>
        )}
        {status && (
          <div className="p-3 rounded border border-gray-200 bg-gray-50 text-gray-700">
            <p className="font-medium">Current Status: {status}</p>
          </div>
        )}
        {result && (
          <div className="p-3 rounded border border-green-200 bg-green-50 text-green-700">
            <p className="font-medium">Payment Initiated</p>
            <pre className="text-xs mt-2 whitespace-pre-wrap break-all">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>

      <MomoPaymentModal
        price={price}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
        customerName="Test User"
        customerEmail="test.user@example.com"
      />
    </div>
  )
}
