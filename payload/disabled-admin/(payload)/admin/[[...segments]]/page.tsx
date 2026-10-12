import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import config from '@payload-config'
import { importMap } from '../importMap'
import s from './page.module.css'
type Props = {params:Promise<{segments:string[]}>;searchParams:Promise<Record<string,string|string[]>>}
export function generateMetadata(props:Props) { if(!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)return {title:'Painel | Eleva Mobi'};return generatePageMetadata({config,...props}) }
export default function Page(props:Props) {
  if(!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)return <main className={s.setup}><h1>Painel Eleva Mobi</h1><p>A estrutura do painel está pronta. Configure DATABASE_URL e PAYLOAD_SECRET para conectar o banco e ativar o acesso administrativo.</p><p>As variáveis para mídia e notificações estão documentadas em .env.example. Nenhum upload será salvo no disco local.</p><a href="/">Voltar ao site</a></main>
  return RootPage({config,importMap,...props})
}
