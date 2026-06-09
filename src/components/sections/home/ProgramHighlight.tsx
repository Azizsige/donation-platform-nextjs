import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@/payload.config'
import type { ProgramType } from '@/types/payload'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

const CATEGORY_STYLE: Record<
  ProgramType['category'],
  { label: string; bg: string; color: string }
> = {
  edukasi: { label: 'Edukasi', bg: '#E1F5EE', color: '#085041' },
  sosial: { label: 'Sosial', bg: '#FAEEDA', color: '#633806' },
  kesehatan: { label: 'Kesehatan', bg: '#EEEDFE', color: '#3C3489' },
  lingkungan: { label: 'Lingkungan', bg: '#EAF3DE', color: '#27500A' },
}

const NUMBER_COLOR: Record<ProgramType['category'], string> = {
  edukasi: '#5DCAA5',
  sosial: '#EF9F27',
  kesehatan: '#7F77DD',
  lingkungan: '#97C459',
}

function resolveImageUrl(url: string): string {
  if (!url) return ''
  // Kalau sudah absolute (misal Cloudinary/S3), pakai langsung
  if (url.startsWith('http')) {
    // Strip domain localhost — pakai path relatif aja
    try {
      const parsed = new URL(url)
      if (parsed.hostname === 'localhost') return parsed.pathname
    } catch {
      return url
    }
  }
  return url
}

async function getPrograms(): Promise<ProgramType[]> {
  const payload = await getPayload({ config: await config })
  const result = await payload.find({
    collection: 'program',
    where: { status: { equals: 'aktif' } },
    limit: 3,
    sort: '-createdAt',
  })
  return result.docs as unknown as ProgramType[]
}

export default async function ProgramHighlight() {
  const programs = await getPrograms()

  if (!programs.length) return null

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-1 text-sm font-medium uppercase tracking-widest text-primary">
              Program Unggulan
            </p>
            <h2 className="text-3xl font-semibold text-dark">Apa yang sedang kami kerjakan</h2>
          </div>
          <Link
            href="/program"
            className="hidden rounded-full border border-primary px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary-bg sm:inline-flex"
          >
            Lihat Semua →
          </Link>
        </div>

        {/* List */}
        <div className="flex flex-col gap-4">
          {programs.map((program, index) => {
            const cat = CATEGORY_STYLE[program.category]
            const numColor = NUMBER_COLOR[program.category]
            const num = String(index + 1).padStart(2, '0')
            const imageUrl = resolveImageUrl(program.image?.url ?? '')

            return (
              <Link
                key={program.id}
                href={`/program/${program.slug}`}
                className="group grid grid-cols-[40px_1fr_auto] items-center gap-4 rounded-2xl border border-gray-100 bg-white px-6 py-5 transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-sm sm:gap-6"
              >
                {/* Nomor dekoratif */}
                <span
                  className="text-4xl font-semibold leading-none select-none"
                  style={{ color: numColor }}
                  aria-hidden="true"
                >
                  {num}
                </span>

                {/* Konten tengah */}
                <div className="flex min-w-0 flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-full px-3 py-0.5 text-xs font-medium"
                      style={{ background: cat.bg, color: cat.color }}
                    >
                      {cat.label}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                      Aktif
                    </span>
                  </div>

                  <h3 className="line-clamp-1 text-base font-semibold text-dark transition-colors group-hover:text-primary">
                    {program.title}
                  </h3>

                  <p className="line-clamp-1 text-sm leading-relaxed text-muted">
                    {program.description}
                  </p>
                </div>

                {/* Foto thumbnail */}
                <div className="relative h-20 w-24 flex-shrink-0 overflow-hidden rounded-xl sm:h-[72px] sm:w-[100px]">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={program.image?.alt ?? program.title}
                      className="object-cover transition-transform duration-300 group-hover:scale-105 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-primary-bg" />
                  )}
                </div>
              </Link>
            )
          })}
        </div>

        {/* CTA mobile */}
        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            href="/program"
            className="rounded-full border border-primary px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary-bg"
          >
            Lihat Semua Program →
          </Link>
        </div>
      </div>
    </section>
  )
}
