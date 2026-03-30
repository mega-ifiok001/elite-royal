'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Star, Clock, Users, Wine, ArrowRight, Utensils, Flame } from 'lucide-react'

export default function DiningPage() {
  const restaurants = [
    {
      name: 'Le Prestige',
      cuisine: 'French Fine Dining',
      description: 'Michelin-starred French cuisine with an extensive wine collection.',
      image: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=400&h=300&fit=crop',
      rating: 5.0,
      reviews: 89,
    },
    {
      name: 'Sakura',
      cuisine: 'Japanese Sushi Bar',
      description: 'Authentic Japanese cuisine prepared by award-winning sushi masters.',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 76,
    },
    {
      name: 'Terra',
      cuisine: 'Mediterranean Garden',
      description: 'Fresh, organic Mediterranean cuisine with views of our gardens.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 102,
    },
    {
      name: 'The Grill House',
      cuisine: 'Premium Steakhouse',
      description: 'Prime cuts of beef aged to perfection with signature sides.',
      image: 'https://images.unsplash.com/photo-1504674900850-858c0c3a0b78?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 134,
    },
  ]

  return (
    <>
      <Navbar />

      <PageHeader
        title="Elite Dine"
        subtitle="Culinary excellence and world-class dining experiences"
        image="https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '#' },
          { label: 'Dining' },
        ]}
      />

      {/* Premium Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-black/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden group shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1504674900850-858c0c3a0b78?w=600&h=400&fit=crop"
                alt="Elite Dine"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gold/20 text-gold-500 text-sm font-semibold">
                  CULINARY EXCELLENCE
                </span>
              </div>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-black leading-tight">
                Gastronomic Mastery
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Experience world-class dining with Michelin-trained chefs, exquisite wine collections, and unforgettable culinary journeys.
              </p>
              <Link
                href="#reserve"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-gold-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Make a Reservation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurants Grid with Glassmorphism */}
      <section className="py-20 bg-gradient-to-b from-transparent via-gold-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="font-serif text-4xl font-bold text-black mb-4">Our Fine Dining Venues</h3>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">Discover our collection of world-class restaurants</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {restaurants.map((restaurant, index) => (
              <div key={index} className="group relative rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl"></div>
                <div className="relative z-10">
                  <div className="relative h-64 overflow-hidden rounded-t-2xl">
                    <Image
                      src={restaurant.image}
                      alt={restaurant.name}
                      fill
                      className="object-cover group-hover:scale-125 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  </div>
                  <div className="p-8 backdrop-blur-sm">
                    <p className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-3">{restaurant.cuisine}</p>
                    <h4 className="font-serif text-2xl font-bold text-black mb-3">{restaurant.name}</h4>
                    <p className="text-gray-700 text-sm mb-6">{restaurant.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">({restaurant.reviews} reviews)</span>
                      </div>
                      <Link href="#reserve" className="text-gold-500 hover:text-gold-600 font-bold text-sm">
                        Reserve →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Options with Glassmorphism */}
      <section id="reserve" className="py-20 bg-gradient-to-r from-black via-black/95 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="font-serif text-4xl font-bold text-center text-white mb-16">Dining Experiences</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Utensils className="w-6 h-6" />, title: 'Fine Dining', description: 'Michelin-caliber cuisine experiences', price: 'From $120/person' },
              { icon: <Wine className="w-6 h-6" />, title: 'Wine Pairings', description: 'Curated selections with every course', price: 'From $80/person' },
              { icon: <Flame className="w-6 h-6" />, title: 'Casual Dining', description: 'Quality cuisine in relaxed settings', price: 'From $45/person' },
              { icon: <Users className="w-6 h-6" />, title: 'Private Banquets', description: 'Tailored menus for special events', price: 'Custom pricing' },
            ].map((option, index) => (
              <div key={index} className="group relative rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-gold-500/20 rounded-xl group-hover:border-gold-500/50 transition-colors"></div>
                <div className="relative z-10 p-6 text-center">
                  <div className="inline-block p-3 rounded-lg bg-gold-500/10 text-gold-400 mb-4">{option.icon}</div>
                  <h3 className="font-bold text-lg text-white mb-2">{option.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">{option.description}</p>
                  <p className="text-gold-400 font-semibold text-sm">{option.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <button className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-gold-500/50 transition-all duration-300 transform hover:scale-105">
              Book Your Table Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
