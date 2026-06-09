import type { CollectionConfig } from 'payload'

const Campaign: CollectionConfig = {
  slug: 'campaign',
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
      name: 'target',
      type: 'number',
      required: true,
      admin: {
        description: 'Target donasi dalam Rupiah. Contoh: 10000000',
      },
    },
    {
      name: 'collected',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Total terkumpul — diupdate otomatis via webhook Midtrans',
      },
    },
    {
      name: 'deadline',
      type: 'date',
      required: true,
    },
    {
      name: 'program',
      type: 'relationship',
      relationTo: 'program',
      required: true,
      admin: {
        description: 'Program yang terkait dengan campaign ini',
      },
    },
  ],
}

export default Campaign
