import 'server-only'
import { cache } from 'react'
import { site, type SiteInfo } from './site'
const CMS_ENABLED = false
export const getSiteSettings = cache(async ():Promise<SiteInfo> => {
  // ponytail: painel desativado (payload/disabled-admin), então ninguém edita site-settings; o site usa lib/site.ts sem tocar no banco. Ao reativar o painel, troque CMS_ENABLED para true.
  if(!CMS_ENABLED || !process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)return site
  try {
    const { getPayload } = await import('payload')
    const { default: config } = await import('@payload-config')
    const payload=await getPayload({config})
    const settings=await payload.findGlobal({slug:'site-settings',depth:0})
    return {name:settings.siteName || site.name,whatsapp:settings.whatsapp || site.whatsapp,instagram:settings.social?.instagram || site.instagram,location:settings.location || site.location,address:settings.address || site.address}
  }catch{return site}
})
