import type { CollectionConfig } from 'payload'

const Donasi: CollectionConfig = {
  slug: 'donasi',
  admin: {
    useAsTitle: 'donatur_name',
  },
  fields: [
    {
      name: 'donatur_name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      admin: {
        description: 'Nominal donasi dalam Rupiah',
      },
    },
    {
      name: 'campaign',
      type: 'relationship',
      relationTo: 'campaign',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Paid', value: 'paid' },
        { label: 'Failed', value: 'failed' },
        { label: 'Expired', value: 'expired' },
      ],
    },
    {
      name: 'midtrans_id',
      type: 'text',
      admin: {
        description: 'Transaction ID dari Midtrans — diisi otomatis',
      },
    },
  ],
}

export default Donasi
