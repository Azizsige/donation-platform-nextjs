import type { CollectionConfig } from 'payload'

const Tim: CollectionConfig = {
  slug: 'tim',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'text',
      required: true,
      admin: {
        description: 'Jabatan/posisi. Contoh: Ketua Yayasan',
      },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      defaultValue: 0,
      admin: {
        description: 'Urutan tampil di halaman Tentang. Angka kecil = tampil duluan',
      },
    },
  ],
}

export default Tim
