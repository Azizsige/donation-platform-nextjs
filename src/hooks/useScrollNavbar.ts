'use client'

import { useEffect } from 'react'
import { useUIStore } from '@/stores/uiStore'

export function useScrollNavbar(threshold = 20) {
  const setNavbarScrolled = useUIStore((state) => state.setNavbarScrolled)

  useEffect(() => {
    const handleScroll = () => {
      setNavbarScrolled(window.scrollY > threshold)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold, setNavbarScrolled])
}
