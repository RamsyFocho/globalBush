"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Crown, Star, Award } from "lucide-react"

const luxuryHotels = [
  {
    name: "Burj Al Arab Jumeirah",
    location: "Dubai, UAE",
    rating: 5.0,
    price: 1850,
    image: "/placeholder.svg?height=600&width=800",
    features: ["Private Butler", "Helicopter Transfer", "Underwater Restaurant"],
  },
  {
    name: "The Plaza Hotel",
    location: "New York, USA",
    rating: 5.0,
    price: 1250,
    image: "/placeholder.svg?height=600&width=800",
    features: ["Central Park Views", "Michelin Star Dining", "Luxury Spa"],
  },
  {
    name: "Raffles Singapore",
    location: "Singapore",
    rating: 5.0,
    price: 980,
    image: "/placeholder.svg?height=600&width=800",
    features: ["Colonial Architecture", "Private Suites", "Award-Winning Spa"],
  },
]

export function LuxuryCollection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Crown className="h-10 w-10 text-amber-500" />
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Luxury Collection</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Experience the pinnacle of hospitality at the world's most prestigious hotels
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {luxuryHotels.map((hotel, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={hotel.image || "/placeholder.svg"}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 right-4 bg-amber-500 text-white p-2 rounded-full">
                  <Crown className="h-6 w-6" />
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-amber-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{hotel.name}</h3>
                  <p className="text-white/90">{hotel.location}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-2 mb-6">
                  {hotel.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <Award className="h-4 w-4 text-amber-500" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">From</div>
                    <div className="text-3xl font-bold text-primary">${hotel.price}</div>
                    <div className="text-xs text-gray-500">per night</div>
                  </div>
                  <Button className="bg-amber-500 hover:bg-amber-600 text-white">Book Now</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <Crown className="h-16 w-16 mx-auto mb-6" />
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Join Our Luxury Rewards Program</h3>
            <p className="text-xl text-amber-50 mb-6">
              Unlock exclusive benefits, room upgrades, and VIP treatment at luxury properties worldwide
            </p>
            <Button size="lg" className="bg-white text-amber-600 hover:bg-gray-100">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
