'use client'

import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // don’t spam refetch
      retry: 1, // only retry once
      staleTime: 1000 * 60 * 5, // data considered fresh for 5 mins
    },
  },
})
