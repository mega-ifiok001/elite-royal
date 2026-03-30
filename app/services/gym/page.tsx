'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Dumbbell, Heart, Zap, Trophy, ArrowRight, CheckCircle, Flame } from 'lucide-react'

export default function GymPage() {
  const facilities = [
    {
      name: 'Cardiovascular Center',
      description: 'State-of-the-art treadmills, stationary bikes, rowing machines, and ellipticals.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
      icon: <Zap className="w-8 h-8" />,
    },
    {
      name: 'Weight Training Zone',
      description: 'Complete selection of free weights, dumbbells, and resistance machines.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
      icon: <Dumbbell className="w-8 h-8" />,
    },
    {
      name: 'Functional Training Area',
      description: 'Modern equipment for HIIT, CrossFit, and functional fitness movements.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
      icon: <Trophy className="w-8 h-8" />,
    },
    {
      name: 'Wellness & Recovery',
      description: 'Sauna, steam room, ice bath, massage therapy, and physiotherapy services.',
      image: 'https://images.unsplash.com/photo-1544367567-0d6fcffe7fb1?w=400&h=300&fit=crop',
      icon: <Heart className="w-8 h-8" />,
    },
  ]

  const membershipTiers = [
    { name: 'Monthly Pass', price: '$299', features: ['30-day access', 'All facilities', 'Basic classes'] },
    { name: 'Quarterly Pass', price: '$799', features: ['90-day access', 'All facilities', 'All classes', 'Personal trainer'] },
    { name: 'Annual Pass', price: '$2,499', features: ['365-day access', 'All facilities', 'Unlimited classes', 'Monthly trainer sessions', 'Priority booking'] },
  ]

  return (
    <>
      <Navbar />

      <PageHeader
        title="Elite Gym & Sports Arena"
        subtitle="Premier fitness facilities with expert training and holistic wellness services"
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '#' },
          { label: 'Gym & Sports' },
        ]}
      />

      {/* Premium Hero Section with Glassmorphism */}
      <section className="relative min-h-96 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/5 via-transparent to-gold/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gold/20 text-gold-500 text-sm font-semibold">
                  FITNESS EXCELLENCE
                </span>
              </div>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-black leading-tight">
                Achieve Your Peak Performance
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Elevate your fitness journey with our state-of-the-art facilities, certified trainers, and personalized wellness programs designed for champions.
              </p>
              <div className="pt-4">
                <Link
                  href="#register"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-gold-500/50 transition-all duration-300 transform hover:scale-105"
                >
                  Register for Membership
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop"
                alt="Gym Facility"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Grid with Glassmorphism */}
      <section className="py-20 bg-gradient-to-b from-transparent via-gold-50/30 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="font-serif text-4xl font-bold text-black mb-4">World-Class Facilities</h3>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">Discover our premium training spaces engineered for excellence</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl"></div>
                <div className="relative z-10 overflow-hidden">
                  <div className="relative h-56 overflow-hidden rounded-t-2xl">
                    <Image
                      src={facility.image}
                      alt={facility.name}
                      fill
                      className="object-cover group-hover:scale-125 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  </div>
                  <div className="p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-gold-500/20 to-gold-600/10 text-gold-600">{facility.icon}</div>
                      <h4 className="font-serif text-2xl font-bold text-black">{facility.name}</h4>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{facility.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers with Premium Glassmorphism */}
      <section id="register" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-black mb-4">Membership Plans</h2>
            <p className="text-gray-700 text-lg">Choose the perfect membership to start your transformation</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipTiers.map((tier, index) => (
              <div key={index} className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${index === 1 ? 'md:scale-105' : ''} hover:shadow-2xl`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-xl border border-white/30 rounded-2xl"></div>
                {index === 1 && <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 to-gold-600"></div>}
                <div className="relative z-10 p-8">
                  {index === 1 && <div className="text-center mb-4"><span className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-600 text-xs font-bold">MOST POPULAR</span></div>}
                  <h3 className="font-serif text-2xl font-bold text-black text-center mb-2">{tier.name}</h3>
                  <div className="text-center mb-6">
                    <span className="font-serif text-5xl font-bold text-gold-600">{tier.price}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-gray-700">
                        <CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 px-4 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 ${
                    index === 1
                      ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black hover:shadow-xl hover:shadow-gold-500/50'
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

      {/* Services Section with Glassmorphism */}
      <section className="py-20 bg-gradient-to-r from-black via-black/95 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="font-serif text-4xl font-bold text-center text-white mb-16">
            Premium Services & Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Flame className="w-6 h-6" />, title: 'Personal Training', description: 'Certified trainers craft your custom fitness journey' },
              { icon: <Trophy className="w-6 h-6" />, title: 'Group Classes', description: 'Yoga, Pilates, HIIT, Spin with expert instructors' },
              { icon: <Heart className="w-6 h-6" />, title: 'Nutrition Consultation', description: 'Sports nutritionists optimize your diet' },
              { icon: <Zap className="w-6 h-6" />, title: 'Sports Medicine', description: 'Recovery services and physical rehabilitation' },
              { icon: <Dumbbell className="w-6 h-6" />, title: 'Wellness Coaching', description: 'Holistic fitness and mental wellness programs' },
              { icon: <Trophy className="w-6 h-6" />, title: 'Athletic Performance', description: 'Advanced training for competitive athletes' },
            ].map((service, index) => (
              <div key={index} className="group relative rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-gold-500/20 rounded-xl group-hover:border-gold-500/50 transition-colors"></div>
                <div className="relative z-10 p-6 text-center">
                  <div className="inline-block p-3 rounded-lg bg-gold-500/10 text-gold-400 mb-4">{service.icon}</div>
                  <h3 className="font-bold text-lg text-white mb-2">{service.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
