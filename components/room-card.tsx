import Link from 'next/link'
import Image from 'next/image'
import { Star, Heart, MapPin } from 'lucide-react'

interface RoomCardProps {
  id: string
  title: string
  image: string
  price: number
  rating: number
  reviews: number
  capacity: number
  amenities: string[]
  category: string
  onFavorite?: (id: string) => void
  isFavorited?: boolean
}

export function RoomCard({
  id,
  title,
  image,
  price,
  rating,
  reviews,
  capacity,
  amenities,
  category,
  onFavorite,
  isFavorited = false,
}: RoomCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={() => onFavorite?.(id)}
            className={`p-2 rounded-full backdrop-blur-md transition-colors ${
              isFavorited
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-gray-800 hover:bg-red-500 hover:text-white'
            }`}
          >
            <Heart className="w-5 h-5" fill={isFavorited ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 z-10">
          <span className="inline-block bg-black/70 text-gold-500 text-xs font-semibold px-3 py-1 rounded">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col">
        <h3 className="font-serif text-xl font-bold text-black mb-2 line-clamp-2">{title}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating) ? 'fill-gold-500 text-gold-500' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-black">{rating}</span>
          <span className="text-sm text-gray-500">({reviews})</span>
        </div>

        {/* Capacity */}
        <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>Up to {capacity} guests</span>
        </div>

        {/* Amenities */}
        <div className="mb-4 flex-1">
          <p className="text-xs text-gray-600 mb-2 font-semibold">Amenities</p>
          <div className="flex flex-wrap gap-2">
            {amenities.slice(0, 3).map((amenity, index) => (
              <span
                key={index}
                className="inline-block bg-gold-50 text-gold-700 text-xs px-2 py-1 rounded"
              >
                {amenity}
              </span>
            ))}
            {amenities.length > 3 && (
              <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                +{amenities.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Price and Button */}
        <div className="border-t border-gray-200 pt-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-gray-600">Per Night</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-black">${price}</span>
            </div>
          </div>
          <Link
            href={`/services/suites/${id}`}
            className="block w-full bg-black text-gold-500 font-semibold py-3 rounded text-center hover:bg-gold-500 hover:text-black transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
