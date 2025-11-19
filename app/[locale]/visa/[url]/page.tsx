// Your existing VisaServicesComponent.tsx
'use client'
import React, { useState, useEffect } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  // Not used in this component, but keeping it as it was there
} from 'lucide-react'
// import Modal from "@/components/modal/page"; // We'll remove this import as the modal won't be used

const visaServices = [
  {
    slug: 'italy',
    image: [
      '/images/visa/italy/italy-1.jpg',
      '/images/visa/italy/italy-2.jpg',
      '/images/visa/italy/italy-3.jpg',
    ],
    title: 'Italy',
    description:
      "Experience the Renaissance beauty with our Italy visa services. From Rome's ancient wonders to Tuscany's rolling hills, we'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'dubai',
    image: [
      '/images/visa/dubai/dubai.jpg',
      '/images/visa/dubai/dubai-2.jpg',
      '/images/visa/dubai/dubai-3.jpg',
    ],
    title: 'Dubai',
    description:
      'Discover the city of gold and innovation. Our Dubai visa services cover tourist, business, and transit visas with fast processing and competitive rates.',
    processingTime: '2-5 working days',
    visaFee: 'QAR 280',
    category: 'UAE',
    requirements: [
      '       Valid Cameroonian passport (must be valid at least 6 months beyond your stay)',
      ' Proof of onward travel (departure from UAE)',
      ' Passport scan (clear)',
      ' White background passport photo',
      ' Copy of your National ID card',
    ],
    assistance: ['        Return flight ticket', '🏨 Hotel reservation'],
  },
  {
    slug: 'france',
    image: [
      '/images/visa/france/fr1.jpg',
      '/images/visa/france/fr2.jpg',
      '/images/visa/france/fr3.jpg',
    ],
    title: 'France',
    description:
      "Experience the Renaissance beauty with our France visa services. From Paris's ancient wonders , we'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'tanzania',
    image: [
      '/images/visa/tanzania/tan-1.jpg',
      '/images/visa/tanzania/tan-2.jpg',
      '/images/visa/tanzania/tan-3.jpg',
    ],
    title: 'Tanzania',
    description:
      'Explore the Serengeti and climb Kilimanjaro. Our Tanzania visa services include safari permits and comprehensive travel documentation support.',
    processingTime: '5-7 working days',
    visaFee: 'QAR 250',
    category: 'africa',
    requirements: [
      '       	Valid Cameroonian passport',
      'Must be valid for at least 6 months beyond your arrival date, with at least two blank pages.',
      '	Passport-size photo',
      'Recent color photo with a white background.',
      '	Copy of passport bio-data page',
      '	Proof of return or onward travel',
      'E.g., round-trip flight reservation or bus ticket out of Tanzania.',
      '	Yellow Fever Vaccination Certificate',
      'Required if you are arriving from or transiting through a high-risk country (including Cameroon).',
      '	Proof of accommodation (optional but recommended)',
      'Hotel reservation or letter of invitation.',
    ],
  },
  {
    slug: 'turkey',
    image: [
      '/images/visa/turkey/tur-1.jpg',
      '/images/visa/turkey/tur-2.jpg',
      '/images/visa/turkey/tur-3.jpg',
    ],
    title: 'Turkey',
    description:
      'Bridge between Europe and Asia awaits. Get your Turkey e-visa processed quickly with our expert guidance and document preparation services.',
    processingTime: '3-5 working days',
    visaFee: 'QAR 180',
    category: 'middle-east',
    requirements: [
      'Valid Passport: Must be valid for at least 6 months beyond the date of entry into Turkey.',
      '	Completed Visa Application Form: We will provide and assist you with this.',
      '	Recent Passport-Sized Photograph: Meeting Turkish visa photo specifications.',
      '	Proof of Travel Arrangements: Confirmed round-trip flight reservation. We can provide this.',
      '	Accommodation Details: Hotel reservation or invitation letter with host details. We can assist with bookings.',
      '	Proof of Financial Means: Bank statements, payslips, or other documents demonstrating sufficient funds for your stay.',
      '	Travel Itinerary: Outline of your planned activities and travel dates in Turkey.',
      '	Travel Insurance: Valid health insurance covering your period of stay. We can provide assistance.',
      '	Additional Documents: May include a letter of invitation if visiting family or friends, and any other documents requested by the Turkish consulate.',
    ],
    assistance: [
      '        	Assistance with visa application and documentation',
      '	Flight and hotel bookings',
      '	Travel insurance arrangements',
      '	Personalized support throughout the visa process',
    ],
  },
  {
    slug: 'cameroon',
    image: [
      '/images/visa/cameroon/cam-1.jpg',
      '/images/visa/cameroon/cam-2.jpg',
      '/images/visa/cameroon/cam-3.jpg',
    ],
    title: 'Cameroon',
    description:
      'Discover Africa in miniature. Our Cameroon visa services include business and tourist visas with complete documentation assistance.',
    processingTime: '7-10 working days',
    visaFee: 'QAR 320',
    category: 'africa',
    requirements: [
      'Passport copy',
      'Qatar ID',
      'Passport size photo',
      'Invitation letter',
    ],
  },
  {
    slug: 'netherland',
    image: [
      '/images/visa/netherland/nt-1.jpg',
      '/images/visa/netherland/nt-2.jpg',
      '/images/visa/netherland/nt-3.jpg',
    ],
    title: 'Netherland',
    description:
      "Experience the Renaissance beauty with our Netherland visa services. We'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'belgium',
    image: [
      '/images/visa/belgium/bl-1.jpg',
      '/images/visa/belgium/bl-2.jpg',
      '/images/visa/belgium/bl-3.jpg',
    ],
    title: 'Belgium',
    description:
      "Experience the Renaissance beauty with our Belgium visa services. We'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'hungary',
    image: [
      '/images/visa/hungary/hun-1.jpg',
      '/images/visa/hungary/hun-2.jpg',
      '/images/visa/hungary/hun-3.jpg',
    ],
    title: 'Hungary',
    description:
      "Experience the Renaissance beauty with our Hungary visa services. We'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'germany',
    image: [
      '/images/visa/germany/gm-1.jpg',
      '/images/visa/germany/gm-2.jpg',
      '/images/visa/germany/gm-3.jpg',
    ],
    title: 'Germany',
    description:
      "Experience the Renaissance beauty with our Germany visa services. We'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'spain',
    image: [
      '/images/visa/spain/sp-1.jpg',
      '/images/visa/spain/sp-2.jpg',
      '/images/visa/spain/sp-3.jpg',
    ],
    title: 'Spain',
    description:
      "Experience the Renaissance beauty with our Spain visa services. We'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'maldives',
    image: '/images/visa/maldives.jpg',
    title: 'Maldives',
    description:
      'Paradise islands with crystal clear waters. Maldives offers visa-on-arrival, but we help with pre-arrival documentation and resort bookings.',
    processingTime: '1-2 working days',
    visaFee: 'QAR 150',
    category: 'asia',
    requirements: [
      '         Valid Cameroonian passport (at least 6 months validity remaining)',
      ' Round-trip flight ticket or reservation',
      ' Proof of sufficient funds (e.g., bank statement, payslips, or tax returns)',
      ' Completed Traveller Declaration Form (online before travel)',
      ' Passport-size photograph',
      ' Yellow Fever vaccination certificate (if applicable)',
    ],
    assistance: [
      '        💻 Optional:',
      '✈️ Ready for your dream trip to the Maldives?',
      'We’re here to assist with your application and travel preparations!',
      '📩 Contact us for support.',
    ],
  },
  {
    slug: 'switzerland',
    image: [
      '/images/visa/switzerland/sw1.jpg',
      '/images/visa/switzerland/sw2.jpg',
      '/images/visa/switzerland/sw3.jpg',
    ],
    title: 'Switzerland',
    description:
      "Experience the Renaissance beauty with our Switzerland visa services. We'll help you navigate the Schengen visa process effortlessly.",
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      '  Valid passport (minimum 6 months validity from travel date)',
      ' National ID (Cameroon)',
      ' Recent passport-size photo',
      ' Last 3 payslips',
      ' Invitation letter or travel plan',
      ' Marital status documents',
      ' Bank statement (last 3 to 6 months – varies by embassy)',
      ' Original letter or employment certificate from employer',
    ],
    assistance: [
      '📄 Visa application form',
      '🏨 Hotel reservation',
      '📅 Embassy appointment booking',
      '🛡️ Travel insurance',
    ],
  },
  {
    slug: 'seychelles',
    image: '/images/visa/seychelle.jpg',
    title: 'Seychelles',
    description:
      "Pristine beaches and unique wildlife await. Our Seychelles visa services include visitor's permit processing and island-hopping arrangements.",
    processingTime: '3-5 working days',
    visaFee: 'QAR 200',
    category: 'africa',
    requirements: [
      '	A valid Cameroonian passport (must be valid for at least 6 months beyond your return date, with at least 1 blank page)',
      '	Return or onward flight ticket',
      '	Confirmed hotel reservation or accommodation details',
      '	Proof of sufficient funds (minimum of $150 USD per day — recent bank statements or payslips recommended)',
      '	One passport-size photo (white background)',
      '	Yellow Fever vaccination certificate (mandatory if traveling from or transiting through a yellow fever–endemic country, including Cameroon)',
      '	Travel health insurance covering medical expenses and repatriation (recommended minimum coverage: $50,000 USD)',
      '🌐 Seychelles Electronic Travel Authorization (SEBS)',
      'All travelers must complete the Seychelles Electronic Border System (SEBS) online application before traveling.',
      '	Application can be submitted up to 30 days before your flight and no later than 5 days before departure.',
      '	This includes uploading your travel documents, photo, accommodation booking, and proof of funds.',
    ],
  },
  {
    slug: 'singapore',
    image: '/images/visa/singa.jpg',
    title: 'Singapore',
    description:
      "The Lion City's modern marvels and cultural diversity. Fast-track your Singapore visa with our efficient processing and travel guidance.",
    processingTime: '3-5 working days',
    visaFee: 'QAR 220',
    category: 'asia',
    requirements: [
      '       	Valid Passport: Must have at least 6 months of validity from the intended date of entry and at least two blank pages.',
      '	SG Arrival Card: Must be completed online within 3 days before arrival. We can assist with this.',
      '	Return or Onward Ticket: Proof of departure from Singapore is required.',
      '	Proof of Funds: You may be asked to present bank statements, payslips, or similar evidence showing you can support your stay.',
      '	Accommodation Details: Hotel bookings or address of stay may be requested. We can help with reservations.',
      '	Yellow Fever Certificate: Required if you are arriving from, or transiting through, a Yellow Fever risk country (including Cameroon).',
      '⚠️ Important: Overstaying beyond 30 days can result in fines, detention, or deportation. Ensure your travel dates comply with the visa-free limit.',
    ],
    assistance: [
      '	Assistance with SG Arrival Card submission',
      'Flight and hotel booking services',
      '	Travel itinerary planning',
      '	General travel advice for Singapore',
    ],
  },
  {
    slug: 'egypt',
    image: '/images/visa/egypt.jpg',
    title: 'Egypt',
    description:
      'Land of pharaohs and ancient pyramids. Our Egypt visa services cover tourist and business visas with Nile cruise and archaeological site permits.',
    processingTime: '5-7 working days',
    visaFee: 'QAR 180',
    category: 'africa',
    requirements: [
      '       Valid Cameroonian passport (minimum 6 months validity from entry date & at least 2 blank pages)',
      ' Completed and signed visa application form (We will provide)',
      ' Two recent passport-sized photos (2x2 inches, white background)',
      ' Round-trip flight itinerary or proof of onward travel (We will provide)',
      ' Hotel reservation or accommodation proof (We will provide)',
      ' Proof of financial means (e.g., recent bank statements)',
      ' Travel itinerary',
    ],
    assistance: [
      'Let us assist you in preparing a complete and successful visa application!',
      '📩 Contact us today to get started.',
    ],
  },
  {
    slug: 'india',
    image: '/images/visa/india.jpg',
    title: 'India',
    description:
      'Incredible diversity and rich heritage. From e-visas to traditional visas, we handle all types of India visa applications with expert guidance.',
    processingTime: '4-7 working days',
    visaFee: 'QAR 200',
    category: 'asia',
    requirements: [
      'Passport copy',
      'Qatar ID',
      'Passport size photo',
      'Travel itinerary',
    ],
  },
  {
    slug: 'greece',
    image: '/images/visa/greece.jpg',
    title: 'Greece',
    description:
      'Ancient history meets stunning islands. Our Greece Schengen visa services include island-hopping itineraries and historical site documentation.',
    processingTime: '10-15 working days',
    visaFee: 'QAR 350',
    category: 'schengen',
    requirements: [
      'Passport copy',
      'Qatar ID',
      'Passport size photo',
      'Travel insurance',
      'Hotel bookings',
    ],
  },
  {
    slug: 'st-lucia',
    image: '/images/visa/lucia.jpg',
    title: 'ST Lucia',
    description:
      'Caribbean paradise with volcanic peaks. Our St. Lucia visa services include tourist permits and luxury resort booking assistance.',
    processingTime: '5-7 working days',
    visaFee: 'QAR 280',
    category: 'caribbean',
    requirements: [
      'Passport copy',
      'Qatar ID',
      'Passport size photo',
      'Return ticket',
    ],
  },
  {
    slug: 'bora-bora',
    image: '/images/visa/bora.jpg',
    title: 'Bora Bora',
    description:
      "French Polynesia's jewel with overwater bungalows. We assist with visa requirements and exclusive resort reservations for this tropical paradise.",
    processingTime: '7-10 working days',
    visaFee: 'QAR 400',
    category: 'pacific',
    requirements: [
      'Passport copy',
      'Qatar ID',
      'Passport size photo',
      'Hotel booking',
      'Return ticket',
    ],
  },
  {
    slug: 'china',
    image: '/images/visa/china.jpg',
    title: 'China',
    description:
      'Ancient civilization meets modern innovation. Our China visa services cover tourist, business, and transit visas with Great Wall and cultural site permits.',
    processingTime: '5-8 working days',
    visaFee: 'QAR 300',
    category: 'asia',
    requirements: [
      'Passport copy',
      'Qatar ID',
      'Passport size photo',
      'Hotel booking',
      'Travel itinerary',
    ],
  },
]

