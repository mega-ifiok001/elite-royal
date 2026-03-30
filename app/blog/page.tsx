'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Calendar, User, ArrowRight } from 'lucide-react'

export default function BlogPage() {
  const posts = [
    {
      id: '1',
      title: 'The Art of Luxury Travel: Insider Tips for Elite Experiences',
      excerpt:
        'Discover the secrets to planning the perfect luxury getaway and maximizing your Elite Palace experience.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
      author: 'Sarah Mitchell',
      date: '2024-03-10',
      category: 'Travel Tips',
      readTime: 5,
    },
    {
      id: '2',
      title: 'Michelin-Trained Chefs: Behind the Scenes at Elite Dine',
      excerpt:
        'Explore the culinary artistry and techniques of our world-class chefs and their approach to gastronomy.',
      image: 'https://images.unsplash.com/photo-1504674900850-858c0c3a0b78?w=500&h=300&fit=crop',
      author: 'James Chen',
      date: '2024-03-08',
      category: 'Culinary',
      readTime: 7,
    },
    {
      id: '3',
      title: 'Wellness Retreats: Recharge Body and Mind at Elite Palace',
      excerpt:
        'Experience our comprehensive wellness programs designed to rejuvenate and restore your overall health.',
      image: 'https://images.unsplash.com/photo-1544367567-0d6fcffe7fb1?w=500&h=300&fit=crop',
      author: 'Victoria Laurent',
      date: '2024-03-05',
      category: 'Wellness',
      readTime: 6,
    },
    {
      id: '4',
      title: 'Sustainable Luxury: Our Commitment to Environmental Stewardship',
      excerpt:
        'Learn about Elite Palace\'s initiatives to provide luxury while protecting our planet for future generations.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop',
      author: 'Michael Sterling',
      date: '2024-03-01',
      category: 'Sustainability',
      readTime: 8,
    },
    {
      id: '5',
      title: 'Event Planning Masterclass: Creating Unforgettable Celebrations',
      excerpt:
        'Expert advice on planning corporate events, weddings, and celebrations at Elite Palace venues.',
      image: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=500&h=300&fit=crop',
      author: 'Emma Watson',
      date: '2024-02-28',
      category: 'Events',
      readTime: 6,
    },
    {
      id: '6',
      title: 'Fitness & Performance: Training at an Elite Level',
      excerpt:
        'Maximize your fitness potential with our expert trainers and cutting-edge facilities at Elite Gym.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=300&fit=crop',
      author: 'David Park',
      date: '2024-02-25',
      category: 'Fitness',
      readTime: 5,
    },
  ]

  const categories = ['All', 'Travel Tips', 'Culinary', 'Wellness', 'Sustainability', 'Events', 'Fitness']

  return (
    <>
      <Navbar />

      <PageHeader
        title="Elite Insights"
        subtitle="Articles, tips, and stories from the world of luxury hospitality"
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Blog' },
        ]}
      />

      {/* Featured Post */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image
              src={posts[0].image}
              alt={posts[0].title}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-gold-600 font-semibold mb-2">{posts[0].category}</p>
            <h2 className="font-serif text-3xl font-bold text-black mb-4">
              {posts[0].title}
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">{posts[0].excerpt}</p>
            <div className="flex items-center gap-6 mb-6 text-gray-600 text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {posts[0].author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(posts[0].date).toLocaleDateString()}
              </div>
              <div>{posts[0].readTime} min read</div>
            </div>
            <Link
              href={`/blog/${posts[0].id}`}
              className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-400 font-bold group w-fit"
            >
              Read Full Article
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="font-serif text-3xl font-bold text-black mb-8">Latest Articles</h2>

        {/* Categories */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded whitespace-nowrap font-medium transition-colors ${
                category === 'All'
                  ? 'bg-gold-500 text-black'
                  : 'border border-gold-200 text-black hover:border-gold-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.slice(1).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-black mb-3 line-clamp-2 group-hover:text-gold-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-gray-500 text-xs">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <span>{post.readTime} min</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gold-50 py-16 border border-gold-200">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-black mb-4">
            Subscribe to Elite Insights
          </h2>
          <p className="text-gray-700 mb-8">
            Get the latest articles, tips, and exclusive offers delivered to your inbox
          </p>
          <form className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded border border-gold-300 focus:outline-none focus:ring-2 focus:ring-gold-500"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-black text-gold-500 font-bold rounded hover:bg-gold-500 hover:text-black transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  )
}
