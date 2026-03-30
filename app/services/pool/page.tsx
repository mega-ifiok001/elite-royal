'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Waves, Umbrella, Wine, Sparkles, ArrowRight, CheckCircle, Sun } from 'lucide-react'

export default function PoolPage() {
  const pools = [
    {
      name: 'Main Infinity Pool',
      description: 'Stunning infinity pool with panoramic city views, heated to perfection.',
      features: ['Temperature Controlled', 'Panoramic Views', 'Underwater Lighting'],
      image: 'https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=400&h=300&fit=crop',
    },
    {
      name: 'Olympic Lap Pool',
      description: 'Professional-grade swimming pool for serious swimmers and training.',
      features: ['Olympic Size', 'Professional Lane Markers', 'Pool Coach Available'],
      image: 'https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=400&h=300&fit=crop',
    },
    {
      name: 'Jacuzzi & Hot Tub',
      description: 'Luxury hydrotherapy pools with therapeutic jets and ambient lighting.',
      features: ['Therapeutic Jets', 'Temperature Control', 'Privacy Areas'],
      image: 'https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=400&h=300&fit=crop',
    },
    {
      name: 'Children\'s Pool',
      description: 'Safe, shallow pool designed specifically for children with supervision.',
      features: ['Shallow Water', 'Water Play Area', 'Safety Supervision'],
      image: 'https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=400&h=300&fit=crop',
    },
  ]

  return (
    <>
      <Navbar />

      <PageHeader
        title="Elite Pool"
        subtitle="Luxury aquatic experiences with world-class facilities and services"
        image="https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '#' },
          { label: 'Pool' },
        ]}
      />

      {/* Premium Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/10 via-transparent to-gold/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gold/20 text-blue-600 text-sm font-semibold">
                  AQUATIC LUXURY
                </span>
              </div>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-black leading-tight">
                Immerse in Paradise
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Register for exclusive access to our world-class aquatic facilities with premium amenities and professional services.
              </p>
              <Link
                href="#register"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Register for Pool Access
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden group shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=600&h=400&fit=crop"
                alt="Elite Pool"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Pools Grid with Glassmorphism */}
      <section className="py-20 bg-gradient-to-b from-transparent via-blue-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="font-serif text-4xl font-bold text-black mb-4">Our Premium Pools</h3>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">Discover our collection of world-class aquatic facilities</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pools.map((pool, index) => (
              <div key={index} className="group relative rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl"></div>
                <div className="relative z-10">
                  <div className="relative h-56 overflow-hidden rounded-t-2xl">
                    <Image
                      src={pool.image}
                      alt={pool.name}
                      fill
                      className="object-cover group-hover:scale-125 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  </div>
                  <div className="p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 rounded-lg bg-blue-500/20 text-blue-600"><Waves className="w-6 h-6" /></div>
                      <h4 className="font-serif text-2xl font-bold text-black">{pool.name}</h4>
                    </div>
                    <p className="text-gray-700 text-sm mb-6">{pool.description}</p>
                    <div className="space-y-3 pt-4 border-t border-white/20">
                      {pool.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-gold-500 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section with Glassmorphism */}
      <section id="register" className="py-20 bg-gradient-to-r from-black via-black/95 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="font-serif text-4xl font-bold text-center text-white mb-16">Amenities & Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Umbrella className="w-6 h-6" />, title: 'Private Cabanas', description: 'Exclusive lounging with personalized service' },
              { icon: <Wine className="w-6 h-6" />, title: 'Poolside Bar', description: 'Premium beverages and refreshments' },
              { icon: <Sparkles className="w-6 h-6" />, title: 'Spa Services', description: 'Poolside massages and treatments' },
              { icon: <Waves className="w-6 h-6" />, title: 'Water Sports', description: 'Swimming lessons and aquatic activities' },
            ].map((amenity, index) => (
              <div key={index} className="group relative rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-blue-500/20 rounded-xl group-hover:border-blue-500/50 transition-colors"></div>
                <div className="relative z-10 p-6 text-center">
                  <div className="inline-block p-3 rounded-lg bg-blue-500/10 text-blue-400 mb-4">{amenity.icon}</div>
                  <h3 className="font-bold text-lg text-white mb-2">{amenity.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{amenity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-black mb-4">Pool Membership Plans</h2>
            <p className="text-gray-700 text-lg">Choose your perfect aquatic experience</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Daily Pass', price: '$45', features: ['Full day access', 'All pools', 'Locker rental', 'Towel service'] },
              { name: 'Monthly Pass', price: '$299', features: ['Unlimited access', 'All pools & facilities', 'Cabana discount', 'Guest passes'] },
              { name: 'Annual Pass', price: '$2,999', features: ['365-day access', 'VIP priority', 'Monthly cabana credit', '4 guest passes/month'] },
            ].map((plan, index) => (
              <div key={index} className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${index === 1 ? 'md:scale-105' : ''} hover:shadow-2xl`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-xl border border-white/30 rounded-2xl"></div>
                {index === 1 && <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>}
                <div className="relative z-10 p-8">
                  {index === 1 && <div className="text-center mb-4"><span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-600 text-xs font-bold">MOST POPULAR</span></div>}
                  <h3 className="font-serif text-2xl font-bold text-black text-center mb-2">{plan.name}</h3>
                  <div className="text-center mb-6">
                    <span className="font-serif text-5xl font-bold text-blue-600">{plan.price}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-gray-700">
                        <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 px-4 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 ${
                    index === 1
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-xl hover:shadow-blue-500/50'
                      : 'bg-black/5 text-black border border-black/10 hover:bg-black/10'
                  }`}>
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Safety */}
      <section className="py-16 bg-gold-50/50 rounded-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-black text-center mb-12">Hours & Safety</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-bold text-lg text-black mb-6 flex items-center gap-2"><Sun className="text-gold-500" /> Operating Hours</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex justify-between"><span>Main Pool:</span><span className="font-semibold">6:00 AM - 10:00 PM</span></li>
                <li className="flex justify-between"><span>Lap Pool:</span><span className="font-semibold">6:00 AM - 9:00 PM</span></li>
                <li className="flex justify-between"><span>Hot Tubs:</span><span className="font-semibold">24/7</span></li>
                <li className="flex justify-between"><span>Children's Pool:</span><span className="font-semibold">8:00 AM - 6:00 PM</span></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg text-black mb-6 flex items-center gap-2"><CheckCircle className="text-gold-500" /> Safety Standards</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0" /> Professional lifeguards on duty</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0" /> First aid & AED available</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0" /> Non-swimmers welcome with supervision</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0" /> Complete safety equipment provided</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
