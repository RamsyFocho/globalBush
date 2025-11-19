"use client"

import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const reviews = [
  {
    name: "Sarah Johnson",
    location: "New York, USA",
    hotel: "Four Seasons Bali",
    rating: 5,
    date: "March 2024",
    review:
      "Absolutely stunning resort! The staff went above and beyond to make our honeymoon unforgettable. The private villa with infinity pool was breathtaking. Every detail was perfect.",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Michael Chen",
    location: "Singapore",
    hotel: "The Ritz-Carlton Dubai",
    rating: 5,
    date: "February 2024",
    review:
      "Exceptional luxury and service. The beachfront location is unbeatable, and the restaurants are world-class. The concierge team made our family vacation seamless and memorable.",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Emma Williams",
    location: "London, UK",
    hotel: "Aman Tokyo",
    rating: 5,
    date: "January 2024",
    review:
      "A serene oasis in the heart of Tokyo. The minimalist design, impeccable service, and attention to detail made this the best hotel experience I've ever had. Worth every penny!",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "David Martinez",
    location: "Barcelona, Spain",
    hotel: "Soneva Jani Maldives",
    rating: 5,
    date: "December 2023",
    review:
      "Paradise on Earth! The overwater villa with a slide into the ocean was a dream come true. Incredible food, amazing staff, and the most beautiful sunsets we've ever seen.",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Lisa Anderson",
    location: "Sydney, Australia",
    hotel: "Belmond Hotel Caruso",
    rating: 5,
    date: "November 2023",
    review:
      "The Amalfi Coast views from this hotel are simply magical. The historic property is beautifully maintained, and the infinity pool overlooking the Mediterranean is unforgettable.",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "James Taylor",
    location: "Toronto, Canada",
    hotel: "Shangri-La Tokyo",
    rating: 5,
    date: "October 2023",
    review:
      "Perfect blend of modern luxury and Japanese hospitality. The rooms are spacious, the views spectacular, and the location couldn't be better for exploring Tokyo.",
    avatar: "/placeholder.svg?height=100&width=100",
  },
]

export function GuestReviews() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">What Our Guests Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Real reviews from travelers who've experienced these amazing hotels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 border-0 relative">
              <Quote className="absolute top-4 right-4 h-12 w-12 text-blue-100" />
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                  <AvatarFallback>
                    {review.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold">{review.name}</h4>
                  <p className="text-sm text-gray-600">{review.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">{review.review}</p>

              <div className="pt-4 border-t">
                <p className="text-sm font-semibold text-primary mb-1">{review.hotel}</p>
                <p className="text-xs text-gray-500">{review.date}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-8 bg-blue-50 rounded-2xl px-8 py-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-1">4.8/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="h-12 w-px bg-gray-300" />
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-1">2.5M+</div>
              <div className="text-sm text-gray-600">Verified Reviews</div>
            </div>
            <div className="h-12 w-px bg-gray-300" />
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-1">98%</div>
              <div className="text-sm text-gray-600">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
