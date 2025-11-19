"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen } from "lucide-react"

const articles = [
  {
    title: "10 Hidden Gem Hotels in Southeast Asia",
    category: "Travel Guides",
    readTime: "8 min read",
    image: "/placeholder.svg?height=400&width=600",
    excerpt: "Discover boutique hotels off the beaten path that offer authentic experiences and incredible value.",
  },
  {
    title: "Ultimate Guide to Luxury Safari Lodges",
    category: "Luxury Travel",
    readTime: "12 min read",
    image: "/placeholder.svg?height=400&width=600",
    excerpt: "Experience the wild in style with our curated selection of the world's finest safari accommodations.",
  },
  {
    title: "Best Family-Friendly Resorts for 2024",
    category: "Family Travel",
    readTime: "10 min read",
    image: "/placeholder.svg?height=400&width=600",
    excerpt: "Find the perfect resort where both kids and adults can have the vacation of their dreams.",
  },
  {
    title: "Romantic Getaways: Top 15 Couples Retreats",
    category: "Romance",
    readTime: "15 min read",
    image: "/placeholder.svg?height=400&width=600",
    excerpt: "Rekindle the romance at these intimate hotels perfect for couples and honeymooners.",
  },
  {
    title: "Eco-Friendly Hotels Leading Sustainability",
    category: "Sustainable Travel",
    readTime: "9 min read",
    image: "/placeholder.svg?height=400&width=600",
    excerpt: "Stay green with these environmentally conscious hotels making a positive impact.",
  },
  {
    title: "Digital Nomad's Guide to Hotel Living",
    category: "Work & Travel",
    readTime: "11 min read",
    image: "/placeholder.svg?height=400&width=600",
    excerpt: "The best hotels for remote workers with excellent WiFi, workspaces, and long-stay deals.",
  },
]

export function TravelInspiration() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Travel Inspiration</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Expert guides, tips, and stories to help you plan your perfect hotel stay
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-0"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{article.readTime}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="group-hover:text-primary group-hover:translate-x-1 transition-all"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="text-lg bg-transparent">
            Explore All Articles
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
