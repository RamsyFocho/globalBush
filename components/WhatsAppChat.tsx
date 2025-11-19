'use client'
import { useState } from 'react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'

type FormData = {
  firstName: string
  lastName: string
  email: string
  text: string
}

export default function WhatsAppContact() {
  const [isOpen, setIsOpen] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    const message = `Hi, my name is ${data.firstName} ${data.lastName}. My email is ${data.email} and this is my query : ${data.text}.`
    const encodedMessage = encodeURIComponent(message)
    const phoneNumber = '677 24 66 24' // replace with your WhatsApp number
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappLink, '_blank')
    reset()
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-end space-x-2">
      {isOpen && (
        <div className="w-80 bg-white rounded-lg shadow-lg p-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-green-600 font-semibold">GLOBAL BUSH TRAVEL</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xl font-bold text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Questions about your booking? Rest assured, we are here for you.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
            <input
              type="text"
              placeholder="First Name *"
              {...register('firstName', { required: true })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
            {errors.firstName && (
              <p className="text-red-500 text-xs">First name is required.</p>
            )}

            <input
              type="text"
              placeholder="Last Name *"
              {...register('lastName', { required: true })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
            {errors.lastName && (
              <p className="text-red-500 text-xs">Last name is required.</p>
            )}

            <input
              type="email"
              placeholder="Email *"
              {...register('email', { required: true })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
            {errors.email && (
              <p className="text-red-500 text-xs">Email is required.</p>
            )}

            <textarea
              placeholder="Query... *"
              {...register('text', { required: true })}
              className="w-full h-40 border border-gray-300 rounded px-3 py-2 text-sm resize-none"
            />
            {errors.text && (
              <p className="text-red-500 text-xs">Query is required.</p>
            )}

            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white rounded py-2 mt-2 text-sm font-medium"
            >
              Chat with us now!
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-green-500 rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition"
        aria-label="Chat Toggle"
      >
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/2044px-WhatsApp.svg.png"
          alt="WhatsApp Icon"
          width={32}
          height={32}
        />
      </button>
    </div>
  )
}
