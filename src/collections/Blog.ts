import type { CollectionConfig } from 'payload'

const Blog: CollectionConfig = {
  slug: 'blog',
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
        description: 'Contoh: tips-donasi-ramadan-2025',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Berita', value: 'berita' },
        { label: 'Tips', value: 'tips' },
        { label: 'Inspirasi', value: 'inspirasi' },
        { label: 'Program', value: 'program' },
      ],
    },
    {
      name: 'featured_image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'published_at',
      type: 'date',
      required: true,
      admin: {
        description: 'Tanggal publish artikel',
      },
    },
  ],
}

export default Blog
