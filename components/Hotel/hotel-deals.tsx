"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Percent, Clock, Star } from "lucide-react"

const deals = [
  {
    hotel: "Grand Hyatt Tokyo",
    location: "Roppongi, Tokyo",
    originalPrice: 450,
    salePrice: 270,
    discount: 40,
    rating: 4.8,
    image: "/placeholder.svg?height=300&width=400",
    endsIn: "2 days",
    badge: "Flash Sale",
  },
  {
    hotel: "Waldorf Astoria Dubai",
    location: "Palm Jumeirah, Dubai",
    originalPrice: 680,
    salePrice: 408,
    discount: 40,
    rating: 4.9,
    image: "/placeholder.svg?height=300&width=400",
    endsIn: "5 hours",
    badge: "Hot Deal",
  },
  {
    hotel: "The Ritz Paris",
    location: "Place Vendôme, Paris",
    originalPrice: 1200,
    salePrice: 840,
    discount: 30,
    rating: 5.0,
    image: "/placeholder.svg?height=300&width=400",
    endsIn: "1 day",
    badge: "Limited",
  },
  {
    hotel: "Marina Bay Sands",
    location: "Marina Bay, Singapore",
    originalPrice: 520,
    salePrice: 364,
    discount: 30,
    rating: 4.7,
    image: "/placeholder.svg?height=300&width=400",
    endsIn: "3 days",
    badge: "Popular",
  },
  {
    hotel: "Atlantis The Palm",
    location: "Palm Jumeirah, Dubai",
    originalPrice: 580,
    salePrice: 348,
    discount: 40,
    rating: 4.8,
    image: "/placeholder.svg?height=300&width=400",
    endsIn: "12 hours",
    badge: "Trending",
  },
  {
    hotel: "Bellagio Las Vegas",
    location: "Las Vegas Strip, USA",
    originalPrice: 380,
    salePrice: 228,
    discount: 40,
    rating: 4.6,
    image: "/placeholder.svg?height=300&width=400",
    endsIn: "4 days",
    badge: "Best Value",
  },
]

export function HotelDeals() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-red-500 text-white border-0 text-sm px-4 py-1">Limited Time Only</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Today's Best Deals</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Grab these incredible offers before they're gone. Prices this good won't last!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={deal.image || "/placeholder.svg"}
                  alt={deal.hotel}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-red-500 text-white border-0">{deal.badge}</Badge>
                <div className="absolute top-4 right-4 bg-accent text-white px-3 py-2 rounded-lg font-bold text-lg">
                  -{deal.discount}%
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-semibold text-sm">{deal.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                    <Clock className="h-4 w-4" />
                    Ends in {deal.endsIn}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{deal.hotel}</h3>
                <p className="text-gray-600 text-sm mb-4">{deal.location}</p>

                <div className="flex items-end justify-between mb-4">
                  <div>
                    <div className="text-sm text-gray-400 line-through mb-1">${deal.originalPrice}</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary">${deal.salePrice}</span>
                      <span className="text-sm text-gray-500">per night</span>
                    </div>
                  </div>
                  <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Save ${deal.originalPrice - deal.salePrice}
                  </div>
                </div>

                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  <Percent className="mr-2 h-4 w-4" />
                  Grab This Deal
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="text-lg bg-transparent">
            View All Deals
          </Button>
        </div>
      </div>
    </section>
  )
}
