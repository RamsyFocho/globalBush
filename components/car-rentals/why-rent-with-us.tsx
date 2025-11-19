"use client"

import { Card } from "@/components/ui/card"
import { Shield, DollarSign, Clock, Headphones, Award, MapPin } from "lucide-react"
import Link from "next/link"

const benefits = [
  {
    icon: DollarSign,
    title: "Best Price Guarantee",
    description: "Find a lower price? We'll match it and give you an extra 10% off your next rental.",
  },
  {
    icon: Shield,
    title: "Secure & Safe Rentals",
    description: "All vehicles are fully insured and regularly maintained for your safety.",
  },
  {
    icon: Clock,
    title: "24/7 Roadside Assistance",
    description: "Get help anytime, anywhere with our dedicated roadside assistance team.",
  },
  {
    icon: MapPin,
    title: "Flexible Pickup & Drop-off",
    description: "Choose from thousands of locations worldwide or opt for delivery to your hotel.",
  },
  {
    icon: Award,
    title: "Premium Fleet",
    description: "Choose from economy to luxury vehicles from top brands like BMW, Mercedes, and more.",
  },
  {
    icon: Headphones,
    title: "Free Cancellation",
    description: "Most rentals offer free cancellation up to 48 hours before pickup. Book with confidence.",
  },
]

export function   WhyRentWithUs() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Rent With Us?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Join millions of travelers who trust us for their car rental needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 border-0 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </Card>
            )
          })}
        </div>

        <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Hit the Road?</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start exploring thousands of vehicles worldwide and book your next adventure today
          </p>
          <Link href="#car-rentals-search-form" className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
            Start Searching
          </Link>
        </div>
      </div>
    </section>
  )
}

