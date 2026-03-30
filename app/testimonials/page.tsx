'use client'

import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { ReviewCard } from '@/components/review-card'
import { Star } from 'lucide-react'

export default function TestimonialsPage() {
  const testimonials = [
    {
      author: 'Sarah Mitchell',
      rating: 5,
      text: 'Elite Palace exceeded all expectations. The service was impeccable, the facilities are world-class, and every detail was perfected. We will definitely return for our anniversary next year.',
      date: '2 months ago',
      verified: true,
    },
    {
      author: 'James Richardson',
      rating: 5,
      text: 'Outstanding luxury experience. The suites are incredibly spacious and elegant. The dining was exceptional and the staff went above and beyond. Highly recommend for business travel.',
      date: '1 month ago',
      verified: true,
    },
    {
      author: 'Emma Watson',
      rating: 5,
      text: 'Truly the definition of elite. From the moment we arrived to the moment we left, everything was perfect. The concierge team helped us plan an unforgettable day. Worth every penny.',
      date: '3 weeks ago',
      verified: true,
    },
    {
      author: 'David Chen',
      rating: 5,
      text: 'We hosted our corporate event here and it was flawless. The event team was professional, the venues stunning, and the catering exceptional. Our clients were thoroughly impressed.',
      date: '2 weeks ago',
      verified: true,
    },
    {
      author: 'Victoria Laurent',
      rating: 5,
      text: 'The spa and wellness facilities are absolutely incredible. The staff is knowledgeable and caring. I felt rejuvenated after my stay. Will definitely book again for my next retreat.',
      date: '1 week ago',
      verified: true,
    },
    {
      author: 'Michael Sterling',
      rating: 5,
      text: 'Elite Palace is the gold standard for luxury hospitality. The attention to detail is remarkable. Every aspect of my stay was carefully orchestrated to perfection.',
      date: '5 days ago',
      verified: true,
    },
    {
      author: 'Lisa Anderson',
      rating: 5,
      text: 'What an amazing experience! The rooms are beautiful, the food is delicious, and the staff is incredibly friendly. It felt like a home away from home. Highly recommended!',
      date: '3 days ago',
      verified: true,
    },
    {
      author: 'Robert Williams',
      rating: 5,
      text: 'Perfect place for a romantic getaway. The infinity pool overlooking the city was breathtaking. The service was discreet yet attentive. We will return.',
      date: '2 days ago',
      verified: true,
    },
    {
      author: 'Catherine Brooks',
      rating: 5,
      text: 'Stayed here for a week with my family. Everyone from the kids to grandparents had an amazing time. The facilities are fantastic and the staff is so accommodating.',
      date: '1 day ago',
      verified: true,
    },
  ]

  const stats = [
    { label: 'Average Rating', value: '4.9/5', icon: <Star className="w-8 h-8" /> },
    { label: 'Total Reviews', value: '2,847', icon: <Star className="w-8 h-8" /> },
    { label: 'Satisfied Guests', value: '98%', icon: <Star className="w-8 h-8" /> },
    { label: 'Return Rate', value: '87%', icon: <Star className="w-8 h-8" /> },
  ]

  return (
    <>
      <Navbar />

      <PageHeader
        title="Guest Testimonials"
        subtitle="Hear from our valued guests about their Elite Palace experience"
        image="https://images.unsplash.com/photo-1543269865-cbdf26405b4a?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Testimonials' },
        ]}
      />

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gold-50 rounded-lg p-8 text-center border border-gold-200"
            >
              <div className="text-gold-600 flex justify-center mb-4">{stat.icon}</div>
              <p className="text-3xl font-serif font-bold text-black mb-2">{stat.value}</p>
              <p className="text-gray-600 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="font-serif text-3xl font-bold text-black text-center mb-12">
          What Our Guests Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ReviewCard key={index} {...testimonial} />
          ))}
        </div>
      </section>

      {/* Featured Guest Stories */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">
            Featured Guest Stories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'A Fairy Tale Wedding at Elite Palace',
                excerpt:
                  'How our wedding team created the perfect celebration for Sarah and Michael',
                image: 'https://images.unsplash.com/photo-1519225421225-9f400a908501?w=600&h=400&fit=crop',
              },
              {
                title: 'Corporate Success: A Tech Summit Excellence',
                excerpt:
                  'How Elite Events hosted a groundbreaking tech conference for 800 attendees',
                image: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=600&h=400&fit=crop',
              },
            ].map((story, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg h-96 cursor-pointer"
              >
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8 text-white">
                  <h3 className="font-serif text-2xl font-bold mb-2">{story.title}</h3>
                  <p className="text-gray-200">{story.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rating Distribution */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="font-serif text-3xl font-bold text-black text-center mb-12">
          Rating Breakdown
        </h2>

        <div className="max-w-2xl mx-auto space-y-4">
          {[
            { stars: 5, percentage: 85 },
            { stars: 4, percentage: 12 },
            { stars: 3, percentage: 2 },
            { stars: 2, percentage: 1 },
            { stars: 1, percentage: 0 },
          ].map((rating) => (
            <div key={rating.stars} className="flex items-center gap-4">
              <div className="w-20 flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < rating.stars ? 'fill-gold-500 text-gold-500' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-500 transition-all duration-300"
                  style={{ width: `${rating.percentage}%` }}
                ></div>
              </div>
              <span className="w-12 text-right font-semibold text-black">
                {rating.percentage}%
              </span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}
