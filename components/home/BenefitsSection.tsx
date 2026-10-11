import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Icon } from '@/components/ui/Icon'
import s from './BenefitsSection.module.css'
const benefits = [
  { number: '01', icon: 'bolt' as const, title: 'Menos paradas. Mais possibilidades.', text: 'Deixe o combustível para trás e descubra a praticidade de uma rotina elétrica.' },
  { number: '02', icon: 'sun' as const, title: 'O caminho também é seu.', text: 'Do trabalho ao café, da faculdade à orla. Abra espaço para aproveitar os seus trajetos.' },
  { number: '03', icon: 'chat' as const, title: 'Você escolhe. A gente acompanha.', text: 'Converse com quem entende dos modelos e encontre uma Mobi para o seu dia a dia.' },
]
export function BenefitsSection() {
  return <Section id="vantagens" theme="brand" spacing="md"><Container><div className={s.benefits_home_layout}><div className={s.benefits_home_content} data-reveal><Heading>Sua rotina.<br/>Uma outra<br/>energia.</Heading><div className={s.benefits_home_symbol}><Icon name="bolt"/></div></div><div className={s.benefits_home_list}>{benefits.map(b=><article key={b.number} className={s.benefits_home_item} data-reveal><div className={s.benefits_home_number}>{b.number}<Icon name={b.icon}/></div><div><Heading as="h3" size="h5">{b.title}</Heading><Text>{b.text}</Text></div></article>)}</div></div></Container></Section>
}
