// app/tourism/page.tsx
'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Image from 'next/image'
import { motion } from 'framer-motion'

const destinations = [
  { id: 1, name: 'Lisbon', image: '/images/tourism/lisbon.jpg', rating: 5 },
  { id: 2, name: 'Dubai', image: '/images/tourism/dubai.jpg', rating: 5 },
  { id: 3, name: 'Paris', image: '/images/tourism/paris.jpg', rating: 5 },
  { id: 4, name: 'London', image: '/images/tourism/london.jpg', rating: 5 },
]

export default function TourismPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-white">
        <Image
          src="/images/tourism/hero.jpg"
          alt="Tourism Hero"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Take a trip around the world together
          </h1>
          <p className="text-lg md:text-xl">
            Find awesome flights, hotels, tours, cars, and packages
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/80">
            Discover Now
          </Button>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white shadow-md -mt-10 relative z-20 mx-auto max-w-4xl rounded-2xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input placeholder="Where to?" />
          <Input placeholder="When?" type="date" />
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Travel Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="adventure">Adventure</SelectItem>
              <SelectItem value="romantic">Romantic</SelectItem>
              <SelectItem value="family">Family</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-primary hover:bg-primary/70">Search</Button>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-center text-primary font-semibold">
          World's best tourist destinations
        </h2>
        <h3 className="text-center text-3xl font-bold mt-2">
          Most Popular Adventure
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          {destinations.map((dest) => (
            <motion.div
              key={dest.id}
              whileHover={{ scale: 1.05 }}
              className="rounded-2xl shadow-lg overflow-hidden"
            >
              <Card>
                <Image
                  src={dest.image}
                  alt={dest.name}
                  width={400}
                  height={300}
                  className="object-cover h-60 w-full"
                />
                <CardContent className="p-4">
                  <h4 className="text-lg font-bold">{dest.name}</h4>
                  <div className="flex gap-1 text-yellow-500">
                    {Array.from({
                      length: dest.rating,
                    }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
