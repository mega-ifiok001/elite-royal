'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface FilterOptions {
  priceRange: [number, number]
  capacity: number[]
  amenities: string[]
  rating: number
}

interface FilterPanelProps {
  onFilterChange?: (filters: FilterOptions) => void
}

export function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 2000],
    capacity: [],
    amenities: [],
    rating: 0,
  })

  const [expandedSections, setExpandedSections] = useState({
    price: true,
    capacity: true,
    amenities: true,
    rating: true,
  })

  const amenitiesList = [
    'WiFi',
    'Air Conditioning',
    'Swimming Pool',
    'Gym',
    'Spa',
    'Parking',
    'Room Service',
    'Concierge',
  ]

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handlePriceChange = (min: number, max: number) => {
    const newFilters = { ...filters, priceRange: [min, max] }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const handleCapacityChange = (capacity: number) => {
    const newCapacity = filters.capacity.includes(capacity)
      ? filters.capacity.filter((c) => c !== capacity)
      : [...filters.capacity, capacity]
    const newFilters = { ...filters, capacity: newCapacity }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const handleAmenityChange = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity]
    const newFilters = { ...filters, amenities: newAmenities }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const handleRatingChange = (rating: number) => {
    const newFilters = { ...filters, rating }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-fit sticky top-32 space-y-6">
      <h3 className="font-serif text-lg font-bold text-black">Filter & Refine</h3>

      {/* Price Range */}
      <div className="border-b pb-4">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full font-semibold text-black hover:text-gold-500 transition-colors"
        >
          Price Range
          <ChevronDown
            className={`w-5 h-5 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.price && (
          <div className="mt-4 space-y-4">
            <input
              type="range"
              min="0"
              max="2000"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(parseInt(e.target.value), filters.priceRange[1])}
              className="w-full accent-gold-500"
            />
            <div className="flex gap-2 text-sm">
              <span className="text-gray-600">${filters.priceRange[0]}</span>
              <span className="text-gray-600">-</span>
              <span className="text-gray-600">${filters.priceRange[1]}</span>
            </div>
          </div>
        )}
      </div>

      {/* Capacity */}
      <div className="border-b pb-4">
        <button
          onClick={() => toggleSection('capacity')}
          className="flex items-center justify-between w-full font-semibold text-black hover:text-gold-500 transition-colors"
        >
          Guest Capacity
          <ChevronDown
            className={`w-5 h-5 transition-transform ${expandedSections.capacity ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.capacity && (
          <div className="mt-4 space-y-3">
            {[1, 2, 4, 6, 8].map((capacity) => (
              <label key={capacity} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.capacity.includes(capacity)}
                  onChange={() => handleCapacityChange(capacity)}
                  className="w-4 h-4 rounded accent-gold-500"
                />
                <span className="text-sm text-gray-700">{capacity} Guests</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Amenities */}
      <div className="border-b pb-4">
        <button
          onClick={() => toggleSection('amenities')}
          className="flex items-center justify-between w-full font-semibold text-black hover:text-gold-500 transition-colors"
        >
          Amenities
          <ChevronDown
            className={`w-5 h-5 transition-transform ${expandedSections.amenities ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.amenities && (
          <div className="mt-4 space-y-3">
            {amenitiesList.map((amenity) => (
              <label key={amenity} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.amenities.includes(amenity)}
                  onChange={() => handleAmenityChange(amenity)}
                  className="w-4 h-4 rounded accent-gold-500"
                />
                <span className="text-sm text-gray-700">{amenity}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating */}
      <div>
        <button
          onClick={() => toggleSection('rating')}
          className="flex items-center justify-between w-full font-semibold text-black hover:text-gold-500 transition-colors"
        >
          Minimum Rating
          <ChevronDown
            className={`w-5 h-5 transition-transform ${expandedSections.rating ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.rating && (
          <div className="mt-4 space-y-3">
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.rating === rating}
                  onChange={() => handleRatingChange(rating)}
                  className="w-4 h-4 accent-gold-500"
                />
                <span className="text-sm text-gray-700">
                  {rating} Star{rating !== 1 ? 's' : ''} & Above
                </span>
              </label>
            ))}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.rating === 0}
                onChange={() => handleRatingChange(0)}
                className="w-4 h-4 accent-gold-500"
              />
              <span className="text-sm text-gray-700">All Ratings</span>
            </label>
          </div>
        )}
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          const resetFilters = {
            priceRange: [0, 2000] as [number, number],
            capacity: [],
            amenities: [],
            rating: 0,
          }
          setFilters(resetFilters)
          onFilterChange?.(resetFilters)
        }}
        className="w-full py-2 border border-gold-500 text-gold-500 font-semibold rounded hover:bg-gold-50 transition-colors"
      >
        Reset Filters
      </button>
    </div>
  )
}
