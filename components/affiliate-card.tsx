'use client'
import React, { useRef } from 'react'

export default function AffiliationCard({
  src,
  alt,
}: {
  src: string
  alt: string
}) {
  const imgRef = useRef<any>(null)
  return (
    <div className="group  rounded-xl p-6 flex justify-center items-center transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:bg-white">
      <img
        src={src}
        alt={alt}
        className="max-h-16 w-auto object-contain transition-all duration-300 ease-in-out"
        // Fallback for broken image links
        ref={imgRef}
        onError={() => {
          // imgRef.current.onError = null;
          imgRef.current.src =
            'https://placehold.co/200x100/f0f0f0/999?text=Logo+Error'
        }}
      />
    </div>
  )
}
