import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { pt } from '@payloadcms/translations/languages/pt'
import { Users } from './collections/Users'
import { Posts } from './collections/Posts'
import { Media } from './collections/Media'
import { FormSubmissions } from './collections/FormSubmissions'
import { NotificationRecipients } from './collections/NotificationRecipients'
import { SiteSettings } from './globals/SiteSettings'
const dirname = path.dirname(fileURLToPath(import.meta.url))
export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'unconfigured-cms-routes-are-disabled',
  db: postgresAdapter({pool:{connectionString:process.env.DATABASE_URL || ''},push:false,migrationDir:path.resolve(dirname,'migrations')}),
  editor: lexicalEditor(),
  collections:[Users,Posts,Media,FormSubmissions,NotificationRecipients],
  globals:[SiteSettings],
  admin:{user:'users',meta:{titleSuffix:' | Eleva Mobi'},importMap:{baseDir:path.resolve(dirname,'..')},theme:'dark',components:{beforeDashboard:['@/payload/components/WelcomeDashboard#WelcomeDashboard'],graphics:{Logo:'@/payload/components/AdminGraphics#AdminLogo',Icon:'@/payload/components/AdminGraphics#AdminIcon'}},dashboard:{widgets:[],defaultLayout:[]}},
  i18n:{supportedLanguages:{pt},fallbackLanguage:'pt'},
  plugins:[vercelBlobStorage({enabled:Boolean(process.env.BLOB_READ_WRITE_TOKEN),alwaysInsertFields:true,addRandomSuffix:true,collections:{media:true},token:process.env.BLOB_READ_WRITE_TOKEN || ''})],
  typescript:{outputFile:path.resolve(dirname,'payload-types.ts')},
})
