"use client"

import { Card } from "@/components/ui/card"
import { Building2, Palmtree, Home, Sparkles, Wallet, Users, Briefcase, Heart, ArrowRight } from "lucide-react"

const categories = [
  {
    icon: Sparkles,
    title: "Luxury Hotels",
    description: "5-star properties with premium amenities and exceptional service",
    count: "12,450",
    image: "/luxury-hotel-lobby-chandelier.jpg",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Wallet,
    title: "Budget Hotels",
    description: "Affordable accommodations without compromising on comfort",
    count: "28,750",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: Home,
    title: "Boutique Hotels",
    description: "Unique, stylish properties with personalized experiences",
    count: "8,920",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: Palmtree,
    title: "Beach Resorts",
    description: "Oceanfront properties with stunning views and water activities",
    count: "15,340",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Building2,
    title: "City Hotels",
    description: "Urban accommodations in the heart of major cities",
    count: "34,560",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-slate-500 to-gray-600",
  },
  {
    icon: Briefcase,
    title: "Business Hotels",
    description: "Professional amenities for corporate travelers",
    count: "19,870",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-indigo-500 to-blue-600",
  },
  {
    icon: Users,
    title: "Family Hotels",
    description: "Kid-friendly properties with activities for all ages",
    count: "16,230",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-rose-500 to-red-600",
  },
  {
    icon: Heart,
    title: "Romantic Getaways",
    description: "Intimate settings perfect for couples and honeymoons",
    count: "7,650",
    image: "/placeholder.svg?height=300&width=400",
    color: "from-pink-500 to-rose-600",
  },
]

export function HotelCategories() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Browse by Category</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Find the perfect hotel type for your travel style and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card
                key={index}
                className="group relative overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-0"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-60 group-hover:opacity-70 transition-opacity`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className="h-16 w-16 text-white" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{category.count} properties</span>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
