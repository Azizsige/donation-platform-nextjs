import { cn } from '@/lib/utils/cn'

interface PageHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function PageHeader({
  title,
  subtitle,
  centered = false,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn('flex flex-col gap-3 mb-12', centered && 'items-center text-center', className)}
    >
      <h2 className="text-3xl font-semibold text-dark leading-snug">{title}</h2>
      {subtitle && <p className="text-base text-muted leading-relaxed max-w-2xl">{subtitle}</p>}
    </div>
  )
}
