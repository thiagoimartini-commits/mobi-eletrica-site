import type { CollectionConfig } from 'payload'
import { authenticated } from '../access'
export const Media: CollectionConfig = {
  slug: 'media', labels: { singular: 'Arquivo', plural: 'Biblioteca de mídia' },
  admin: { description: 'Imagens e arquivos armazenados no Vercel Blob. Descreva as imagens para acessibilidade.' },
  access: { read: () => true, create: ({req})=>Boolean(req.user && process.env.BLOB_READ_WRITE_TOKEN), update: authenticated, delete: authenticated },
  upload: { disableLocalStorage: true, mimeTypes: ['image/jpeg','image/png','image/webp','image/avif','application/pdf'] },
  fields: [{ name:'alt',label:'Descrição da imagem',type:'text',required:true },{ name:'caption',label:'Legenda',type:'text' }],
}
