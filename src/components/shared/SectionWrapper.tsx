import { cn } from '@/lib/utils/cn'

type SectionVariant = 'white' | 'surface' | 'primary-bg' | 'accent-bg' | 'dark'

interface SectionWrapperProps {
  children: React.ReactNode
  variant?: SectionVariant
  className?: string
  id?: string
}

const variantClasses: Record<SectionVariant, string> = {
  white: 'bg-white',
  surface: 'bg-surface',
  'primary-bg': 'bg-primary-bg',
  'accent-bg': 'bg-accent-bg',
  dark: 'bg-dark text-white',
}

export default function SectionWrapper({
  children,
  variant = 'white',
  className,
  id,
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn('w-full pt-24 pb-16', variantClasses[variant], className)}>
      <div className="max-w-7xl mx-auto px-6">{children}</div>
    </section>
  )
}
