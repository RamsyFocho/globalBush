'use client'

import { useEffect } from 'react'
import { toast } from '@/components/ui/use-toast'
import { handleHotelApiError, ApiError } from '@/lib/utils/hotelErrorHandler'

import { useRouter } from 'next/navigation'

interface ErrorAlertProps {
  errorData: any // raw API response (error or success)
}

export default function ErrorAlert({ errorData }: ErrorAlertProps) {
  const router = useRouter()
  useEffect(() => {
    console.log('ErrorData ', errorData)
    const result: ApiError = handleHotelApiError(errorData)

    if (result.type !== 'no-error') {
      toast({
        title: '⚠️ Something went wrong',
        description: result.message,
        variant: 'destructive', // red error style
        duration: 5000,
      })
      router.push('/hotels')
    }
  }, [errorData])

  return null // This component only triggers the toast
}
