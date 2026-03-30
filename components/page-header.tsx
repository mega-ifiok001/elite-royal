import Image from 'next/image'

interface PageHeaderProps {
  title: string
  subtitle?: string
  image: string
  breadcrumb?: Array<{ label: string; href?: string }>
}

export function PageHeader({ title, subtitle, image, breadcrumb }: PageHeaderProps) {
  return (
    <div className="relative h-80 sm:h-96 overflow-hidden rounded-lg mt-20 mb-12">
      {/* Background Image */}
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="flex items-center gap-2 mb-4 text-gold-500 text-sm font-medium">
            {breadcrumb.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                {item.href ? (
                  <a href={item.href} className="hover:text-gold-400">
                    {item.label}
                  </a>
                ) : (
                  <span>{item.label}</span>
                )}
                {index < breadcrumb.length - 1 && <span>/</span>}
              </div>
            ))}
          </div>
        )}
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white text-balance">
          {title}
        </h1>
        {subtitle && <p className="text-gray-200 text-lg mt-2 text-balance">{subtitle}</p>}
      </div>
    </div>
  )
}
