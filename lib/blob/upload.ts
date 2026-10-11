import 'server-only'
import { put } from '@vercel/blob'
import { getPayload } from 'payload'
import { headers } from 'next/headers'
import config from '@payload-config'
export async function uploadFile(file:File) {
  const payload=await getPayload({config})
  const {user}=await payload.auth({headers:await headers()})
  if(!user)throw new Error('Autenticação necessária.')
  if(!process.env.BLOB_READ_WRITE_TOKEN)throw new Error('Vercel Blob não configurado.')
  if(file.size>10*1024*1024 || !['image/jpeg','image/png','image/webp','image/avif','application/pdf'].includes(file.type))throw new Error('Tipo ou tamanho de arquivo não permitido.')
  const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'-')
  return put(`media/${safeName}`,file,{access:'public',addRandomSuffix:true,token:process.env.BLOB_READ_WRITE_TOKEN})
}
