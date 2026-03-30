'use client'

import { useState } from 'react'
import { Calendar, Users, ArrowRight } from 'lucide-react'

interface BookingFormProps {
  onSubmit?: (data: BookingData) => void
  compact?: boolean
}

export interface BookingData {
  checkInDate: string
  checkOutDate: string
  guests: number
  rooms: number
}

export function BookingForm({ onSubmit, compact = false }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingData>({
    checkInDate: '',
    checkOutDate: '',
    guests: 2,
    rooms: 1,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(formData)
  }

  const handleChange = (field: keyof BookingData, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`${
        compact
          ? 'bg-white rounded-lg shadow-lg p-6'
          : 'bg-white/95 backdrop-blur rounded-lg shadow-2xl p-8'
      }`}
    >
      <div
        className={`${
          compact
            ? 'grid grid-cols-2 md:grid-cols-5 gap-3'
            : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6'
        }`}
      >
        {/* Check-in Date */}
        <div>
          <label className="block text-sm font-semibold text-black mb-2">
            <Calendar className="w-4 h-4 inline mr-2" />
            Check-in
          </label>
          <input
            type="date"
            value={formData.checkInDate}
            onChange={(e) => handleChange('checkInDate', e.target.value)}
            className={`w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              compact ? 'text-xs' : ''
            }`}
            required
          />
        </div>

        {/* Check-out Date */}
        <div>
          <label className="block text-sm font-semibold text-black mb-2">
            <Calendar className="w-4 h-4 inline mr-2" />
            Check-out
          </label>
          <input
            type="date"
            value={formData.checkOutDate}
            onChange={(e) => handleChange('checkOutDate', e.target.value)}
            className={`w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              compact ? 'text-xs' : ''
            }`}
            required
          />
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-semibold text-black mb-2">
            <Users className="w-4 h-4 inline mr-2" />
            Guests
          </label>
          <select
            value={formData.guests}
            onChange={(e) => handleChange('guests', parseInt(e.target.value))}
            className={`w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              compact ? 'text-xs' : ''
            }`}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        {/* Rooms */}
        <div>
          <label className="block text-sm font-semibold text-black mb-2">Rooms</label>
          <select
            value={formData.rooms}
            onChange={(e) => handleChange('rooms', parseInt(e.target.value))}
            className={`w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 ${
              compact ? 'text-xs' : ''
            }`}
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Room' : 'Rooms'}
              </option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-gold-500 text-black font-bold py-2 rounded hover:bg-gold-400 transition-colors flex items-center justify-center gap-2 group"
          >
            Search
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </form>
  )
}
