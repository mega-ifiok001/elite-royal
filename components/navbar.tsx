'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [user, setUser] = useState<any>(null)

  // ✅ SAFE USER LOADER (NO CRASH EVER)
  const loadUser = () => {
    try {
      const storedUser = localStorage.getItem('user')

      if (!storedUser || storedUser === 'undefined') {
        setUser(null)
        return
      }

      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)
    } catch (error) {
      console.error('Invalid user in localStorage')
      localStorage.removeItem('user')
      setUser(null)
    }
  }

  // Load on mount
  useEffect(() => {
    loadUser()
  }, [])

  // Listen for login/logout
  useEffect(() => {
    const handleAuthChange = () => loadUser()

    window.addEventListener('authChange', handleAuthChange)
    return () => window.removeEventListener('authChange', handleAuthChange)
  }, [])

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    window.dispatchEvent(new Event('authChange'))
    window.location.href = '/'
  }

  const navItems = [
    { label: 'Home', href: '/' },
    {
      label: 'Services',
      href: '#',
      submenu: [
        { label: 'Elite Royale Suites', href: '/services/suites' },
        { label: 'Elite Dine', href: '/services/dining' },
        { label: 'Elite Gym & Sports', href: '/services/gym' },
        { label: 'Elite Pool', href: '/services/pool' },
        { label: 'Elite Events', href: '/services/events' },
      ],
    },
    { label: 'Gallery', href: '/gallery' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur shadow-md' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">EP</span>
            </div>
            <span className="hidden sm:inline text-xl font-serif font-bold text-black">
              Elite Palace
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                <Link
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium ${
                    pathname === item.href
                      ? 'text-amber-600'
                      : 'text-black hover:text-amber-600'
                  } flex items-center gap-1`}
                >
                  {item.label}
                  {item.submenu && <ChevronDown className="w-4 h-4" />}
                </Link>

                {item.submenu && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.label}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm hover:bg-gray-100"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative group">
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold cursor-pointer">
                  {user.firstName?.charAt(0)?.toUpperCase() ||
                    user.email?.charAt(0)?.toUpperCase() ||
                    'U'}
                </div>

                <div className="absolute right-0 mt-2 w-60 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="p-4 border-b">
                    <p className="font-semibold text-sm">
                      {user.firstName || ''} {user.lastName || ''}
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>

                  <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100 text-sm">
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="px-4 py-2 text-sm text-black">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="px-4 py-2 text-sm text-white bg-black rounded">
                  Book Now
                </Link>
              </>
            )}
          </div>

          {/* Mobile */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  )
}