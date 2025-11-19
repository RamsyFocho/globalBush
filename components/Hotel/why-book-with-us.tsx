"use client"

import { Card } from "@/components/ui/card"
import { Shield, DollarSign, Clock, Headphones, Award, Zap } from "lucide-react"

const benefits = [
  {
    icon: DollarSign,
    title: "Best Price Guarantee",
    description: "Find a lower price? We'll match it and give you an extra 10% off your next booking.",
  },
  {
    icon: Shield,
    title: "Secure Booking",
    description: "Your payment information is encrypted and protected with industry-leading security.",
  },
  {
    icon: Clock,
    title: "24/7 Customer Support",
    description: "Our dedicated team is always available to help you before, during, and after your stay.",
  },
  {
    icon: Zap,
    title: "Instant Confirmation",
    description: "Get immediate booking confirmation via email and SMS. No waiting, no hassle.",
  },
  {
    icon: Award,
    title: "Verified Reviews",
    description: "Read authentic reviews from real guests to make informed decisions about your stay.",
  },
  {
    icon: Headphones,
    title: "Free Cancellation",
    description: "Most hotels offer free cancellation up to 24-48 hours before check-in. Book with confidence.",
  },
]

export function WhyBookWithUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Book With Us?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Join millions of travelers who trust us for their hotel bookings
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
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Find Your Perfect Hotel?</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start exploring millions of hotels worldwide and book your next adventure today
          </p>
          <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
            Start Searching
          </button>
        </div>
      </div>
    </section>
  )
}
