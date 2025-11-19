"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Percent, Gift, Zap } from "lucide-react"

const offers = [
  {
    icon: Zap,
    title: "Flash Sale",
    discount: "Up to 60% OFF",
    description: "Limited time offer on luxury hotels worldwide",
    validUntil: "Ends in 23h 45m",
    image: "/placeholder.svg?height=400&width=600",
    color: "from-red-500 to-orange-500",
    badge: "Hot Deal",
  },
  {
    icon: Percent,
    title: "Early Bird Special",
    discount: "Save 40%",
    description: "Book 60 days in advance and save big",
    validUntil: "Valid for 2024 bookings",
    image: "/placeholder.svg?height=400&width=600",
    color: "from-blue-500 to-cyan-500",
    badge: "Best Value",
  },
  {
    icon: Gift,
    title: "Weekend Getaway",
    discount: "30% OFF + Breakfast",
    description: "Perfect for short breaks and city escapes",
    validUntil: "Fri-Sun stays",
    image: "/placeholder.svg?height=400&width=600",
    color: "from-purple-500 to-pink-500",
    badge: "Popular",
  },
  {
    icon: Clock,
    title: "Last Minute Deals",
    discount: "Up to 50% OFF",
    description: "Book today for stays within 7 days",
    validUntil: "While availability lasts",
    image: "/placeholder.svg?height=400&width=600",
    color: "from-green-500 to-emerald-500",
    badge: "Limited",
  },
]

export function SpecialOffers() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-accent text-white border-0 text-sm px-4 py-1">Exclusive Deals</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Special Offers & Promotions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Don't miss out on these incredible deals and save on your next hotel booking
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, index) => {
            const Icon = offer.icon
            return (
              <Card
                key={index}
                className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 border-0"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={offer.image || "/placeholder.svg"}
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-80`} />
                  <Badge className="absolute top-4 right-4 bg-white text-gray-900 border-0">{offer.badge}</Badge>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <Icon className="h-12 w-12 mb-3" strokeWidth={1.5} />
                    <h3 className="text-2xl font-bold mb-2 text-center">{offer.title}</h3>
                    <div className="text-3xl font-bold mb-2">{offer.discount}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-center">{offer.description}</p>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-4">
                    <Clock className="h-4 w-4" />
                    {offer.validUntil}
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">View Deals</Button>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Subscribe for Exclusive Deals</h3>
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Get notified about flash sales, special promotions, and member-only discounts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
