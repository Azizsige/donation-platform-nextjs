import type { CollectionConfig } from 'payload'

const Program: CollectionConfig = {
  slug: 'program',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'URL-friendly version of the title. Contoh: program-beasiswa',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Edukasi', value: 'edukasi' },
        { label: 'Sosial', value: 'sosial' },
        { label: 'Kesehatan', value: 'kesehatan' },
        { label: 'Lingkungan', value: 'lingkungan' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'aktif',
      options: [
        { label: 'Aktif', value: 'aktif' },
        { label: 'Selesai', value: 'selesai' },
        { label: 'Draft', value: 'draft' },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'stats',
      type: 'json',
      admin: {
        description: 'Contoh: {"penerima": 120, "lokasi": "Surabaya"}',
      },
    },
  ],
}

export default Program
