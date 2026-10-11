import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import config from '@payload-config'
import { importMap } from '../importMap'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import s from './page.module.css'
type Props = {params:Promise<{segments:string[]}>;searchParams:Promise<Record<string,string|string[]>>}
export function generateMetadata(props:Props) { if(!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)return {title:'Painel | Eleva Mobi'};return generatePageMetadata({config,...props}) }
export default function Page(props:Props) {
  if(!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET)return <main><Section><Container><div className={s.setup__content}><Heading as="h1" size="h2">Painel Eleva Mobi</Heading><Text>A estrutura do painel está pronta. Configure DATABASE_URL e PAYLOAD_SECRET para conectar o banco e ativar o acesso administrativo.</Text><Text>As variáveis para mídia e notificações estão documentadas em .env.example. Nenhum upload será salvo no disco local.</Text><Button href="/">Voltar ao site</Button></div></Container></Section></main>
  return RootPage({config,importMap,...props})
}
