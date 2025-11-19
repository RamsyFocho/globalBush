"use client"

import { Card } from "@/components/ui/card"
import {
  Wifi,
  Coffee,
  Waves,
  Dumbbell,
  Car,
  UtensilsCrossed,
  Sparkles,
  Wind,
  Dog,
  Baby,
  Accessibility,
  Cigarette,
} from "lucide-react"

const amenities = [
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "High-speed internet in all rooms",
    count: "45,230 hotels",
  },
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "Indoor and outdoor pools",
    count: "28,450 hotels",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description: "On-site dining options",
    count: "38,920 hotels",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "24/7 gym access",
    count: "32,150 hotels",
  },
  {
    icon: Car,
    title: "Free Parking",
    description: "Complimentary parking",
    count: "41,780 hotels",
  },
  {
    icon: Sparkles,
    title: "Spa Services",
    description: "Wellness and relaxation",
    count: "15,640 hotels",
  },
  {
    icon: Wind,
    title: "Air Conditioning",
    description: "Climate control",
    count: "52,890 hotels",
  },
  {
    icon: Coffee,
    title: "Breakfast Included",
    description: "Complimentary breakfast",
    count: "36,470 hotels",
  },
  {
    icon: Dog,
    title: "Pet Friendly",
    description: "Pets welcome",
    count: "12,350 hotels",
  },
  {
    icon: Baby,
    title: "Family Friendly",
    description: "Kids activities and amenities",
    count: "24,680 hotels",
  },
  {
    icon: Accessibility,
    title: "Accessible",
    description: "Wheelchair accessible",
    count: "29,540 hotels",
  },
  {
    icon: Cigarette,
    title: "Non-Smoking",
    description: "Smoke-free rooms",
    count: "48,920 hotels",
  },
]

export function PopularAmenities() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Popular Amenities</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Filter hotels by the amenities that matter most to you
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon
            return (
              <Card
                key={index}
                className="group p-6 hover:shadow-lg hover:border-primary transition-all duration-300 cursor-pointer text-center border-2"
              >
                <div className="flex flex-col items-center">
                  <div className="bg-blue-50 p-4 rounded-full mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{amenity.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{amenity.description}</p>
                  <p className="text-xs text-gray-500">{amenity.count}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
