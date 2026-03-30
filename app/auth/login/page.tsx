'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })

  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  try {
    const res = await fetch('https://elite-backend-st25.onrender.com/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    })

const data = await res.json()

if (!res.ok) {
  throw new Error(data.message || 'Login failed')
}

// ✅ Save token
localStorage.setItem('token', data.token)

// ✅ SAFELY handle user
if (data.user) {
  localStorage.setItem('user', JSON.stringify(data.user))
} else {
  // fallback (important)
  localStorage.removeItem('user')
}

// 🔥 update navbar instantly
window.dispatchEvent(new Event('authChange'))

// Redirect
window.location.href = '/'

  } catch (error: any) {
    console.error(error)
    alert(error.message || 'Something went wrong')
  }
}

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen flex items-center justify-center py-20 px-5">
        {/* Background */}
        <Image
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&h=1080&fit=crop&q=80"
          alt="Luxury interior background"
          fill
          className="object-cover brightness-[0.45]"
          priority
        />

        <div className="relative z-10 w-full p-10  max-w-lg">
          <div className="bg-white/55 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="px-7 pt-4 pb-4">
              {/* Header */}
              <div className="text-center mb-5">
                <h1 className="text-xl md:text-2xl font-serif font-semibold text-gray-900 tracking-tight">
                  Welcome Back
                </h1>
                <p className="mt-2 text-gray-600 text-md">
                  Sign in to access your Elite Palace experience
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      autoComplete="email"
                      className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      required
                      autoComplete="current-password"
                      className="w-full pl-11 pr-12 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm pt-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="h-5 w-5 rounded border-gray-300 text-amber-700 focus:ring-amber-500 accent-amber-700"
                    />
                    <span className="text-gray-600 group-hover:text-gray-800 transition-colors">
                      Remember me
                    </span>
                  </label>

                  <Link
                    href="/auth/forgot-password"
                    className="text-amber-700 hover:text-amber-800 font-medium underline-offset-2 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-2.5 cursor-pointer px-6 bg-gray-900 text-amber-100 font-semibold rounded-xl hover:bg-amber-700 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg group mt-4"
                >
                  Sign In
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-gray-500 text-sm font-medium">or</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              {/* Google (placeholder – implement real OAuth later) */}
              <button
                type="button"
                className="w-full flex items-center justify-center cursor-pointer gap-3 border border-gray-200 py-2.5 px-6 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.51h5.84c-.25 1.31-.98 2.42-2.07 3.16v2.63h3.35c1.96-1.81 3.09-4.47 3.09-7.99z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-1.01 7.28-2.73l-3.35-2.63c-1.01.68-2.29 1.08-3.93 1.08-3.02 0-5.58-2.04-6.49-4.79H.96v2.67C2.77 20.39 6.62 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.51 14.21c-.23-.68-.36-1.41-.36-2.21s.13-1.53.36-2.21V7.34H.96C.35 8.85 0 10.39 0 12s.35 3.15.96 4.66l4.55-2.45z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 4.98c1.64 0 3.11.56 4.27 1.66l3.19-3.19C17.46 1.01 14.97 0 12 0 6.62 0 2.77 2.61 0.96 6.34l4.55 2.45C6.42 6.02 8.98 4.98 12 4.98z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </button>

              {/* Sign Up link */}
              <p className="text-center text-gray-600 mt-8 text-sm">
                Don't have an account?{' '}
                <Link
                  href="/auth/signup"
                  className="text-amber-700 hover:text-amber-800 font-medium underline-offset-2 hover:underline"
                >
                  Create one now
                </Link>
              </p>
            </div>
          </div>

          {/* Hint / trust note */}
          <p className="text-center text-gray-300 text-sm mt-8 max-w-md mx-auto">
            Secure login protected with industry-standard encryption. Your luxury awaits.
          </p>
        </div>
      </div>

      <Footer />
    </>
  )
}