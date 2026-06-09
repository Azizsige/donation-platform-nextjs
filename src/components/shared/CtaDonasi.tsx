import Link from 'next/link'

interface CtaDonasiProps {
  title?: string
  description?: string
  buttonLabel?: string
}

export default function CtaDonasi({
  title = 'Bersama Kita Bisa Membuat Perubahan',
  description = 'Donasi Anda sekecil apapun sangat berarti bagi mereka yang membutuhkan. Mari bergabung dan berkontribusi untuk masa depan yang lebih baik.',
  buttonLabel = 'Donasi Sekarang',
}: CtaDonasiProps) {
  return (
    <section className="w-full bg-accent-bg py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Teks */}
          <div className="flex flex-col gap-3 md:max-w-xl">
            <h2 className="text-3xl font-semibold text-dark leading-snug">{title}</h2>
            <p className="text-base text-muted leading-relaxed">{description}</p>
          </div>

          {/* Tombol */}
          <Link
            href="/donasi"
            className="shrink-0 inline-flex items-center px-8 py-4 rounded-lg bg-accent text-white font-medium text-base hover:bg-accent-light transition-colors duration-200 shadow-sm"
          >
            {buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
