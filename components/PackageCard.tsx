// components/PackageCard.tsx
'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
// Removed Link import as we're no longer using next/link for the WhatsApp button
// import Link from "next/link"; // No longer needed for WhatsApp link

interface PackageCardProps {
  pkg: {
    id: number
    title: string
    name: string
    description: string
    image: string | string[] // Can be a string or an array of strings
    link: string // This 'link' prop will now be ignored for the WhatsApp button
  }
  index: number // To determine odd/even for layout
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg, index }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Helper to ensure images is always an array for carousel logic
  const getCarouselImages = (image: string | string[]): string[] => {
    return Array.isArray(image) ? image : [image]
  }

  const imagesForCarousel = getCarouselImages(pkg.image)
  const totalImages = imagesForCarousel.length

  // Auto-carousel functionality
  useEffect(() => {
    if (totalImages <= 1) return // No need for auto-scroll if 0 or 1 image

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === totalImages - 1 ? 0 : prevIndex + 1
      )
    }, 4000) // Change image every 4 seconds (adjust as needed)

    return () => clearInterval(interval) // Cleanup: clear interval on component unmount
  }, [totalImages]) // Dependency on totalImages to restart if package data changes

  // Get the current image URL to display
  const currentImageUrl = imagesForCarousel[currentImageIndex]

  // --- WhatsApp Configuration ---
  const whatsappPhoneNumber = '237677246624'

  // Pre-filled message for WhatsApp, URL-encoded
  const whatsappMessage = encodeURIComponent(
    `Hello, I'm interested in your "${pkg.name}" proposal package (ID: ${pkg.id}). Could you please provide more details?`
  )
  const whatsappLink = `https://wa.me/${whatsappPhoneNumber}?text=${whatsappMessage}`
  // --- END WhatsApp Configuration ---

  return (
    <div
      key={pkg.id}
      className={`relative h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px] rounded-xl overflow-hidden shadow-2xl group transition-all duration-500 ease-in-out`}
    >
      {/* Next.js Image component for optimal image display */}
      <Image
        src={currentImageUrl}
        alt={pkg.name}
        fill // Makes the image fill the parent div
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Optimize image loading
        className="object-cover transition-opacity duration-700 ease-in-out" // Smooth transition
        priority={index === 0} // Prioritize loading for the first card
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-opacity duration-300"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full p-6 sm:p-8 lg:p-12 text-white text-center">
        <div className="max-w-3xl">
          <p className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3 opacity-90 tracking-wide">
            {pkg.title}
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight drop-shadow-lg">
            {pkg.name}
          </h2>
          <p className="text-lg sm:text-xl opacity-90 leading-relaxed mb-8 sm:mb-10">
            {pkg.description}
          </p>
          {/* --- MODIFIED: Changed Link to an <a> tag for WhatsApp --- */}
          <a
            href={whatsappLink}
            target="_blank" // Opens in a new tab
            rel="noopener noreferrer" // Security best practice for target="_blank"
            className="px-8 py-3 sm:px-10 sm:py-4 bg-white text-gray-900 font-bold rounded-full text-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 ease-in-out border-2 border-transparent hover:border-gray-300 inline-block" // 'inline-block' ensures button styling is applied correctly
          >
            Whatsapp us{' '}
            {/* Changed from "READ MORE" to "Learn More" to match your code */}
          </a>
          {/* --- END MODIFIED --- */}
        </div>
      </div>

      {/* Optional: Navigation Dots if you want them on the cards */}
      {totalImages > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {imagesForCarousel.map((_, dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => setCurrentImageIndex(dotIndex)}
              className={`w-2 h-2 rounded-full bg-white transition-opacity duration-300 focus:outline-none ${
                currentImageIndex === dotIndex
                  ? 'opacity-100'
                  : 'opacity-50 hover:opacity-75'
              }`}
              aria-label={`Go to image ${dotIndex + 1}`}
            ></button>
          ))}
        </div>
      )}
    </div>
  )
}

export default PackageCard
