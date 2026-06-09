import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const phoneNumber = '6281234567890' // ganti dengan nomor WA klien
  const message = 'Halo, saya ingin bertanya tentang program organisasi.'
  const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-whatsapp flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform duration-200"
    >
      <MessageCircle size={26} fill="white" color="white" />
    </a>
  )
}
