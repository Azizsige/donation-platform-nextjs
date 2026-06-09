'use client'

import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 1240, suffix: '+', label: 'Donatur Aktif', prefix: '' },
  { value: 8, suffix: '', label: 'Program Berjalan', prefix: '' },
  { value: 120, suffix: 'Jt', label: 'Dana Terkumpul', prefix: 'Rp ' },
  { value: 47, suffix: '', label: 'Kegiatan Selesai', prefix: '' },
]

function useCountUp(target: number, duration: number = 1800, start: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // Easing — ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }

    requestAnimationFrame(step)
  }, [start, target, duration])

  return count
}

function StatItem({
  value,
  suffix,
  label,
  prefix,
  start,
  index,
}: {
  value: number
  suffix: string
  label: string
  prefix: string
  start: boolean
  index: number
}) {
  const count = useCountUp(value, 1800 + index * 100, start)

  return (
    <div className="relative flex flex-1 flex-col gap-1.5 px-8 py-7">
      {/* Separator kiri — skip item pertama */}
      {index !== 0 && (
        <span
          className="absolute left-0 top-[20%] h-[60%] w-px"
          style={{ background: 'rgba(255,255,255,0.2)' }}
          aria-hidden="true"
        />
      )}

      <span className="text-3xl font-semibold leading-none text-white">
        {prefix}
        {count.toLocaleString('id-ID')}
        <span style={{ color: '#EF9F27' }}>{suffix}</span>
      </span>

      <span className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
        {label}
      </span>
    </div>
  )
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.3 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasStarted])

  return (
    <section ref={ref} className="w-full" style={{ background: '#0F6E56' }}>
      <div className="mx-auto max-w-6xl">
        <div
          className="flex flex-col divide-y sm:flex-row sm:divide-x sm:divide-y-0"
          style={{ '--tw-divide-opacity': '0' } as React.CSSProperties}
        >
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} {...stat} start={hasStarted} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
