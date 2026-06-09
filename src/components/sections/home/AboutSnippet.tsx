import Link from 'next/link'

const STATS = [
  { value: '47', label: 'Kegiatan selesai', bg: '#F1EFE8', color: '#0F6E56' },
  { value: 'Rp 120Jt', label: 'Dana terkumpul', bg: '#FAEEDA', color: '#BA7517' },
]

export default function AboutSnippet() {
  return (
    <section className="py-20" style={{ background: '#F1EFE8' }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-2">
          {/* ── Kiri: Hijau gelap — kutipan ── */}
          <div
            className="flex flex-col justify-between gap-10 px-10 py-12"
            style={{ background: '#0F6E56' }}
          >
            <div className="flex flex-col gap-6">
              <p
                className="text-xs font-medium uppercase tracking-widest"
                style={{ color: 'rgba(255,255,255,0.6)' }}
              >
                Tentang Kami
              </p>
              <blockquote className="text-2xl font-semibold leading-snug text-white sm:text-3xl">
                "Hadir untuk memberdayakan, bukan sekadar memberi bantuan"
              </blockquote>
            </div>

            {/* Garis aksen amber + keterangan */}
            <div className="flex flex-col gap-3">
              <div
                className="h-0.5 w-8 rounded-full"
                style={{ background: '#EF9F27' }}
                aria-hidden="true"
              />
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Silmina Foundation, berdiri sejak 2019
              </p>
            </div>
          </div>

          {/* ── Kanan: Putih — detail + stat ── */}
          <div className="flex flex-col justify-between gap-8 bg-white px-10 py-12">
            {/* Deskripsi */}
            <div className="flex flex-col gap-4">
              <p className="text-base leading-relaxed text-muted">
                Kami adalah organisasi nirlaba yang berfokus pada pemberdayaan masyarakat melalui
                program pendidikan, sosial, dan kemanusiaan yang berkelanjutan di seluruh Indonesia.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Setiap donasi yang masuk dikelola secara transparan dan disalurkan langsung ke
                program yang berdampak nyata bagi masyarakat yang membutuhkan.
              </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1 rounded-xl px-5 py-4"
                  style={{ background: stat.bg }}
                >
                  <span
                    className="text-2xl font-semibold leading-none"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/donasi"
                className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
              >
                Donasi Sekarang
              </Link>
              <Link
                href="/tentang"
                className="rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary-bg"
              >
                Tentang Kami →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
