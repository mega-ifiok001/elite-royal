// components/service-card.tsx
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  image: string
  icon?: React.ReactNode
  href: string
  highlight?: string
}

export function ServiceCard({
  title,
  description,
  image,
  icon,
  href,
  highlight,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group block h-full focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 rounded-xl"
      aria-label={`Learn more about ${title}`}
    >
      <div className="relative h-full flex flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl border border-gray-100/80">
        {/* Image */}
        <div className="relative aspect-[8/8] w-full flex-shrink-0 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
            priority={false} // set to true only for above-the-fold cards if needed
          />
        </div>

        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent opacity-75 transition-opacity duration-400 group-hover:opacity-85" />

        {/* Content */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end p-4 text-white">
          {/* Icon + Arrow row */}
          <div className="mb-4 flex items-start justify-between">
            {icon && (
              <div className="text-gold-400 !w-5 drop-shadow-sm">{icon}</div>
            )}
            <ArrowRight
              className="h-7 w-7 text-gold-400 drop-shadow-sm transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden="true"
            />
          </div>

          {/* Title */}
          <h3 className="mb-2 font-serif text-md font-bold leading-tight drop-shadow-md">
            {title}
          </h3>

          {/* Highlight (optional) */}
          {highlight && (
            <p className="mb-3 text-sm font-medium text-gold-300 drop-shadow-md">
              {highlight}
            </p>
          )}

          {/* Description */}
          <p className="line-clamp-3 text-sm leading-relaxed text-gray-100 drop-shadow-md">
            {description}
          </p>
        </div>
      </div>
    </Link>
  )
}