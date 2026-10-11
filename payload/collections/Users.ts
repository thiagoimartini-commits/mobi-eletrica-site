import type { CollectionConfig } from 'payload'
import { authenticated } from '../access'
export const Users: CollectionConfig = {
  slug: 'users', labels: { singular: 'Administrador', plural: 'Administradores' }, auth: true,
  admin: { useAsTitle: 'name', description: 'Pessoas com acesso ao painel da Eleva Mobi.' },
  access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated },
  fields: [{ name: 'name', label: 'Nome', type: 'text', required: true }],
}
