'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Gift, Star, Zap, Crown, ArrowRight } from 'lucide-react'

export default function LoyaltyPage() {
  const tiers = [
    {
      name: 'Silver',
      description: 'Entry-level membership for our valued guests',
      benefits: [
        '5% discount on room rates',
        '10% off dining',
        'Free WiFi in all areas',
        'Late checkout (until 2 PM)',
        'Welcome amenity',
      ],
      icon: <Star className="w-8 h-8" />,
      color: 'bg-gray-50 border-gray-200',
    },
    {
      name: 'Gold',
      description: 'Enhanced benefits for frequent travelers',
      benefits: [
        '15% discount on room rates',
        '20% off dining & spa',
        'Priority reservations',
        'Free room upgrade (subject to availability)',
        'Complimentary breakfast',
        'Exclusive events access',
      ],
      icon: <Gift className="w-8 h-8" />,
      color: 'bg-gold-50 border-gold-300',
    },
    {
      name: 'Platinum',
      description: 'Premium tier for our most loyal guests',
      benefits: [
        '25% discount on room rates',
        '30% off dining & spa',
        'Guaranteed room upgrade',
        'Complimentary breakfast & dinner',
        '24/7 concierge service',
        'Free parking',
        'Exclusive lounge access',
      ],
      icon: <Crown className="w-8 h-8" />,
      color: 'bg-blue-50 border-blue-200',
    },
  ]

  const rewards = [
    { points: 100, reward: 'Free night at selected rooms' },
    { points: 75, reward: '$50 dining credit' },
    { points: 50, reward: '$30 spa treatment' },
    { points: 25, reward: 'Room upgrade voucher' },
  ]

  return (
    <>
      <Navbar />

      <PageHeader
        title="Elite Rewards"
        subtitle="Our premium loyalty program designed to reward our most valued guests"
        image="https://images.unsplash.com/photo-1543269865-cbdf26405b4a?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Loyalty Program' },
        ]}
      />

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl font-bold text-black text-center mb-12">
          How Elite Rewards Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              step: 1,
              title: 'Join Free',
              description: 'Sign up for Elite Rewards and start earning points immediately',
            },
            {
              step: 2,
              title: 'Earn Points',
              description: 'Earn 1 point per dollar spent on rooms, dining, and services',
            },
            {
              step: 3,
              title: 'Level Up',
              description: 'Advance through tiers (Silver → Gold → Platinum) with each stay',
            },
            {
              step: 4,
              title: 'Redeem Rewards',
              description: 'Redeem points for free nights, upgrades, dining credits, and more',
            },
          ].map((item) => (
            <div key={item.step} className="relative">
              <div className="bg-gold-50 rounded-lg p-6 border border-gold-200 text-center h-full">
                <div className="w-12 h-12 bg-black text-gold-500 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg text-black mb-2">{item.title}</h3>
                <p className="text-gray-700 text-sm">{item.description}</p>
              </div>
              {item.step < 4 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 text-gold-500">
                  <ArrowRight className="w-6 h-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Membership Tiers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-lg p-8 border transition-transform hover:scale-105 ${tier.color}`}
              >
                <div className="text-gold-500 mb-4">{tier.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-black mb-2">
                  {tier.name}
                </h3>
                <p className="text-gray-700 text-sm mb-6">{tier.description}</p>
                <div className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Zap className="w-4 h-4 text-gold-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full bg-black text-gold-500 font-bold py-3 rounded hover:bg-gold-500 hover:text-black transition-colors">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="font-serif text-3xl font-bold text-black text-center mb-12">
          Redeem Your Points
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rewards.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-6 p-6 border border-gold-200 rounded-lg hover:bg-gold-50 transition-colors"
            >
              <div className="w-20 h-20 bg-black text-gold-500 rounded flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-2xl">{item.points}</span>
              </div>
              <div className="flex-1">
                <p className="text-black font-semibold mb-1">Points Required</p>
                <p className="text-gray-700">{item.reward}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="bg-gold-50 py-20 rounded-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-black text-center mb-12">
            Exclusive Member Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Birthday Bonus',
                description: 'Receive 100 bonus points during your birthday month',
              },
              {
                title: 'Anniversary Rewards',
                description: 'Special benefits on the anniversary of your membership',
              },
              {
                title: 'Referral Program',
                description: 'Earn 200 points for every friend you refer who joins',
              },
              {
                title: 'Exclusive Events',
                description: 'Invitations to members-only galas and experiences',
              },
              {
                title: 'Travel Packages',
                description: 'Curated travel packages with bonus point redemptions',
              },
              {
                title: 'Partner Benefits',
                description: 'Earn points at our luxury partner hotels worldwide',
              },
            ].map((benefit, index) => (
              <div key={index} className="bg-white rounded-lg p-6 border border-gold-200">
                <h3 className="font-bold text-lg text-black mb-2">{benefit.title}</h3>
                <p className="text-gray-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-serif text-3xl font-bold text-black mb-4">
          Ready to Join Elite Rewards?
        </h2>
        <p className="text-gray-700 text-lg mb-8">
          Sign up today and start earning points on your first stay
        </p>
        <Link
          href="/auth/signup"
          className="inline-flex items-center gap-2 px-8 py-4 bg-black text-gold-500 font-bold rounded hover:bg-gold-500 hover:text-black transition-colors group"
        >
          Create Your Account
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>

      <Footer />
    </>
  )
}
