import type { CollectionConfig } from 'payload'
import { authenticated } from '../access'
export const Posts: CollectionConfig = {
  slug: 'posts', labels: { singular: 'Artigo', plural: 'Artigos' },
  admin: { useAsTitle: 'title', description: 'Escreva novidades e guias. Rascunhos ficam privados; publique quando estiver pronto.' },
  access: { read: ({ req }) => req.user ? true : { status: { equals: 'published' } }, create: authenticated, update: authenticated, delete: authenticated },
  versions: { drafts: true },
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, validate: (value: string | null | undefined) => !value || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) || 'Use letras minúsculas, números e hífens.' },
    { name: 'excerpt', label: 'Resumo', type: 'textarea' },
    { name: 'coverImage', label: 'Capa', type: 'upload', relationTo: 'media' },
    { name: 'content', label: 'Conteúdo', type: 'richText', required: true },
    { name: 'publishedAt', label: 'Data de publicação', type: 'date' },
    { name: 'status', label: 'Status público', type: 'select', defaultValue: 'draft', required: true, options: [{label:'Rascunho',value:'draft'},{label:'Publicado',value:'published'},{label:'Arquivado',value:'archived'}] },
    { name: 'seo', label: 'Busca e compartilhamento', type: 'group', fields: [{name:'metaTitle',label:'Título SEO',type:'text'},{name:'metaDescription',label:'Descrição SEO',type:'textarea'},{name:'ogImage',label:'Imagem de compartilhamento',type:'upload',relationTo:'media'}] },
  ],
}
