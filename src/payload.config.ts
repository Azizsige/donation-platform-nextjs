import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

// Collections
import Users from './collections/Users'
import Program from './collections/Program'
import Kegiatan from './collections/Kegiatan'
import Campaign from './collections/Campaign'
import Donasi from './collections/Donasi'
import Blog from './collections/Blog'
import Galeri from './collections/Galeri'
import Tim from './collections/Tim'
import Media from './collections/Media'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
  },
  collections: [Users, Program, Kegiatan, Campaign, Donasi, Blog, Galeri, Tim, Media],
  editor: lexicalEditor({}),
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
