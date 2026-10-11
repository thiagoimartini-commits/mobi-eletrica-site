import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { site as defaultSite, type SiteInfo } from '@/lib/site'
import s from './StoreSection.module.css'

const steps = ['Agende pelo WhatsApp', 'Escolha os modelos que quer testar', 'Sinta na prática antes de decidir']

export function StoreSection({ site = defaultSite }: { site?: SiteInfo }) {
  const [street, ...rest] = site.address.split('\n')
  const query = encodeURIComponent(site.address.replace(/\n/g, ', '))
  return <Section id="loja" theme="dark" spacing="lg"><Container><div className={s.store_home_layout}>
    <div className={s.store_home_content} data-reveal>
      <Heading>Venha conhecer.<br/><span>Faça um test ride.</span></Heading>
      <Text size="lg">Na loja você vê de perto, tira suas dúvidas com a equipe e experimenta a elétrica antes de levar.</Text>
      <ul className={s.store_home_steps}>{steps.map(step => <li key={step}><Icon name="check"/>{step}</li>)}</ul>
      <address className={s.store_home_address}><span className={s.store_home_address_icon}><Icon name="pin"/></span><span><strong>{street}</strong>{rest.map(line => <span key={line}>{line.replace(/(\d{5})-(\d{3})/, '$1\u2011$2')}</span>)}</span></address>
      <div className={s.store_home_actions}>
        <Button href={site.whatsapp} target="_blank" rel="noopener noreferrer">Agendar test ride <Icon name="chat"/></Button>
        <Button href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer" variant="secondary">Como chegar <Icon name="diagonal"/></Button>
      </div>
    </div>
    <div className={s.store_home_map} data-reveal>
      <iframe src={`https://www.google.com/maps?q=${query}&output=embed`} title={`Mapa da loja ${site.name}: ${site.address.replace(/\n/g, ', ')}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
    </div>
  </div></Container></Section>
}
