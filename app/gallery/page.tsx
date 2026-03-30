'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { X } from 'lucide-react'

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const gallery = [
    {
      category: 'Suites',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop',
          title: 'Royal Suite',
        },
        {
          url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop',
          title: 'Executive Bedroom',
        },
        {
          url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop',
          title: 'Penthouse Living Room',
        },
      ],
    },
    {
      category: 'Dining',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=600&h=400&fit=crop',
          title: 'Le Prestige Restaurant',
        },
        {
          url: 'https://images.unsplash.com/photo-1504674900850-858c0c3a0b78?w=600&h=400&fit=crop',
          title: 'The Grill House',
        },
        {
          url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
          title: 'Terra Mediterranean',
        },
      ],
    },
    {
      category: 'Facilities',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1576610616656-570f08e69f00?w=600&h=400&fit=crop',
          title: 'Infinity Pool',
        },
        {
          url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
          title: 'Fitness Center',
        },
        {
          url: 'https://images.unsplash.com/photo-1544367567-0d6fcffe7fb1?w=600&h=400&fit=crop',
          title: 'Spa & Wellness',
        },
      ],
    },
    {
      category: 'Events',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=600&h=400&fit=crop',
          title: 'Grand Ballroom',
        },
        {
          url: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=600&h=400&fit=crop',
          title: 'Outdoor Terrace',
        },
        {
          url: 'https://images.unsplash.com/photo-1519671482677-764ae3ac7d94?w=600&h=400&fit=crop',
          title: 'Crystal Suites',
        },
      ],
    },
  ]

  const allImages = gallery.flatMap((cat) => cat.images)

  return (
    <>
      <Navbar />

      <PageHeader
        title="Gallery"
        subtitle="Explore the beauty and elegance of Elite Palace"
        image="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Gallery' },
        ]}
      />

      {/* Gallery Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {gallery.map((section) => (
          <div key={section.category} className="mb-20">
            <h2 className="font-serif text-3xl font-bold text-black mb-8">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image.url)}
                  className="group relative h-64 rounded-lg overflow-hidden cursor-pointer"
                >
                  <Image
                    src={image.url}
                    alt={image.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end justify-start p-4">
                    <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      {image.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gold-500 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full h-full max-w-4xl max-h-96">
            <Image
              src={selectedImage}
              alt="Gallery"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
