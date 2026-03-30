'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Users, Music, Gift, Zap, ArrowRight, CheckCircle, Sparkles } from 'lucide-react'

export default function EventsPage() {
  const venues = [
    {
      name: 'Grand Ballroom',
      capacity: 500,
      description: 'Elegant ballroom with crystal chandeliers and state-of-the-art AV systems.',
      image: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=400&h=300&fit=crop',
    },
    {
      name: 'Terrace Pavilion',
      capacity: 300,
      description: 'Open-air venue with panoramic views, perfect for cocktail receptions.',
      image: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=400&h=300&fit=crop',
    },
    {
      name: 'Crystal Suites',
      capacity: 150,
      description: 'Intimate banquet rooms ideal for private dinners and executive meetings.',
      image: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=400&h=300&fit=crop',
    },
    {
      name: 'Garden Room',
      capacity: 200,
      description: 'Botanical garden venue with natural lighting and elegant ambiance.',
      image: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=400&h=300&fit=crop',
    },
  ]

  const eventTypes = [
    { icon: <Music className="w-8 h-8" />, title: 'Weddings', description: 'Fairy-tale weddings with personalized planning', price: 'From $15,000' },
    { icon: <Zap className="w-8 h-8" />, title: 'Corporate Events', description: 'Conferences, launches, and executive gatherings', price: 'From $8,000' },
    { icon: <Gift className="w-8 h-8" />, title: 'Celebrations', description: 'Birthdays, anniversaries, milestones', price: 'From $5,000' },
    { icon: <Users className="w-8 h-8" />, title: 'Galas', description: 'Upscale charity events and formal dinners', price: 'From $12,000' },
    { icon: <Music className="w-8 h-8" />, title: 'Concerts', description: 'Live performances and entertainment', price: 'Custom pricing' },
    { icon: <Zap className="w-8 h-8" />, title: 'Trade Shows', description: 'Exhibition spaces with full support', price: 'Custom pricing' },
  ]

  return (
    <>
      <Navbar />

      <PageHeader
        title="Elite Events"
        subtitle="World-class venues and comprehensive event planning services"
        image="https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '#' },
          { label: 'Events' },
        ]}
      />

      {/* Premium Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/10 via-transparent to-gold/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gold/20 text-purple-600 text-sm font-semibold">
                  EVENT EXCELLENCE
                </span>
              </div>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-black leading-tight">
                Unforgettable Moments
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Transform your vision into reality with Elite Palace. Premium venues, expert planning, and flawless execution for your perfect event.
              </p>
              <Link
                href="#pricing"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Book Your Event Space
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden group shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=600&h=400&fit=crop"
                alt="Events"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Venues Grid with Glassmorphism */}
      <section className="py-20 bg-gradient-to-b from-transparent via-purple-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="font-serif text-4xl font-bold text-black mb-4">Premium Event Venues</h3>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">Choose from our world-class event spaces</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {venues.map((venue, index) => (
              <div key={index} className="group relative rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl"></div>
                <div className="relative z-10">
                  <div className="relative h-56 overflow-hidden rounded-t-2xl">
                    <Image
                      src={venue.image}
                      alt={venue.name}
                      fill
                      className="object-cover group-hover:scale-125 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  </div>
                  <div className="p-8 backdrop-blur-sm">
                    <h4 className="font-serif text-2xl font-bold text-black mb-3">{venue.name}</h4>
                    <div className="flex items-center gap-2 mb-4 text-purple-600 font-semibold">
                      <Users className="w-5 h-5" />
                      Up to {venue.capacity} guests
                    </div>
                    <p className="text-gray-700">{venue.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types with Glassmorphism */}
      <section id="pricing" className="py-20 bg-gradient-to-r from-black via-black/95 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="font-serif text-4xl font-bold text-center text-white mb-16">Event Types & Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventTypes.map((eventType, index) => (
              <div key={index} className="group relative rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-gold-500/20 rounded-xl group-hover:border-gold-500/50 transition-colors"></div>
                <div className="relative z-10 p-6">
                  <div className="inline-block p-3 rounded-lg bg-purple-500/10 text-purple-400 mb-4">{eventType.icon}</div>
                  <h3 className="font-bold text-lg text-white mb-2">{eventType.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">{eventType.description}</p>
                  <p className="text-gold-400 font-semibold text-sm">{eventType.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-center text-black mb-16">
            Comprehensive Event Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Full Event Planning & Coordination',
              'Custom Catering & Bar Services',
              'Professional Event Staff',
              'Audio/Visual & Lighting Design',
              'Floral Arrangements & Decoration',
              'Guest Accommodation Packages',
              'Transportation Services',
              'Security & Crowd Management',
              'Wedding Planning Services',
              'Corporate Event Management',
              'Photography & Videography',
              'Post-Event Cleanup & Logistics',
            ].map((service, index) => (
              <div
                key={index}
                className="group relative rounded-lg overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-gold-200/30 group-hover:border-gold-500/30 transition-colors rounded-lg"></div>
                <div className="relative z-10 flex items-center gap-4 p-5">
                  <CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span className="text-black font-medium">{service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Glassmorphism */}
      <section className="relative py-16 overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-gold-500/20 blur-xl"></div>
        <div className="absolute inset-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-6">
            <Sparkles className="w-12 h-12 text-gold-500 mx-auto" />
          </div>
          <h2 className="font-serif text-4xl font-bold text-black mb-4">
            Make Your Vision Reality
          </h2>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed">
            Our expert event planning team will handle every detail to create an unforgettable experience for you and your guests.
          </p>
          <button className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105">
            Request Event Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      <Footer />
    </>
  )
}
