'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { BookingForm } from '@/components/booking-form'
import { FilterPanel } from '@/components/filter-panel'
import { RoomCard } from '@/components/room-card'

const rooms = [
  {
    id: '1',
    title: 'Deluxe Room',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    price: 299,
    rating: 4.8,
    reviews: 156,
    capacity: 2,
    amenities: ['WiFi', 'Air Conditioning', 'Mini Bar', 'Bathrobe', 'Toiletries'],
    category: 'Classic',
  },
  {
    id: '2',
    title: 'Executive Suite',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    price: 499,
    rating: 4.9,
    reviews: 234,
    capacity: 2,
    amenities: ['WiFi', 'Jacuzzi', 'Premium Toiletries', 'Separate Living Area', 'Rooftop Access'],
    category: 'Luxury',
  },
  {
    id: '3',
    title: 'Royal Suite',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    price: 799,
    rating: 5.0,
    reviews: 89,
    capacity: 4,
    amenities: ['Private Pool', 'Concierge', 'Chef Service', 'Spa Access', 'Panoramic Views'],
    category: 'Premium',
  },
  {
    id: '4',
    title: 'Penthouse',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    price: 1299,
    rating: 5.0,
    reviews: 45,
    capacity: 6,
    amenities: ['Full Villa', '24/7 Personal Assistant', 'Private Helipad', 'Wine Cellar', 'Home Theater'],
    category: 'Exclusive',
  },
  {
    id: '5',
    title: 'Standard Room',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    price: 199,
    rating: 4.6,
    reviews: 412,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'Work Desk', 'Private Bath', 'Parking'],
    category: 'Basic',
  },
  {
    id: '6',
    title: 'Family Suite',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop',
    price: 699,
    rating: 4.7,
    reviews: 178,
    capacity: 4,
    amenities: ['Two Bedrooms', 'Game Room', 'Kids Welcome', 'Living Room', 'Full Kitchen'],
    category: 'Family',
  },
]

export default function SuitesPage() {
  const [favorites, setFavorites] = useState<string[]>([])

  const handleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    )
  }

  return (
    <>
      <Navbar />

      {/* Page Header */}
      <PageHeader
        title="Elite Royale Suites"
        subtitle="Experience luxury accommodations designed for the most discerning guests"
        image="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '#' },
          { label: 'Suites' },
        ]}
      />

      {/* Booking Form Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 mb-12">
        <BookingForm />
      </section>

      {/* Filters and Rooms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <FilterPanel />
          </div>

          {/* Room Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="font-serif text-2xl font-bold text-black mb-2">
                Available Rooms & Suites
              </h2>
              <p className="text-gray-600">
                Showing {rooms.length} available options
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  {...room}
                  onFavorite={handleFavorite}
                  isFavorited={favorites.includes(room.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Why Choose Elite Royale Suites?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Premium Comfort',
                description: 'Each suite is furnished with luxury bedding, premium amenities, and state-of-the-art technology.',
              },
              {
                title: 'Impeccable Service',
                description: 'Our dedicated housekeeping and concierge teams are available 24/7 for your needs.',
              },
              {
                title: 'Modern Amenities',
                description: 'Smart climate control, high-speed WiFi, entertainment systems, and spa-inspired bathrooms.',
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-black font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
