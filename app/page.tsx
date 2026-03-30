'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ServiceCard } from '@/components/service-card'
import { ReviewCard } from '@/components/review-card'
import { ArrowRight, Sparkles, Crown, UtensilsCrossed, Dumbbell, Droplet, Sparkle } from 'lucide-react'

export default function HomePage() {
  const services = [
    {
      title: 'Elite Royale Suites',
      description: 'Indulge in meticulously crafted luxury suites with signature amenities and sweeping panoramic views.',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop&q=80',
      icon: <Crown className="w-9 h-9" />,
      href: '/services/suites',
      highlight: 'From $599/night',
    },
    {
      title: 'Elite Signature Dining',
      description: 'Savor exquisite cuisine prepared by award-winning chefs in an atmosphere of refined elegance.',
      image: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=800&h=500&fit=crop&q=80',
      icon: <UtensilsCrossed className="w-9 h-9" />,
      href: '/services/dining',
      highlight: 'Michelin-inspired',
    },
    {
      title: 'Elite Fitness & Arena',
      description: 'Stay in peak condition with cutting-edge equipment, expert trainers, and premium wellness spaces.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop&q=80',
      icon: <Dumbbell className="w-9 h-9" />,
      href: '/services/gym',
      highlight: '24/7 Access',
    },
    {
      title: 'Elite Infinity Pool',
      description: 'Unwind in temperature-controlled infinity pools with breathtaking vistas and full spa integration.',
      image: 'https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=800&h=500&fit=crop&q=80',
      icon: <Droplet className="w-9 h-9" />,
      href: '/services/pool',
      highlight: 'Rooftop Views',
    },
    {
      title: 'Elite Events & Venues',
      description: 'Create unforgettable moments in our sophisticated spaces, customized for events of any scale.',
      image: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=800&h=500&fit=crop&q=80',
      icon: <Sparkle className="w-9 h-9" />,
      href: '/services/events',
      highlight: 'Up to 500+ guests',
    },
  ]

  const reviews = [
    {
      author: 'Sarah Mitchell',
      rating: 5,
      text: 'An absolutely flawless experience. Every detail was executed with perfection — we’re already planning our return.',
      date: '2 months ago',
      verified: true,
    },
    {
      author: 'James Richardson',
      rating: 5,
      text: 'The pinnacle of luxury. Spacious suites, exceptional dining, and genuinely attentive staff.',
      date: '1 month ago',
      verified: true,
    },
    {
      author: 'Emma Watson',
      rating: 5,
      text: 'Redefines elite hospitality. From arrival to departure — seamless, elegant, unforgettable.',
      date: '3 weeks ago',
      verified: true,
    },
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section – with slow zoom background + animated text */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&h=1080&fit=crop&q=80&auto=format"
            alt="Elite Palace Grand Entrance"
            fill
            className="object-cover animate-slow-zoom"
            priority
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/45 to-transparent" />

        {/* Content with staggered entrance animations */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <div
            className="inline-flex items-center gap-3 mb-6 opacity-0 animate-fade-slide-up"
            style={{ animationDelay: '0.4s' }}
          >
            {/* <Sparkles className="w-7 h-7 text-amber-400" /> */}
            <span className="uppercase tracking-[0.3em] font-medium text-amber-300 text-sm">
              Luxury Redefined
            </span>
            {/* <Sparkles className="w-7 h-7 text-amber-400" /> */}
          </div>

          <h1
            className="font-serif text-3xl sm:text-7xl md:text-8xl font-semibold leading-tight tracking-tight mb-4 opacity-0 animate-fade-slide-up"
            style={{ animationDelay: '0.7s' }}
          >
            Elite Palace
          </h1>

          <p
            className="text-xl sm:text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-5 leading-relaxed opacity-0 animate-fade-slide-up"
            style={{ animationDelay: '1.0s' }}
          >
            Where timeless elegance meets unparalleled sophistication.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-5 justify-center opacity-0 animate-fade-slide-up"
            style={{ animationDelay: '1.3s' }}
          >
            <Link
              href="/services/suites"
              className="group inline-flex items-center justify-center gap-3 px-10 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 min-w-[220px]"
            >
              Reserve Your Stay
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
            </Link>

            <Link
              href="/gallery"
              className="group inline-flex items-center justify-center gap-3 px-10 py-2 border-2 border-amber-500 text-amber-300 hover:bg-amber-500/10 hover:text-amber-200 font-semibold text-lg rounded-xl transition-all duration-300 min-w-[220px]"
            >
              View Gallery
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce ! mt-5">
          <div className="w-8 h-12 border-2 border-amber-400 rounded-full flex items-center justify-center">
            <div className="w-1.5 h-3 bg-amber-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="font-serif text-5xl md:text-6xl font-semibold text-gray-900 mb-5">Signature Experiences</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Curated amenities and services crafted for the most discerning clientele
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {services.map((service) => (
              <ServiceCard key={service.href} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-950 text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=900&fit=crop&q=80"
                alt="Elite Palace Interior"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-10">Why Elite Palace?</h2>

              <div className="space-y-10">
                {[
                  { title: 'Timeless Elegance', desc: 'Every element thoughtfully designed for supreme comfort and refinement.' },
                  { title: 'Impeccable Service', desc: 'Discerning staff delivering anticipatory, personalized hospitality.' },
                  { title: 'Unrivaled Location', desc: 'Perfectly positioned with effortless access to culture and nature.' },
                  { title: 'Curated Excellence', desc: 'World-class facilities tailored for the modern luxury traveler.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-xl bg-amber-600 flex items-center justify-center">
                        <Sparkles className="w-40 h-4" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                      <p className="text-gray-300 text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="mt-12 inline-flex items-center gap-3 text-amber-500 hover:text-amber-400 font-semibold text-lg group"
              >
                Discover Our Story
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="font-serif text-5xl md:text-6xl font-semibold text-gray-900 mb-5">Guest Reflections</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experiences shared by those who have stayed with us
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1571896349842-b08d4ca1bbb1?w=1920&h=1080&fit=crop&q=80"
          alt="Luxury Awaits"
          fill
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="font-serif text-5xl md:text-7xl font-semibold mb-8">
            Your Luxury Journey Begins
          </h2>
          <p className="text-2xl md:text-3xl text-gray-200 mb-12 max-w-3xl mx-auto">
            Reserve your place in timeless elegance and unparalleled comfort.
          </p>

          <Link
            href="/auth/signup"
            className="group inline-flex items-center gap-4 px-12 py-6 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xl rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300"
          >
            Begin Your Stay
            <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}