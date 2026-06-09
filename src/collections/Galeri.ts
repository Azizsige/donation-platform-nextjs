import type { CollectionConfig } from 'payload'

const Galeri: CollectionConfig = {
  slug: 'galeri',
  admin: {
    useAsTitle: 'alt',
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description: 'Deskripsi foto untuk accessibility. Contoh: Pembagian sembako di Surabaya',
      },
    },
    {
      name: 'kegiatan',
      type: 'relationship',
      relationTo: 'kegiatan',
      admin: {
        description: 'Kegiatan yang terkait — opsional',
      },
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      admin: {
        description: 'Tahun foto diambil. Contoh: 2025',
      },
    },
  ],
}

export default Galeri
