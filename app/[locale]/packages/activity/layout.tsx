import React from 'react'
import { generateMetadata, seoPages } from '@/lib/seo/metadata'

export const metadata = generateMetadata({
  title: seoPages.activities.title,
  description: seoPages.activities.description,
  keywords: Array.isArray(seoPages.activities.keywords)
    ? seoPages.activities.keywords.join(', ')
    : seoPages.activities.keywords,
  canonical: seoPages.activities.canonical,
  ogImage: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://globalbush.com'}/images/activities/og-image.jpg`,
})

export default function ActivityLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
