'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Award, Globe, Users, Sparkles, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        title="About Elite Palace"
        subtitle="Where luxury meets excellence in hospitality"
        image="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
      />

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop"
              alt="Elite Palace History"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl font-bold text-black mb-6">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded in 2010, Elite Palace has been setting the standard for luxury hospitality for over a decade. What began as a vision to create the world's finest hotel has evolved into a world-renowned destination for the most discerning travelers.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our journey is defined by an unwavering commitment to excellence, innovation, and personalized service. Every decision we make is guided by our core belief: that our guests deserve nothing less than perfection.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, Elite Palace stands as a beacon of luxury, attracting celebrities, dignitaries, and discerning travelers from around the globe who seek the pinnacle of hospitality.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          {[
            { label: 'Years of Excellence', value: '14+' },
            { label: 'Luxury Suites', value: '285' },
            { label: 'Staff Members', value: '2,000+' },
            { label: 'Awards Won', value: '47' },
          ].map((stat, index) => (
            <div key={index} className="bg-gold-50 rounded-lg p-8 text-center border border-gold-200">
              <p className="text-4xl font-serif font-bold text-gold-600 mb-2">{stat.value}</p>
              <p className="text-black font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div>
          <h2 className="font-serif text-4xl font-bold text-black text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: 'Excellence',
                description: 'We pursue perfection in every aspect of our service and operations.',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Hospitality',
                description: 'Genuine care and respect for every guest is the heart of our mission.',
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'Sustainability',
                description: 'Protecting our planet while delivering luxury for future generations.',
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: 'Innovation',
                description: 'Constantly evolving to exceed expectations and set new standards.',
              },
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="text-gold-500 flex justify-center mb-4">{value.icon}</div>
                <h3 className="font-bold text-lg text-black mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-center mb-12">
            Our Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Michael Sterling',
                title: 'Founder & CEO',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
              },
              {
                name: 'Victoria Laurent',
                title: 'Chief Operating Officer',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
              },
              {
                name: 'James Chen',
                title: 'Director of Hospitality',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
              },
            ].map((leader, index) => (
              <div key={index} className="text-center">
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-bold text-xl mb-2">{leader.name}</h3>
                <p className="text-gold-500">{leader.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="font-serif text-4xl font-bold text-black text-center mb-12">
          Awards & Recognition
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            'World's Best Hotel - Travel Excellence Awards 2023',
            'Michelin Guide Best Dining - Culinary Distinction 2023',
            'Luxury Brand Award - Hospitality Sector',
            'Sustainability Leader - Green Hotel Awards 2023',
            'Best Spa Resort - Wellness Magazine 2023',
            'Top Employer - Global HR Recognition 2023',
          ].map((award, index) => (
            <div
              key={index}
              className="bg-gold-50 p-6 rounded-lg border border-gold-200 text-center hover:shadow-md transition-shadow"
            >
              <Award className="w-8 h-8 text-gold-600 mx-auto mb-3" />
              <p className="text-black font-semibold">{award}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Experience Elite Palace
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Join us for an unforgettable luxury experience and discover why Elite Palace is the world's premier destination
          </p>
          <Link
            href="/services/suites"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 text-black font-bold rounded hover:bg-gold-400 transition-colors group"
          >
            Book Your Stay
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
