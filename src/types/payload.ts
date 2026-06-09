// Types untuk semua Payload Collections

export interface MediaType {
  id: string
  filename: string
  alt?: string
  url: string
  width?: number
  height?: number
}

export interface ProgramType {
  id: string
  title: string
  slug: string
  description: string
  category: 'edukasi' | 'sosial' | 'kesehatan' | 'lingkungan'
  status: 'aktif' | 'selesai' | 'draft'
  image: MediaType
  stats?: Record<string, unknown>
}

export interface KegiatanType {
  id: string
  title: string
  slug: string
  date: string
  location: string
  status: 'upcoming' | 'berlangsung' | 'selesai'
  description: unknown // richText dari Payload
  gallery?: {
    image: MediaType
    caption?: string
  }[]
}

export interface CampaignType {
  id: string
  title: string
  target: number
  collected: number
  deadline: string
  program: ProgramType
}

export interface DonasiType {
  id: string
  donatur_name: string
  email: string
  amount: number
  campaign: CampaignType
  status: 'pending' | 'paid' | 'failed' | 'expired'
  midtrans_id?: string
}

export interface BlogType {
  id: string
  title: string
  slug: string
  content: unknown // richText dari Payload
  category: 'berita' | 'tips' | 'inspirasi' | 'program'
  featured_image: MediaType
  published_at: string
}

export interface GaleriType {
  id: string
  image: MediaType
  alt: string
  kegiatan?: KegiatanType
  year: number
}

export interface TimType {
  id: string
  name: string
  role: string
  photo: MediaType
  order: number
}

export interface UserType {
  id: string
  email: string
  role: 'admin' | 'editor'
}
