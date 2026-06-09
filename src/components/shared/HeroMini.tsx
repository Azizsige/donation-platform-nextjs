import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface Breadcrumb {
  label: string
  href?: string
}

interface HeroMiniProps {
  title: string
  subtitle?: string
  breadcrumbs?: Breadcrumb[]
  className?: string
}

export default function HeroMini({ title, subtitle, breadcrumbs, className }: HeroMiniProps) {
  return (
    <div className={cn('w-full bg-primary pt-32 pb-16', className)}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1 mb-4">
            <Link
              href="/"
              className="text-sm text-white/60 hover:text-white transition-colors duration-200"
            >
              Beranda
            </Link>
            {breadcrumbs.map((crumb, index) => (
              <span key={index} className="flex items-center gap-1">
                <ChevronRight size={14} className="text-white/40" />
                {crumb.href && index < breadcrumbs.length - 1 ? (
                  <Link
                    href={crumb.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-sm text-white/90">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Title */}
        <h1 className="text-4xl font-semibold text-white leading-tight">{title}</h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-3 text-white/70 text-base max-w-xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
