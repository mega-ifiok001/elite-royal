import { Star } from 'lucide-react'

interface ReviewCardProps {
  author: string
  rating: number
  text: string
  date: string
  verified?: boolean
}

export function ReviewCard({ author, rating, text, date, verified = false }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-black text-lg">{author}</h4>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
        {verified && (
          <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-semibold px-2 py-1 rounded">
            ✓ Verified
          </span>
        )}
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < rating ? 'fill-gold-500 text-gold-500' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-sm font-semibold text-black">{rating}.0</span>
      </div>

      {/* Review Text */}
      <p className="text-gray-700 leading-relaxed text-sm">{text}</p>
    </div>
  )
}
