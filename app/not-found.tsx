import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Home, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Navbar />

      <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <Image
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&h=1080&fit=crop"
          alt="404 Background"
          fill
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h1 className="font-serif text-9xl font-bold text-gold-500 mb-4">404</h1>
            <p className="text-5xl font-serif font-bold text-white mb-4">
              Oops! Page Not Found
            </p>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              The page you're looking for seems to have taken a vacation. Let's get you back to exploring the luxurious world of Elite Palace.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 text-black font-bold rounded hover:bg-gold-400 transition-colors group"
            >
              <Home className="w-5 h-5" />
              Back to Home
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/services/suites"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gold-500 text-gold-500 font-bold rounded hover:bg-gold-500/10 transition-colors"
            >
              Browse Services
            </Link>
          </div>

          {/* Suggested Pages */}
          <div className="bg-black/50 rounded-lg p-8 backdrop-blur-sm border border-gold-500/30 max-w-2xl mx-auto">
            <h3 className="text-white font-bold text-lg mb-6">Popular Pages</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: 'Home', href: '/' },
                { name: 'Suites', href: '/services/suites' },
                { name: 'Dining', href: '/services/dining' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'About', href: '/about' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gold-400 hover:text-gold-300 transition-colors font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Support Message */}
          <div className="mt-12">
            <p className="text-gray-300 mb-4">
              Need assistance? Our team is here to help!
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-semibold group"
            >
              Contact our support team
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}
