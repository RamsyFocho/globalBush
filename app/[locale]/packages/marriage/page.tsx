import React from 'react'
import PackageCard from '@/components/PackageCard' // Import the new component

export default function WeddingPackages() {
  const weddingPackagesData = [
    {
      id: 1,
      title: 'Maldives Marriage Proposal',
      name: 'Marriage Proposal in a Forest in Maldives',
      description:
        'Experience royal luxury like never before. Celebrate love in Maldives and get a chance to witness the best of everything',
      image: [
        '/images/wedding/maldives/mad-1.jpg', // Use wed-1.jpg as the first image
        '/images/wedding/maldives/mad-2.jpg',
        '/images/wedding/maldives/mad-3.jpg',
      ],
      link: '/packages/wedding-proposals/forest-istanbul',
    },
    {
      id: 2,
      title: 'Yacht Proposal in Turkey', // Changed for better display
      name: 'Marriage Proposal on a Yacht in Istanbul',
      description:
        'Looking for a romantic marriage proposal in Istanbul? Our Marriage Proposal on a Yacht package offers a unique and unforgettable experience.',
      image: [
        '/images/wedding/dubai/dub-1.jpg',
        '/images/wedding/dubai/dub-2.jpg',
        '/images/wedding/dubai/dub-3.jpg',
      ],
      link: '/packages/wedding-proposals/yacht-istanbul',
    },
    {
      id: 3,
      title: 'Sea View Proposal in Cameroon', // Changed for better display
      name: 'Marriage Proposal with a Sea View in Kribi',
      description:
        'Our Marriage Proposal with a Sea View package offers the perfect setting for a truly magical moment.',
      image: [
        '/images/wedding/cameroon/cam-1.jpg',
        '/images/wedding/cameroon/cam-2.jpg',
        '/images/wedding/cameroon/cam-3.jpg',
      ],
      link: '/packages/wedding-proposals/sea-view-cameroon',
    },
    {
      id: 4,
      title: 'Rooftop Proposal in Dubai',
      name: 'Rooftop Romantic Proposal in Dubai',
      description:
        'Propose on the world’s most iconic rooftops overlooking the Burj Khalifa. Fully private rooftop for your proposal so no one will be watching. Candles displayed in glass vases in the sand that will flicker against the night sky. Welcome to Elegant Moment. With our unique combination of cultural understanding and years of experience, since 2010 we have been helping couples create unforgettable celebrations, with love and attention to every detail',
      image: [
        '/images/wedding/dubai/bai-1.jpg',
        '/images/wedding/dubai/bai-2.jpg',
        '/images/wedding/dubai/bai-3.jpg',
      ],
      link: '/packages/wedding-proposals/rooftop-dubai',
    },
    {
      id: 5,
      title: 'Restaurant Proposal',
      name: 'Restaurant Proposal in Singapore',
      description:
        'An enchanting and private proposal experience under the stars in the heart of the Arabian desert.',
      image: [
        '/images/wedding/singapore/si-1.jpg',
        '/images/wedding/singapore/si-2.jpg',
        '/images/wedding/singapore/si-3.jpg',
      ],
      link: '/packages/wedding-proposals/desert-dubai',
    },
  ]

  // Data for the video section
  const videoPackagesData = [
    {
      id: 1,
      videoSrc: '/videos/video-1.mp4',
      title: 'PROPOSE IN MALDIVES HOTEL?',
      //youtubeEmbedId: "j-1H_Ty7lUA", // Replace with actual YouTube embed IDs
      // To get embed ID: from youtube.com/watch?v=VIDEO_ID, the ID is VIDEO_ID
      // For example, if the URL is https://www.youtube.com/watch?v=dQw4w9WgXcQ, the ID is dQw4w9WgXcQ
    },
    {
      id: 2,
      videoSrc: '/videos/video-2.mp4',
      title: 'Romantic Restaurant Marriage Proposal',
      //youtubeEmbedId: "3VJ-_zEFHeI", // Replace with actual YouTube embed IDs
    },
    {
      id: 3,
      videoSrc: '/videos/video-3.mp4',
      title: 'ISTANBUL YACHT MARRIAGE PROPOSAL ZARA & EFE',
      //youtubeEmbedId: "5ugNvGUU4IA", // Replace with actual YouTube embed IDs
    },
    {
      id: 4,
      videoSrc: '/videos/video-4.mp4',
      title: 'PROPOSING WITH BOSPORUS VIEW HAPPY & ME',
      //youtubeEmbedId: "6DnWk1Wx2j8", // Replace with actual YouTube embed IDs
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-12 sm:mb-16">
          Our Wedding & Marriage Proposal Packages
        </h1>

        <div className="space-y-20">
          {/* This section renders your image-based package cards */}
          {weddingPackagesData.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </div>

        {/* New Section for "OUR DEAR COUPLES" and Videos */}
        <div className="mt-20 sm:mt-24 lg:mt-28">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-12 sm:mb-16 uppercase">
            Our Dear Couples
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {videoPackagesData.map((video) => (
              <div
                key={video.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
              >
                <div
                  className="relative w-full"
                  style={{ paddingBottom: '56.25%' }}
                >
                  {' '}
                  {/* 16:9 Aspect Ratio */}
                  {/* <iframe
										className="absolute top-0 left-0 w-full h-full"
										src={`https://www.youtube.com/embed/${video.youtubeEmbedId}`}
										title={video.title}
										frameBorder="0"
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
										allowFullScreen
									></iframe> */}
                  <video
                    className="absolute top-0 left-0 w-full h-full object-cover"
                    src={video.videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    title={video.title}
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {video.title}
                  </h3>
                  {/* You can add a description or 'Watch on Youtube' link here if needed */}
                  {/* <Link href={`https://www.youtube.com/watch?v=${video.youtubeEmbedId}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    Watch on YouTube
                  </Link> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
