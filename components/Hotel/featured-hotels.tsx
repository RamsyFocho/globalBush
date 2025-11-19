"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, MapPin, Star } from "lucide-react"

const featuredHotels = [
  {
    name: "The Ritz-Carlton",
    location: "Dubai Marina, Dubai",
    rating: 4.9,
    reviews: 2847,
    price: 425,
    originalPrice: 550,
    image: "/luxury-hotel-dubai-ritz-carlton.jpg",
    badge: "Luxury",
    amenities: ["Free WiFi", "Pool", "Spa", "Gym"],
    description: "Stunning beachfront luxury resort with world-class amenities",
  },
  {
    name: "Four Seasons Resort",
    location: "Jimbaran Bay, Bali",
    rating: 4.9,
    reviews: 3521,
    price: 385,
    originalPrice: 480,
    image: "/four-seasons-bali-beach-resort.jpg",
    badge: "Best Value",
    amenities: ["Free WiFi", "Beach", "Spa", "Restaurant"],
    description: "Tropical paradise with private villas and infinity pools",
  },
  {
    name: "Shangri-La Hotel",
    location: "Shibuya, Tokyo",
    rating: 4.8,
    reviews: 1956,
    price: 295,
    originalPrice: 380,
    image: "/shangri-la-tokyo-modern-luxury-hotel.jpg",
    badge: "Popular",
    amenities: ["Free WiFi", "Restaurant", "Bar", "Gym"],
    description: "Modern elegance in the heart of Tokyo's vibrant district",
  },
  {
    name: "Belmond Hotel Caruso",
    location: "Amalfi Coast, Italy",
    rating: 4.9,
    reviews: 1432,
    price: 520,
    originalPrice: 650,
    image: "/amalfi-coast-luxury-hotel-infinity-pool.jpg",
    badge: "Romantic",
    amenities: ["Pool", "Restaurant", "Spa", "Garden"],
    description: "Historic palazzo with breathtaking Mediterranean views",
  },
  {
    name: "Aman Tokyo",
    location: "Otemachi, Tokyo",
    rating: 5.0,
    reviews: 987,
    price: 850,
    originalPrice: 1050,
    image: "/aman-tokyo-minimalist-luxury-hotel.jpg",
    badge: "Ultra Luxury",
    amenities: ["Spa", "Pool", "Restaurant", "Lounge"],
    description: "Serene urban sanctuary with minimalist Japanese design",
  },
  {
    name: "Soneva Jani",
    location: "Medhufaru Island, Maldives",
    rating: 5.0,
    reviews: 756,
    price: 1250,
    originalPrice: 1500,
    image: "/maldives-overwater-villa-luxury-resort.jpg",
    badge: "Exclusive",
    amenities: ["Private Pool", "Butler", "Water Slide", "Cinema"],
    description: "Overwater villas with slides into crystal-clear lagoons",
  },
]

export function FeaturedHotels() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Featured Hotels & Resorts</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Handpicked luxury accommodations offering exceptional experiences and unmatched hospitality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredHotels.map((hotel, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0">
              <div className="relative h-72 overflow-hidden">
                <img
                  src={hotel.image || "/placeholder.svg"}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                  <Heart className="h-5 w-5 text-gray-700 hover:text-red-500 transition-colors" />
                </button>
                <Badge className="absolute top-4 left-4 bg-primary text-white border-0">{hotel.badge}</Badge>
                {hotel.originalPrice && (
                  <div className="absolute bottom-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Save ${hotel.originalPrice - hotel.price}
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {hotel.name}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-500 font-semibold whitespace-nowrap">
                    <Star className="h-4 w-4 fill-current" />
                    {hotel.rating}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span className="text-sm">{hotel.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hotel.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {hotel.amenities.slice(0, 4).map((amenity, i) => (
                    <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="flex items-end justify-between pt-4 border-t">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">From</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary">${hotel.price}</span>
                      {hotel.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">${hotel.originalPrice}</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">per night</div>
                  </div>
                  <Button className="group-hover:bg-primary group-hover:text-white transition-colors">Book Now</Button>
                </div>

                <div className="text-xs text-gray-500 mt-2">{hotel.reviews.toLocaleString()} reviews</div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="text-lg bg-transparent">
            View All Featured Hotels
          </Button>
        </div>
      </div>
    </section>
  )
}