const VisaServicesComponent = ({
  params,
}: {
  params: Promise<{ url: string }>
}) => {
  const { url } = React.use(params)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [currentVisa, setCurrentVisa] = useState<any>(null)
  // const [isModalOpen, setIsModalOpen] = useState(false); // Remove this state as the modal is no longer needed

  useEffect(() => {
    // Find visa by title from the URL parameter, converting URL title to match data title
    const formattedUrlTitle = url
      .replace(/-/g, ' ')
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    const visa = visaServices.find(
      (service) =>
        service.title.toLowerCase() === formattedUrlTitle.toLowerCase()
    )
    setCurrentVisa(visa)
    // Reset image index when a new visa is selected
    setCurrentImageIndex(0)
  }, [url]) // Depend on 'url' so it updates when the URL changes

  // Helper function to get the current images array for the carousel
  const getCarouselImages = (visa: any) => {
    if (!visa) return []
    // If image is an array, use it directly. Otherwise, create an array with the single image.
    return Array.isArray(visa.image) ? visa.image : [visa.image]
  }

  const imagesForCarousel = getCarouselImages(currentVisa)

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === imagesForCarousel.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? imagesForCarousel.length - 1 : prevIndex - 1
    )
  }

  // --- New function to handle WhatsApp redirection ---
  const handleApplyVisa = (visaTitle: string, visaFee: string) => {
    const phoneNumber = '237677246624'
    const message = `Hello, I'm interested in applying for the ${visaTitle} visa. The listed fee is ${visaFee}. Could you please guide me through the application process?`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }
  // --- End of new function ---

  // If no visa is found, show all services (fallback)
  if (!currentVisa) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Visa Services
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visaServices.map((service) => (
              <div
                key={service.slug}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  // Display the first image if it's an array, otherwise the single image string
                  src={
                    Array.isArray(service.image)
                      ? service.image[0]
                      : service.image
                  }
                  alt={service.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-600 font-semibold">
                      {service.visaFee}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {service.processingTime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div
        className="relative h-64 bg-gradient-to-r from-blue-500 to-blue-600 flex flex-col items-center justify-center text-white"
        style={{
          // Use the first image for the background, if available
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.8), rgba(37, 99, 235, 0.8)), url("${imagesForCarousel[0]}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <h1 className="text-5xl font-bold mb-2">{currentVisa.title} Visa</h1>
        <p className="text-xl opacity-90">
          Your Gateway to {currentVisa.title}
        </p>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Section - Visa Information */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {currentVisa.title} Visa
            </h2>

            <div className="space-y-6">
              <p className="text-gray-700 text-lg leading-relaxed">
                {currentVisa.description}
              </p>

              {/* Requirements */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900 underline">
                  Tourist Visa Requirements:
                </h3>

                <ul className="space-y-3 text-gray-700">
                  {currentVisa.requirements.map(
                    (requirement: any, index: any) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>{requirement}</span>
                      </li>
                    )
                  )}
                </ul>
                <h3 className="text-xl font-semibold text-gray-900 underline">
                  We provide assistance with:
                </h3>
                <ul className="space-y-3 text-gray-700">
                  {(currentVisa.assistance || []).map(
                    (assistance: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <span>{assistance}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <button
                // Call the new handleApplyVisa function and pass relevant data
                onClick={() =>
                  handleApplyVisa(currentVisa.title, currentVisa.visaFee)
                }
                className="mt-8 px-8 py-3 bg-transparent border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-600 hover:text-white transition-colors duration-300"
              >
                Whatsapp us
              </button>
            </div>
          </div>

          {/* Right Section - Image Carousel */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <img
                src={imagesForCarousel[currentImageIndex]}
                alt={`${currentVisa.title} image ${currentImageIndex + 1}`}
                className="w-full h-96 object-cover"
              />

              {/* Navigation Buttons (only show if there's more than one image) */}
              {imagesForCarousel.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-md transition-all duration-200"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                  </button>

                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-md transition-all duration-200"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                  </button>
                </>
              )}
            </div>

            {/* Image Indicators (only show if there's more than one image) */}
            {imagesForCarousel.length > 1 && (
              <div className="flex justify-center mt-4 space-x-2">
                {imagesForCarousel.map((imageUrl: string, index: number) => (
                  <button
                    key={imageUrl} // More stable key: use the image URL itself
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                      index === currentImageIndex
                        ? 'bg-blue-600'
                        : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* The Modal import and usage are removed */}
      {/* <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentVisa?.title || ""} // Pass the current visa title to the modal
      /> */}
    </div>
  )
}

export default VisaServicesComponent
