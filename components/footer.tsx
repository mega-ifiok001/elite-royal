import Link from 'next/link'
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-600 rounded flex items-center justify-center">
                <span className="text-black font-bold text-lg">EP</span>
              </div>
              <span className="text-lg font-serif font-bold">Elite Palace</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience world-class luxury and hospitality at Elite Palace, where every moment is crafted to perfection.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-gold-500">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/suites" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Elite Royale Suites
                </Link>
              </li>
              <li>
                <Link href="/services/dining" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Elite Dine
                </Link>
              </li>
              <li>
                <Link href="/services/gym" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Elite Gym & Sports
                </Link>
              </li>
              <li>
                <Link href="/services/pool" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Elite Pool
                </Link>
              </li>
              <li>
                <Link href="/services/events" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Elite Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-gold-500">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/loyalty" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Loyalty Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-gold-500">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-gold-500">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@elitepalace.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm">123 Luxury Ave, Paradise City, PC 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Elite Palace. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-gray-400 hover:text-gold-500 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gold-500 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gold-500 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gold-500 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
