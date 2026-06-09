import Image from 'next/image'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-white pt-20 pb-16">
      {/* Blob dekoratif kanan atas */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full opacity-50"
        style={{ background: '#E1F5EE' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[55%_45%]">
          {/* ── Kolom Kiri ── */}
          <div className="flex flex-col gap-6">
            {/* Pill label */}
            <span className="inline-flex w-fit items-center rounded-full bg-primary-bg px-4 py-1.5 text-sm font-medium text-primary">
              🌿 Organisasi Nirlaba Terpercaya
            </span>

            {/* Headline */}
            <h1 className="text-4xl font-semibold leading-tight text-dark sm:text-5xl">
              Bersama Kita <span className="text-primary">Wujudkan</span> Perubahan Nyata
            </h1>

            {/* Deskripsi */}
            <p className="max-w-md text-base leading-relaxed text-muted">
              Silmina Foundation hadir untuk memberdayakan masyarakat melalui program pendidikan,
              sosial, dan kemanusiaan yang berkelanjutan.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/donasi"
                className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
              >
                Donasi Sekarang
              </Link>
              <Link
                href="/program"
                className="rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary-bg"
              >
                Lihat Program
              </Link>
            </div>
          </div>

          {/* ── Kolom Kanan ── */}
          <div className="relative mt-4 lg:mt-0">
            {/* Foto utama */}
            <div className="relative h-[300px] w-full overflow-hidden rounded-2xl rotate-[1.5deg] sm:h-[380px]">
              <Image
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
                alt="Kegiatan sosial Silmina Foundation"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-4 -left-4 z-10 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-md">
              <p className="text-xs text-muted">Total Donatur</p>
              <p className="text-xl font-semibold text-primary">1.240+</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
