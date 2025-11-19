'use client'
import React, { useEffect, useMemo, useState } from 'react'
import {
  User,
  Users,
  Calendar,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import { useSightseeingStore } from '@/stores/sightseeingStore'
import { useMutation } from '@tanstack/react-query'
import { clientApi } from '@/lib/api/activity/clientApi'
import { toast } from 'react-toastify'
import { transformPackageBooking } from '@/lib/transformers/package'
import { submitPackageBooking } from '@/app/actions/admin-booking-actions'

// Shared types (module scope)
type PaxArray = {
  first_name: string[]
  last_name: string[]
  dob: string[]
}

export type FormData = {
  session_id: string
  client_reference: string
  lead_passanger: {
    title: string
    first_name: string
    last_name: string
    email_id: string
    phone: string
    address: string
    zip_code: string
    country_code: string
  }
  activities: Array<{
    option_code: string
    rate_key: string
    from: string
    to: string
    paxes: {
      adult: PaxArray
      child: PaxArray
    }
    answers: Array<{ question_code: string; answer: string }>
  }>
}

type ErrorsMap = Record<string, string | undefined>
type UpdateLeadPassenger = (field: string, value: string) => void
type UpdatePax = (
  type: 'adult' | 'child',
  index: number,
  field: 'first_name' | 'last_name' | 'dob',
  value: string
) => void

export default function BookingForm() {
  const { bookingReq } = useSightseeingStore()
  // console.log("bookingReq in booking ===>>",bookingReq);
  // Safely extract answers & questions
  const compiledAnswers = useMemo(() => {
    if (!bookingReq?.questions || !Array.isArray(bookingReq.questions))
      return []
    if (!Array.isArray(bookingReq.answers)) return []

    return bookingReq.questions.map((q, i) => ({
      question_code: q.code,
      answer: bookingReq.answers[i] ?? null,
    }))
  }, [bookingReq])
  // console.log("Compiling questions",compiledAnswers)
  const requiredAdults = useMemo<number>(
    () => bookingReq?.paxes?.adults ?? 1,
    [bookingReq]
  )
  const requiredChildren = useMemo<number>(
    () => bookingReq?.paxes?.children ?? 0,
    [bookingReq]
  )

  const [currentStep, setCurrentStep] = useState<number>(1)
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})
  const [adultCount, setAdultCount] = useState<number>(requiredAdults)
  const [childCount, setChildCount] = useState<number>(requiredChildren)

  const generateClientRef = (): string =>
    `ATB${Math.floor(10000000 + Math.random() * 90000000)}`

  const [formData, setFormData] = useState<FormData>({
    session_id: '',
    client_reference: '',
    lead_passanger: {
      title: 'Mr',
      first_name: '',
      last_name: '',
      email_id: '',
      phone: '',
      address: '',
      zip_code: '',
      country_code: 'IN',
    },
    activities: [
      {
        option_code: '',
        rate_key: '',
        from: '',
        to: '',
        paxes: {
          adult: { first_name: [], last_name: [], dob: [] },
          child: { first_name: [], last_name: [], dob: [] },
        },
        answers: [],
      },
    ],
  })

  useEffect(() => {
    if (!bookingReq) return
    const sessionId = bookingReq.sessionId || ''
    const optionCode = bookingReq.optionCode || ''
    const rateKey = bookingReq.rateKey || ''
    const from = bookingReq.from || ''
    const to = bookingReq.to || ''

    setFormData((prev) => ({
      ...prev,
      session_id: sessionId,
      client_reference: generateClientRef(),
      activities: [
        {
          ...prev.activities[0],
          option_code: optionCode,
          rate_key: rateKey,
          from,
          to,
          paxes: {
            adult: {
              first_name: Array(requiredAdults).fill(''),
              last_name: Array(requiredAdults).fill(''),
              dob: Array(requiredAdults).fill(''),
            },
            child: {
              first_name: Array(requiredChildren).fill(''),
              last_name: Array(requiredChildren).fill(''),
              dob: Array(requiredChildren).fill(''),
            },
          },
          answers: [],
        },
      ],
    }))
  }, [bookingReq, requiredAdults, requiredChildren])

  const steps = [
    { id: 1, name: 'Personal', icon: User },
    { id: 2, name: 'Activity', icon: Calendar },
    { id: 3, name: 'Guests', icon: Users },
    { id: 4, name: 'Review', icon: CheckCircle },
  ]

  // Submit booking mutation
  const {
    mutateAsync: submitBooking,
    isPending: isSubmitting,
    isSuccess: isSubmitSuccess,
    isError: isSubmitError,
    data: submitData,
    error: submitError,
    reset: resetSubmit,
  } = useMutation({
    mutationKey: ['activityBooking'],
    mutationFn: (payload: any) => clientApi.booking(payload),
  })

  const validateEmail = (email: string): boolean =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const validatePhone = (phone: string): boolean =>
    /^\+\d{1,3}\s?\d{10}$/.test(phone)
  const getAge = (dobStr: string): number => {
    const dob = new Date(dobStr)
    if (isNaN(dob.getTime())) return 0
    const today = new Date()
    let age = today.getFullYear() - dob.getFullYear()
    const m = today.getMonth() - dob.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
    return age
  }

  const validateStep = (step: number) => {
    const newErrors: Record<string, string | undefined> = {}

    if (step === 1) {
      if (!formData.lead_passanger.first_name)
        newErrors.lead_first_name = 'First name is required'
      if (!formData.lead_passanger.last_name)
        newErrors.lead_last_name = 'Last name is required'
      if (!formData.lead_passanger.email_id) {
        newErrors.lead_email = 'Email is required'
      } else if (!validateEmail(formData.lead_passanger.email_id)) {
        newErrors.lead_email = 'Invalid email format'
      }
      if (!formData.lead_passanger.phone) {
        newErrors.lead_phone = 'Phone is required'
      } else if (!validatePhone(formData.lead_passanger.phone)) {
        newErrors.lead_phone = 'Invalid phone format (e.g., +91 9847012345)'
      }
      if (!formData.lead_passanger.address)
        newErrors.lead_address = 'Address is required'
      if (!formData.lead_passanger.zip_code)
        newErrors.lead_zip = 'Zip code is required'
    }

    if (step === 3) {
      // Enforce counts to match required limits
      if (adultCount !== requiredAdults)
        newErrors.adult_count = `You must add ${requiredAdults} adult(s)`
      if (requiredChildren !== 0 && childCount !== requiredChildren)
        newErrors.child_count = `You must add ${requiredChildren} child(ren)`

      const filledAdults = formData.activities[0].paxes.adult.first_name.filter(
        (name) => name.trim()
      ).length
      const filledChildren =
        formData.activities[0].paxes.child.first_name.filter((name) =>
          name.trim()
        ).length

      if (filledAdults !== adultCount)
        newErrors.adult_required = `Please fill information for all ${adultCount} adult(s)`
      if (filledChildren !== childCount)
        newErrors.child_required = `Please fill information for all ${childCount} child(ren)`

      for (let i = 0; i < adultCount; i++) {
        if (!formData.activities[0].paxes.adult.first_name[i]?.trim())
          newErrors[`adult_first_${i}`] = 'First name is required'
        if (!formData.activities[0].paxes.adult.last_name[i]?.trim())
          newErrors[`adult_last_${i}`] = 'Last name is required'
        const dob = formData.activities[0].paxes.adult.dob[i]
        if (!dob) newErrors[`adult_dob_${i}`] = 'Date of birth is required'
        else if (getAge(dob) < 18)
          newErrors[`adult_dob_${i}`] = 'Adult must be at least 18 years old'
      }
      for (let i = 0; i < childCount; i++) {
        if (!formData.activities[0].paxes.child.first_name[i]?.trim())
          newErrors[`child_first_${i}`] = 'First name is required'
        if (!formData.activities[0].paxes.child.last_name[i]?.trim())
          newErrors[`child_last_${i}`] = 'Last name is required'
        const dob = formData.activities[0].paxes.child.dob[i]
        if (!dob) newErrors[`child_dob_${i}`] = 'Date of birth is required'
        else if (getAge(dob) < 1)
          newErrors[`child_dob_${i}`] = 'Child must be at least 1 year old'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep))
      setCurrentStep((prev) => Math.min(prev + 1, 4))
  }
  const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

  const updateLeadPassenger = React.useCallback(
    (field: string, value: string) => {
      setFormData((prev) => ({
        ...prev,
        lead_passanger: { ...prev.lead_passanger, [field]: value },
      }))
      if (errors[`lead_${field}`])
        setErrors((prev) => ({ ...prev, [`lead_${field}`]: undefined }))
    },
    [errors]
  )

  // Helpers to grow/shrink pax arrays with count changes
  const adjustArrayLength = (arr: string[], newLen: number): string[] => {
    const copy = [...arr]
    if (copy.length < newLen)
      return copy.concat(Array(newLen - copy.length).fill(''))
    return copy.slice(0, newLen)
  }

  const setAdultCountClamped = (next: number) => {
    const clamped = Math.max(0, Math.min(requiredAdults, next))
    setAdultCount(clamped)
    setFormData((prev) => {
      const act = prev.activities[0]
      const a = act.paxes.adult
      const updated = {
        first_name: adjustArrayLength(a.first_name, clamped),
        last_name: adjustArrayLength(a.last_name, clamped),
        dob: adjustArrayLength(a.dob, clamped),
      }
      return {
        ...prev,
        activities: [{ ...act, paxes: { ...act.paxes, adult: updated } }],
      }
    })
  }

  const setChildCountClamped = (next: number) => {
    const clamped = Math.max(0, Math.min(requiredChildren, next))
    setChildCount(clamped)
    setFormData((prev) => {
      const act = prev.activities[0]
      const c = act.paxes.child
      const updated = {
        first_name: adjustArrayLength(c.first_name, clamped),
        last_name: adjustArrayLength(c.last_name, clamped),
        dob: adjustArrayLength(c.dob, clamped),
      }
      return {
        ...prev,
        activities: [{ ...act, paxes: { ...act.paxes, child: updated } }],
      }
    })
  }

  const updatePax = React.useCallback(
    (
      type: 'adult' | 'child',
      index: number,
      field: 'first_name' | 'last_name' | 'dob',
      value: string
    ) => {
      setFormData((prev) => {
        const newActivities = [...prev.activities]
        const newPaxes = { ...newActivities[0].paxes }
        const newTypePaxes = { ...newPaxes[type] }
        const newFieldArray = [...newTypePaxes[field]]
        newFieldArray[index] = value
        return {
          ...prev,
          activities: [
            {
              ...newActivities[0],
              paxes: {
                ...newPaxes,
                [type]: { ...newTypePaxes, [field]: newFieldArray },
              },
            },
          ],
        }
      })
      if (errors[`${type}_${field}_${index}`])
        setErrors((prev) => ({
          ...prev,
          [`${type}_${field}_${index}`]: undefined,
        }))
    },
    [errors]
  )

  const compileFinalPayload = () => ({
    session_id: formData.session_id,
    client_reference: formData.client_reference,
    lead_passanger: formData.lead_passanger,
    activities: [
      {
        option_code: formData.activities[0].option_code,
        rate_key: formData.activities[0].rate_key,
        from: formData.activities[0].from,
        to: formData.activities[0].to,
        paxes: {
          adult: { ...formData.activities[0].paxes.adult },
          ...(requiredChildren > 0
            ? { child: { ...formData.activities[0].paxes.child } }
            : {}),
        },
        answers: compiledAnswers,
      },
    ],
  })

  const handleSubmit = async () => {
    if (!validateStep(4)) return
    const finalData = compileFinalPayload()
    console.log(
      '=== FINAL BOOKING PAYLOAD ===',
      JSON.stringify(finalData, null, 2)
    )

    console.log('finalData ===>>', finalData)

    try {
      const resp = await submitBooking(finalData)
      console.log(
        '=== ACTIVITY BOOKING RESPONSE ===',
        JSON.stringify(resp, null, 2)
      )

      // ===================
      // SUBMIT TO ADMIN
      // ===================
      const data = transformPackageBooking(finalData, resp, bookingReq)
      // console.log('data ===>>', data)
      const adminResp = await submitPackageBooking(data)
      // console.log('adminResp ===>>', adminResp)

      toast.success('Booking submitted successfully!')
      // router.push('/packages/activity')
    } catch (err) {
      console.error('Booking submission failed:', err)
      toast.error('Booking failed. Please try again.')
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      {/* Submitting overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-lg flex items-center gap-3">
            <svg
              className="animate-spin h-5 w-5 text-purple-600"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
            <span className="text-sm text-gray-700">Submitting booking...</span>
          </div>
        </div>
      )}
      <ol className="flex items-center w-full mb-6">
        {steps.map((s) => {
          const Icon = s.icon
          const active = currentStep === s.id
          const done = currentStep > s.id
          return (
            <li key={s.id} className="flex-1 flex items-center">
              <div
                className={`flex items-center gap-2 ${active ? 'text-purple-600' : done ? 'text-green-600' : 'text-gray-500'}`}
              >
                <span
                  className={`w-8 h-8 flex items-center justify-center rounded-full border ${done ? 'bg-green-100 border-green-300' : active ? 'bg-purple-100 border-purple-300' : 'bg-gray-100 border-gray-300'}`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium">{s.name}</span>
              </div>
              {s.id < steps.length && (
                <div className="flex-1 h-px bg-gray-200 mx-2" />
              )}
            </li>
          )
        })}
      </ol>

      <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6">
        {currentStep === 1 && (
          <Step1PersonalInfo
            formData={formData}
            updateLeadPassenger={updateLeadPassenger}
            errors={errors}
          />
        )}
        {currentStep === 2 && (
          <Step2ActivityDetails
            formData={formData}
            requiredAdults={requiredAdults}
            requiredChildren={requiredChildren}
          />
        )}
        {currentStep === 3 && (
          <Step3Passengers
            adultCount={adultCount}
            childCount={childCount}
            formData={formData}
            updatePax={updatePax}
            errors={errors}
            requiredAdults={requiredAdults}
            requiredChildren={requiredChildren}
            maxAdults={requiredAdults}
            maxChildren={requiredChildren}
            onAddAdult={() => setAdultCountClamped(adultCount + 1)}
            onRemoveAdult={() => setAdultCountClamped(adultCount - 1)}
            onAddChild={() => setChildCountClamped(childCount + 1)}
            onRemoveChild={() => setChildCountClamped(childCount - 1)}
          />
        )}
        {currentStep === 4 && (
          <>
            <Step4Confirmation
              compileFinalPayload={compileFinalPayload}
              formData={formData}
              requiredAdults={requiredAdults}
              requiredChildren={requiredChildren}
            />

            {/* Result sections */}
            {isSubmitSuccess && (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h3 className="text-green-800 font-semibold">
                    Booking Successful
                  </h3>
                </div>
                <pre className="mt-2 text-xs text-green-900 overflow-auto max-h-56 bg-white/70 p-3 rounded">
                  {JSON.stringify(submitData ?? {}, null, 2)}
                </pre>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="px-3 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 text-sm"
                  >
                    New Booking
                  </button>
                </div>
              </div>
            )}
            {isSubmitError && (
              <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <h3 className="text-red-800 font-semibold">Booking Failed</h3>
                </div>
                <p className="mt-2 text-xs text-red-800">
                  {(submitError as any)?.message ?? 'Unknown error'}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="px-3 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700 text-sm"
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    onClick={() => resetSubmit()}
                    className="px-3 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md border ${currentStep === 1 ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          {!isSubmitSuccess && currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
            >
              Submit Booking
              <CheckCircle className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
type Step1PersonalInfoProps = {
  formData: FormData
  updateLeadPassenger: UpdateLeadPassenger
  errors: ErrorsMap
}

const Step1PersonalInfo: React.NamedExoticComponent<Step1PersonalInfoProps> =
  React.memo(
    ({ formData, updateLeadPassenger, errors }: Step1PersonalInfoProps) => (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Personal Information
          </h2>
          <p className="text-gray-600 text-sm mt-1">Lead passenger details</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Title"
            type="select"
            value={formData.lead_passanger.title}
            onChange={(e) => updateLeadPassenger('title', e.target.value)}
            options={[
              { value: 'Mr', label: 'Mr' },
              { value: 'Mrs', label: 'Mrs' },
              { value: 'Ms', label: 'Ms' },
              { value: 'Dr', label: 'Dr' },
            ]}
          />

          <FormField
            label="First Name"
            type="text"
            value={formData.lead_passanger.first_name}
            onChange={(e) => updateLeadPassenger('first_name', e.target.value)}
            error={errors.lead_first_name}
            required
          />

          <FormField
            label="Last Name"
            type="text"
            value={formData.lead_passanger.last_name}
            onChange={(e) => updateLeadPassenger('last_name', e.target.value)}
            error={errors.lead_last_name}
            required
          />

          <FormField
            label="Email"
            type="email"
            value={formData.lead_passanger.email_id}
            onChange={(e) => updateLeadPassenger('email_id', e.target.value)}
            error={errors.lead_email}
            required
          />

          <FormField
            label="Phone"
            type="tel"
            value={formData.lead_passanger.phone}
            onChange={(e) => updateLeadPassenger('phone', e.target.value)}
            placeholder="+91 9847012345"
            error={errors.lead_phone}
            required
          />

          <div className="md:col-span-2">
            <FormField
              label="Address"
              type="text"
              value={formData.lead_passanger.address}
              onChange={(e) => updateLeadPassenger('address', e.target.value)}
              error={errors.lead_address}
              required
            />
          </div>

          <FormField
            label="Zip Code"
            type="text"
            value={formData.lead_passanger.zip_code}
            onChange={(e) => updateLeadPassenger('zip_code', e.target.value)}
            error={errors.lead_zip}
            required
          />

          <FormField
            label="Country Code"
            type="text"
            value={formData.lead_passanger.country_code}
            onChange={(e) =>
              updateLeadPassenger('country_code', e.target.value)
            }
            placeholder="IN"
            required
          />
        </div>
      </div>
    )
  )
Step1PersonalInfo.displayName = 'Step1PersonalInfo'

type Step2ActivityDetailsProps = {
  formData: FormData
  requiredAdults: number
  requiredChildren: number
}
const Step2ActivityDetails: React.NamedExoticComponent<Step2ActivityDetailsProps> =
  React.memo(
    ({
      formData,
      requiredAdults,
      requiredChildren,
    }: Step2ActivityDetailsProps) => (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Activity Details
          </h2>
          <p className="text-gray-600 text-sm mt-1">Your booking information</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* <FormField
          label="Option Code"
          type="text"
          value={formData.activities[0].option_code}
          disabled
        />

        <FormField
          label="Rate Key"
          type="text"
          value={formData.activities[0].rate_key}
          disabled
        /> */}

          <FormField
            label="Start Date"
            type="date"
            value={formData.activities[0].from}
            disabled
          />

          <FormField
            label="End Date"
            type="date"
            value={formData.activities[0].to}
            disabled
          />
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-gray-800 mb-2">
            Passenger Requirements
          </h3>
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">
                {requiredAdults}
              </div>
              <div className="text-sm text-gray-600">Adults</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-indigo-600">
                {requiredChildren}
              </div>
              <div className="text-sm text-gray-600">Children</div>
            </div>
          </div>
        </div>
      </div>
    )
  )
Step2ActivityDetails.displayName = 'Step2ActivityDetails'

type Step3PassengersProps = {
  adultCount: number
  childCount: number
  formData: FormData
  updatePax: UpdatePax
  errors: ErrorsMap
  requiredAdults: number
  requiredChildren: number
  maxAdults: number
  maxChildren: number
  onAddAdult: () => void
  onRemoveAdult: () => void
  onAddChild: () => void
  onRemoveChild: () => void
}
const Step3Passengers: React.NamedExoticComponent<Step3PassengersProps> =
  React.memo(
    ({
      adultCount,
      childCount,
      formData,
      updatePax,
      errors,
      requiredAdults,
      requiredChildren,
      maxAdults,
      maxChildren,
      onAddAdult,
      onRemoveAdult,
      onAddChild,
      onRemoveChild,
    }: Step3PassengersProps) => (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Passenger Details
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Information for all guests
          </p>
        </div>

        {(errors.adult_required ||
          errors.child_required ||
          errors.adult_count ||
          errors.child_count) && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center">
              <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
              <h3 className="text-red-800 font-semibold text-sm">
                Please complete all passenger details
              </h3>
            </div>
            {errors.adult_count && (
              <p className="text-red-700 text-xs mt-1">{errors.adult_count}</p>
            )}
            {errors.child_count && (
              <p className="text-red-700 text-xs mt-1">{errors.child_count}</p>
            )}
            {errors.adult_required && (
              <p className="text-red-700 text-xs mt-1">
                {errors.adult_required}
              </p>
            )}
            {errors.child_required && (
              <p className="text-red-700 text-xs mt-1">
                {errors.child_required}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm">
              Adults: {adultCount}/{maxAdults}
            </span>
            <button
              type="button"
              onClick={onRemoveAdult}
              disabled={adultCount <= 0}
              className={`px-2 py-1 text-sm rounded border ${adultCount <= 0 ? 'text-gray-400 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
            >
              -
            </button>
            <button
              type="button"
              onClick={onAddAdult}
              disabled={adultCount >= maxAdults}
              className={`px-2 py-1 text-sm rounded border ${adultCount >= maxAdults ? 'text-gray-400 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
            >
              +
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">
              Children: {childCount}/{maxChildren}
            </span>
            <button
              type="button"
              onClick={onRemoveChild}
              disabled={childCount <= 0}
              className={`px-2 py-1 text-sm rounded border ${childCount <= 0 ? 'text-gray-400 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
            >
              -
            </button>
            <button
              type="button"
              onClick={onAddChild}
              disabled={childCount >= maxChildren}
              className={`px-2 py-1 text-sm rounded border ${childCount >= maxChildren ? 'text-gray-400 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
            >
              +
            </button>
          </div>
        </div>

        {adultCount > 0 && (
          <PassengerSection
            title="Adult Passengers"
            count={adultCount}
            type="adult"
            formData={formData}
            updatePax={updatePax}
            errors={errors}
            requiredCount={requiredAdults}
          />
        )}

        {childCount > 0 && (
          <PassengerSection
            title="Child Passengers"
            count={childCount}
            type="child"
            formData={formData}
            updatePax={updatePax}
            errors={errors}
            requiredCount={requiredChildren}
          />
        )}
      </div>
    )
  )
Step3Passengers.displayName = 'Step3Passengers'

type Step4ConfirmationProps = {
  compileFinalPayload: () => any
  formData: FormData
  requiredAdults: number
  requiredChildren: number
}
const Step4Confirmation: React.NamedExoticComponent<Step4ConfirmationProps> =
  React.memo(
    ({
      compileFinalPayload,
      formData,
      requiredAdults,
      requiredChildren,
    }: Step4ConfirmationProps) => {
      const finalPayload = compileFinalPayload()

      return (
        <div className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Confirmation
            </h2>
            <p className="text-gray-600 text-sm mt-1">Review your booking</p>
          </div>

          <div className="space-y-4">
            <ReviewCard
              title="Personal Information"
              items={[
                {
                  label: 'Name',
                  value: `${formData.lead_passanger.title} ${formData.lead_passanger.first_name} ${formData.lead_passanger.last_name}`,
                },
                { label: 'Email', value: formData.lead_passanger.email_id },
                { label: 'Phone', value: formData.lead_passanger.phone },
                { label: 'Address', value: formData.lead_passanger.address },
              ]}
            />

            <ReviewCard
              title="Activity Details"
              items={[
                {
                  label: 'Option Code',
                  value: formData.activities[0].option_code,
                },
                { label: 'Rate Key', value: formData.activities[0].rate_key },
                {
                  label: 'Dates',
                  value: `${formData.activities[0].from} to ${formData.activities[0].to}`,
                },
              ]}
            />

            <ReviewCard
              title="Passengers"
              items={[
                {
                  label: `Adults (${requiredAdults})`,
                  value: formData.activities[0].paxes.adult.first_name.map(
                    (fname, idx) => (
                      <div key={`adult-${idx}`} className="text-xs ml-2">
                        • {fname}{' '}
                        {formData.activities[0].paxes.adult.last_name[idx]} -{' '}
                        {formData.activities[0].paxes.adult.dob[idx]}
                      </div>
                    )
                  ),
                },
                ...(requiredChildren > 0
                  ? [
                      {
                        label: `Children (${requiredChildren})`,
                        value:
                          formData.activities[0].paxes.child.first_name.map(
                            (fname, idx) => (
                              <div
                                key={`child-${idx}`}
                                className="text-xs ml-2"
                              >
                                • {fname}{' '}
                                {
                                  formData.activities[0].paxes.child.last_name[
                                    idx
                                  ]
                                }{' '}
                                - {formData.activities[0].paxes.child.dob[idx]}
                              </div>
                            )
                          ),
                      },
                    ]
                  : []),
              ]}
            />

            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                <span className="text-green-800 text-sm font-medium">
                  Ready to submit
                </span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  )
Step4Confirmation.displayName = 'Step4Confirmation'

// Memoized Form Field Component to prevent re-renders
type FormFieldOption = { value: string; label: string }
type FormFieldProps = {
  label: string
  type: 'text' | 'email' | 'tel' | 'date' | 'select'
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  error?: string
  required?: boolean
  placeholder?: string
  options?: FormFieldOption[]
  disabled?: boolean
  [x: string]: any
}
const FormField: React.NamedExoticComponent<FormFieldProps> = React.memo(
  ({
    label,
    type,
    value,
    onChange,
    error,
    required,
    placeholder,
    options,
    disabled = false,
    ...props
  }: FormFieldProps) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {type === 'select' ? (
        <select
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
            error ? 'border-red-500' : 'border-gray-300'
          } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
          {...props}
        >
          {options?.map((option: FormFieldOption) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${
            error ? 'border-red-500' : 'border-gray-300'
          } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
          {...props}
        />
      )}
      {error && (
        <p className="text-red-600 text-xs mt-1 flex items-center">
          <AlertCircle className="w-3 h-3 mr-1" />
          {error}
        </p>
      )}
    </div>
  )
)

FormField.displayName = 'FormField'

// Memoized Passenger Section
type PassengerSectionProps = {
  title: string
  count: number
  type: 'adult' | 'child'
  formData: FormData
  updatePax: UpdatePax
  errors: ErrorsMap
  requiredCount: number
}
const PassengerSection: React.NamedExoticComponent<PassengerSectionProps> =
  React.memo(
    ({
      title,
      count,
      type,
      formData,
      updatePax,
      errors,
      requiredCount,
    }: PassengerSectionProps) => (
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
          <span className="bg-white text-gray-700 px-2 py-1 rounded text-xs border">
            {requiredCount} required
          </span>
        </div>
        <div className="space-y-4">
          {Array.from({ length: count }).map((_, index) => (
            <div
              key={`${type}-${index}`}
              className="bg-white rounded border border-gray-200 p-3"
            >
              <h4 className="font-medium text-gray-800 text-sm mb-3">
                {title.replace('Passengers', 'Passenger')} {index + 1}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <FormField
                  label="First Name"
                  type="text"
                  value={
                    formData.activities[0].paxes[type].first_name[index] || ''
                  }
                  onChange={(e) =>
                    updatePax(type, index, 'first_name', e.target.value)
                  }
                  error={errors[`${type}_first_${index}`]}
                  required
                />
                <FormField
                  label="Last Name"
                  type="text"
                  value={
                    formData.activities[0].paxes[type].last_name[index] || ''
                  }
                  onChange={(e) =>
                    updatePax(type, index, 'last_name', e.target.value)
                  }
                  error={errors[`${type}_last_${index}`]}
                  required
                />
                <FormField
                  label="Date of Birth"
                  type="date"
                  value={formData.activities[0].paxes[type].dob[index] || ''}
                  onChange={(e) =>
                    updatePax(type, index, 'dob', e.target.value)
                  }
                  error={errors[`${type}_dob_${index}`]}
                  required
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  )

PassengerSection.displayName = 'PassengerSection'

// Memoized Review Card
type ReviewCardProps = {
  title: string
  items: Array<{ label: string; value: React.ReactNode }>
}
const ReviewCard: React.NamedExoticComponent<ReviewCardProps> = React.memo(
  ({ title, items }: ReviewCardProps) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h3 className="font-semibold text-gray-800 text-sm mb-3">{title}</h3>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col">
            <span className="text-xs font-medium text-gray-600">
              {item.label}
            </span>
            <span className="text-sm text-gray-800">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
)

ReviewCard.displayName = 'ReviewCard'
