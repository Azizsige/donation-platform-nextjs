import { create } from 'zustand'

interface Toast {
  message: string
  type: 'success' | 'error' | 'info'
}

interface UIStore {
  isNavbarScrolled: boolean
  isMobileMenuOpen: boolean
  toast: Toast | null
  setNavbarScrolled: (scrolled: boolean) => void
  toggleMobileMenu: () => void
  closeMobileMenu: () => void // ← tambah ini
  showToast: (toast: Toast) => void
  hideToast: () => void
}

export const useUIStore = create<UIStore>()((set) => ({
  isNavbarScrolled: false,
  isMobileMenuOpen: false,
  toast: null,
  setNavbarScrolled: (scrolled: boolean) => set({ isNavbarScrolled: scrolled }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }), // ← tambah ini
  showToast: (toast: Toast) => set({ toast }),
  hideToast: () => set({ toast: null }),
}))
