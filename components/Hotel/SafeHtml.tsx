'use client'

import DOMPurify from 'dompurify'

interface SafeHtmlProps {
  html: string | undefined | null
  className?: string
  fallback?: string
}

export default function SafeHtml({
  html,
  className = '',
  fallback = 'No content available',
}: SafeHtmlProps) {
  const sanitizedHtml = DOMPurify.sanitize(html || fallback)

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  )
}
