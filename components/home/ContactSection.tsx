import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { site as defaultSite, type SiteInfo } from '@/lib/site'
import s from './ContactSection.module.css'
export function ContactSection({ site = defaultSite }: { site?: SiteInfo }) {
  return <Section id="contato" theme="brand" spacing="md"><Container><div className={s.contact_home_layout}><div className={s.contact_home_content} data-reveal><Text size="sm">SEU PRÓXIMO MOVIMENTO COMEÇA AQUI.</Text><Heading size="h1">Bora de Mobi?</Heading><Text size="lg">Conte como é a sua rotina.<br/>A gente encontra a elétrica que combina com você.</Text></div><div className={s.contact_home_actions} data-reveal><Button href={site.whatsapp} target="_blank" rel="noopener noreferrer" size="lg">Vamos conversar <Icon name="diagonal"/></Button><Text size="sm"><Icon name="chat"/> Atendimento pelo WhatsApp oficial</Text></div></div></Container></Section>
}
