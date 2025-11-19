'use client'
import React from 'react'
import { Button } from './ui/button'
import { Package } from './enhanced-package-results'
import { toast } from 'react-toastify'
import { SiWhatsapp } from 'react-icons/si'

function WhatsAppBtn({ pkg }: { pkg: Package }) {
  const handleBookPackage = () => {
    // Replace with your desired WhatsApp number including country code, no "+" or spaces
    const phoneNumber = '237688606162'

    // Create a descriptive message
    const message = `Hello, I'm interested in booking the "${pkg.title}" package to ${pkg.destination} for ${pkg.duration}. The price is FCFA ${pkg.price}. Please provide more details.`

    // Encode the message for the URL
    const encodedMessage = encodeURIComponent(message)

    // Construct the WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

    // Open the WhatsApp chat in a new tab/window
    window.open(whatsappUrl, '_blank')

    // You can keep the toast notification or remove it if the WhatsApp redirection is enough
    toast.success(`${pkg.title} selected! Opening WhatsApp chat...`)
  }
  return (
    <Button
      size="lg"
      className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-sm rounded-lg"
      onClick={handleBookPackage}
    >
      <SiWhatsapp size={24} />
      <span>WhatsApp us to Book</span>
    </Button>
  )
}

export default WhatsAppBtn
