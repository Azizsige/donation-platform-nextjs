'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useScrollNavbar } from '@/hooks/useScrollNavbar'
import { useUIStore } from '@/stores/uiStore'

const NAV_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Program', href: '/program' },
  { label: 'Kegiatan', href: '/kegiatan' },
  { label: 'Blog', href: '/blog' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Kontak', href: '/kontak' },
]

export default function Navbar() {
  useScrollNavbar()

  const isScrolled = useUIStore((state) => state.isNavbarScrolled)
  const isMobileMenuOpen = useUIStore((state) => state.isMobileMenuOpen)
  const toggleMobileMenu = useUIStore((state) => state.toggleMobileMenu)
  const closeMobileMenu = useUIStore((state) => state.closeMobileMenu)

  const pathname = usePathname()

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-2 font-semibold text-lg text-primary"
        >
          {/* Ganti dengan next/image + logo asli nanti */}
          <div className="w-8 h-8 rounded-full bg-primary" />
          <span>NamaOrganisasi</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href
                    ? 'text-primary border-b-2 border-primary pb-0.5'
                    : 'text-dark hover:text-primary-light'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Donasi + Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/donasi"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-light transition-colors duration-200"
          >
            Donasi Sekarang
          </Link>

          {/* Hamburger — mobile only */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-dark hover:bg-surface transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className={`text-sm font-medium py-2 transition-colors duration-200 ${
                pathname === link.href
                  ? 'text-primary font-semibold'
                  : 'text-dark hover:text-primary-light'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/donasi"
            onClick={closeMobileMenu}
            className="mt-2 text-center px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-light transition-colors duration-200"
          >
            Donasi Sekarang
          </Link>
        </div>
      )}
    </header>
  )
}
