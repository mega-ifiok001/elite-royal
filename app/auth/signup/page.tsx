'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { User, Mail, Lock, ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react'

export default function SignupPage() {
  const [step, setStep] = useState<1 | 2>(1)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  if (step === 1) {
    setStep(2)
    return
  }

  // Step 2 – final submission
  if (formData.password !== formData.confirmPassword) {
    alert('Passwords do not match')
    return
  }

  if (!formData.agreeTerms) {
    alert('You must agree to the terms')
    return
  }

  try {
    const res = await fetch('https://elite-backend-st25.onrender.com/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.message || 'Signup failed')
    }

    console.log('Signup success:', data)

 if (data.token) {
  localStorage.setItem('token', data.token)

  if (data.user) {
    localStorage.setItem('user', JSON.stringify(data.user))
  } else {
    localStorage.removeItem('user')
  }

  window.dispatchEvent(new Event('authChange'))
}

    alert('Account created successfully 🎉')

    // 👉 redirect to dashboard or login
    window.location.href = '/dashboard'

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

        <div className="relative z-10 w-full max-w-lg mt-6">
          <div className="bg-white/55 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="px-10 pt-10 pb-8">
              {/* Branding & Title */}
              <div className="text-center mb-10">
                <h1 className="text-xl md:text-2xl font-serif font-semibold text-gray-900 tracking-tight">
                  Join Elite Palace
                </h1>
                <p className="mt-1 text-gray-600 text-md">
                  Begin your journey to refined luxury
                </p>
              </div>

              {/* Progress bar */}
              <div className="flex gap-3 mb-10">
                <div
                  className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                    step >= 1 ? 'bg-amber-700' : 'bg-gray-200'
                  }`}
                />
                <div
                  className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                    step >= 2 ? 'bg-amber-700' : 'bg-gray-200'
                  }`}
                />
              </div>

              <form onSubmit={handleSubmit} className="space-y-1">
                {step === 1 ? (
                  <>
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* First Name */}
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          First name
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="John"
                            required
                            className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none transition-all"
                          />
                        </div>
                      </div>

                      {/* Last Name */}
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Last name
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Doe"
                            required
                            className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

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
                          className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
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
                          minLength={8}
                          className="w-full pl-11 pr-12 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          id="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="••••••••"
                          required
                          className="w-full pl-11 pr-12 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                          aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                        >
                          {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Terms */}
                    <label className="flex items-start gap-3 mt-1.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                        required
                        className=" h-5 w-5 rounded border-gray-300 text-amber-700 focus:ring-amber-500 accent-amber-700"
                      />
                      <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
                        I agree to the{' '}
                        <Link href="/terms" className="text-amber-700 hover:text-amber-800 font-medium underline-offset-2 hover:underline">
                          Terms & Conditions
                        </Link>{' '}
                        and{' '}
                        <Link href="/privacy" className="text-amber-700 hover:text-amber-800 font-medium underline-offset-2 hover:underline">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>
                  </>
                )}

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  {step === 2 && (
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-2 px-6 cursor-pointer border border-amber-700 text-amber-700 font-semibold rounded-xl hover:bg-amber-50 transition-colors duration-200"
                    >
                      Back
                    </button>
                  )}

                  <button
                    type="submit"
                    className="flex-1 flex cursor-pointer items-center justify-center gap-2 py-3.5 px-6 bg-gray-900 text-amber-100 font-semibold rounded-xl hover:bg-amber-700 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg group"
                  >
                    {step === 1 ? 'Continue' : 'Create Account'}
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>

              {/* Already have account */}
              <p className="text-center text-gray-600 mt-8 text-sm">
                Already a member?{' '}
                <Link href="/auth/login" className="text-amber-700 hover:text-amber-800 font-medium underline-offset-2 hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          {/* Trust / Benefit hint */}
          <div className="mt-8 flex items-start gap-4 bg-black/30 backdrop-blur rounded-xl p-5 text-gray-200 text-sm border border-white/10">
            <CheckCircle2 className="h-6 w-6 text-amber-500 flex-shrink-0 mt-0.5" />
            <p>
              Create your account to unlock exclusive member rates, priority reservations, and personalized luxury experiences.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}