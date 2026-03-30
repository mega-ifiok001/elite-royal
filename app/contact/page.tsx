'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message. Our team will respond shortly.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <>
      <Navbar />

      <PageHeader
        title="Get In Touch"
        subtitle="We're here to answer your questions and assist with your needs"
        image="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&h=500&fit=crop"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
      />

      {/* Contact Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: <Phone className="w-8 h-8" />,
              title: 'Phone',
              details: '+1 (555) 123-4567',
              subtext: 'Available 24/7',
            },
            {
              icon: <Mail className="w-8 h-8" />,
              title: 'Email',
              details: 'info@elitepalace.com',
              subtext: 'Response within 2 hours',
            },
            {
              icon: <MapPin className="w-8 h-8" />,
              title: 'Location',
              details: '123 Luxury Ave',
              subtext: 'Paradise City, PC 12345',
            },
          ].map((contact, index) => (
            <div
              key={index}
              className="bg-gold-50 rounded-lg p-8 text-center border border-gold-200"
            >
              <div className="text-gold-600 flex justify-center mb-4">{contact.icon}</div>
              <h3 className="font-bold text-lg text-black mb-2">{contact.title}</h3>
              <p className="text-black font-semibold mb-1">{contact.details}</p>
              <p className="text-gray-600 text-sm">{contact.subtext}</p>
            </div>
          ))}
        </div>

        {/* Contact Form & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-black mb-8">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-black mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="booking">Booking Inquiry</option>
                  <option value="dining">Dining Reservation</option>
                  <option value="events">Event Planning</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-black mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500 resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-gold-500 font-bold py-3 rounded hover:bg-gold-500 hover:text-black transition-colors flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Info */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-black mb-8">Hours & Services</h2>
            <div className="bg-gold-50 rounded-lg p-8 border border-gold-200 space-y-6">
              <div>
                <h3 className="font-bold text-lg text-black mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gold-600" />
                  Business Hours
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <span className="font-semibold">Monday - Friday:</span> 9:00 AM - 6:00 PM
                  </p>
                  <p>
                    <span className="font-semibold">Saturday:</span> 10:00 AM - 4:00 PM
                  </p>
                  <p>
                    <span className="font-semibold">Sunday:</span> Closed
                  </p>
                  <p className="mt-4 text-sm text-gold-700">
                    * 24/7 support for current guests
                  </p>
                </div>
              </div>

              <div className="border-t border-gold-200 pt-6">
                <h3 className="font-bold text-lg text-black mb-4">Departments</h3>
                <div className="space-y-3 text-sm text-gray-700">
                  <p>
                    <span className="font-semibold">Reservations:</span> ext. 100
                  </p>
                  <p>
                    <span className="font-semibold">Concierge:</span> ext. 200
                  </p>
                  <p>
                    <span className="font-semibold">Events:</span> ext. 300
                  </p>
                  <p>
                    <span className="font-semibold">Dining:</span> ext. 400
                  </p>
                </div>
              </div>

              <div className="border-t border-gold-200 pt-6">
                <h3 className="font-bold text-lg text-black mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="text-gold-600 hover:text-gold-700 font-semibold"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-96 bg-gray-200 relative overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=400&fit=crop"
          alt="Location Map"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <div className="text-center text-white">
            <MapPin className="w-16 h-16 mx-auto mb-4" />
            <p className="text-xl font-bold">123 Luxury Ave, Paradise City, PC 12345</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
