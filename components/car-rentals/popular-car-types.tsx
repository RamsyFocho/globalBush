"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, Users, Luggage, Zap } from "lucide-react"
import Image from "next/image"

const carTypes = [
  {
    name: "Economy",
    icon: Car,
    description: "Perfect for city driving and budget-conscious travelers",
    features: ["4-5 Seats", "2-3 Bags", "Manual/Auto", "Great MPG"],
    avgPrice: "$25",
    popular: true,
    image: "/images/car-types/economy.jpg",
  },
  {
    name: "SUV",
    icon: Users,
    description: "Spacious and comfortable for families and groups",
    features: ["5-7 Seats", "4-5 Bags", "AWD Available", "Extra Space"],
    avgPrice: "$65",
    popular: true,
    image: "/images/car-types/suv.jpg",
  },
  {
    name: "Luxury",
    icon: Zap,
    description: "Premium vehicles for those who want to travel in style",
    features: ["4-5 Seats", "3-4 Bags", "Premium Features", "Top Brands"],
    avgPrice: "$120",
    popular: false,
    image: "/images/car-types/luxury.jpg",
  },
  {
    name: "Van/Minivan",
    icon: Luggage,
    description: "Maximum space for large groups and lots of luggage",
    features: ["7-9 Seats", "6+ Bags", "Sliding Doors", "Family Friendly"],
    avgPrice: "$85",
    popular: false,
    image: "/images/car-types/van.jpg",
  },
]

export function PopularCarTypes() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Popular Car Types
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Find the perfect vehicle for your journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {carTypes.map((carType, index) => {
            const Icon = carType.icon
            return (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border group"
              >
                <div className="relative h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  {carType.popular && (
                    <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                      Popular
                    </div>
                  )}
                  <Icon className="h-24 w-24 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{carType.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 min-h-[40px]">
                    {carType.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    {carType.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-gray-500">Starting from</p>
                        <p className="text-2xl font-bold text-primary">{carType.avgPrice}</p>
                        <p className="text-xs text-gray-500">per day</p>
                      </div>
                    </div>
                    <Button className="w-full">
                      View {carType.name} Cars
                    </Button>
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

