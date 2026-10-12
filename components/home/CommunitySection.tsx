import Image from 'next/image'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { site as defaultSite, type SiteInfo } from '@/lib/site'
import clienteImage from '@/public/images/cliente-mobi.jpg'
import scooterImage from '@/public/images/scooter.jpg'
import s from './CommunitySection.module.css'
export function CommunitySection({ site = defaultSite }: { site?: SiteInfo }) {
  return <Section id="universo" spacing="lg"><Container><div className={s.community_home_layout}><div className={s.community_home_content}><div data-reveal><Heading>Floripa pede<br/>uma <span>Mobi.</span></Heading></div><div className={s.community_home_intro} data-reveal><Text size="lg">A cidade muda quando você muda o jeito de se mover.</Text><Text>Somos a Eleva Mobi. Bikes, scooters e a vontade de ver mais gente vivendo Florianópolis com economia, praticidade e liberdade.</Text><Button href={site.instagram} target="_blank" rel="noopener noreferrer" variant="tertiary" size="sm"><Icon name="instagram"/> Acompanhe @mobi.eletrica <Icon name="diagonal"/></Button></div></div><div className={s.community_home_gallery}><a href="https://www.instagram.com/mobi.eletrica/p/DeO_1hNR5wx/" target="_blank" rel="noopener noreferrer" className={s.community_home_photo} data-img><Image src={clienteImage} alt="Cliente da Eleva Mobi com sua nova scooter elétrica" fill sizes="(max-width: 768px) 100vw, 40vw" placeholder="blur"/><span data-float>Mais uma história em movimento. <Icon name="diagonal"/></span></a><div className={s.community_home_quote} data-theme="light-brand" data-reveal><Icon name="bolt"/><Heading as="h3" size="h3">Liberdade<br/>é escolher<br/>o próprio<br/>caminho.</Heading><Text size="sm">ELEVA MOBI · FLORIANÓPOLIS</Text></div><a href="https://www.instagram.com/mobi.eletrica/p/Ddl2uF9EfBq/" target="_blank" rel="noopener noreferrer" className={s.community_home_photo} data-img><Image src={scooterImage} alt="Scooter preta da Eleva Mobi em um cenário urbano" fill sizes="(max-width: 768px) 100vw, 35vw" placeholder="blur"/><span data-float>Pronta para a sua rotina. <Icon name="diagonal"/></span></a></div></div></Container></Section>
}
