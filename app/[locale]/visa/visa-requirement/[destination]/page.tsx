// app/[destination]/page.tsx
import VisaClientPage from '@/components/visa/visa-client-page'
import { Breadcrumb } from '@/components/breadcrumb'

interface PageProps {
  params: { destination: string }
}

export async function generateMetadata({ params }: PageProps) {
  const { destination } = params
  const decodedDestination = decodeURIComponent(destination)

  return {
    title: `Visa Requirements for ${decodedDestination} in GlobalBush Travel`,
    description: `Find all visa requirements, documents, and travel info for ${decodedDestination}.`,
    openGraph: {
      title: `Visa Requirements for ${decodedDestination}`,
      description: `Plan your trip to ${decodedDestination} with our visa guide.`,
    },
  }
}

export default function VisaRequirement({ params }: PageProps) {
  const { destination } = params
  const decodedDestination = decodeURIComponent(destination)

  return (
    <>
      <Breadcrumb className="mt-2 mb-4" />
      <VisaClientPage destination={decodedDestination} />
    </>
  )
}
