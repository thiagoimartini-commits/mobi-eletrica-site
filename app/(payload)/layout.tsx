import type { ServerFunctionClient } from 'payload'
import { RootLayout, handleServerFunctions } from '@payloadcms/next/layouts'
import config from '@payload-config'
import { importMap } from './admin/importMap'
import '@payloadcms/next/css'
import '@/styles/globals.css'
export default function Layout({children}:{children:React.ReactNode}) {
  const serverFunction: ServerFunctionClient = async args => { 'use server'; if(!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)throw new Error('CMS não configurado'); return handleServerFunctions({...args,config,importMap}) }
  if(!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)return <html lang="pt-BR" data-theme="light"><body>{children}</body></html>
  return <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>{children}</RootLayout>
}
