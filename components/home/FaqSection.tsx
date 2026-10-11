import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { site as defaultSite, type SiteInfo } from '@/lib/site'
import s from './FaqSection.module.css'
const questions = [
  ['Qual modelo combina com a minha rotina?', 'Conte à equipe sobre seus trajetos, as distâncias, as subidas e o que você espera da sua elétrica. Assim, fica mais fácil comparar os modelos e escolher com segurança.'],
  ['Como funciona a recarga?', 'A recarga é feita com o carregador compatível com a bateria do modelo. O tempo, a voltagem e a possibilidade de remover a bateria variam entre versões. A equipe explica os cuidados e as orientações do fabricante antes da compra.'],
  ['Qual é a autonomia de uma elétrica?', 'Depende do modelo, da bateria, do peso transportado, das subidas e do modo de uso. Consulte a autonomia e a ficha técnica da versão que você deseja com a equipe da Mobi.'],
  ['Posso conhecer os modelos pessoalmente?', 'Sim. A loja fica na Av. Pref. Nelson Martins, 125, Centro, Palhoça, SC. Chame no WhatsApp para confirmar os horários e agendar um test ride.'],
  ['Como consultar valores e formas de pagamento?', 'Fale com a equipe pelo WhatsApp oficial. Você recebe os valores e as condições atualizadas do modelo desejado, além de informações sobre cores e disponibilidade.'],
  ['Como saber sobre garantia e manutenção?', 'Antes de escolher, consulte os termos de garantia do modelo, o plano de revisões e o suporte disponível. A equipe da Mobi orienta você sobre essas informações.'],
]
export function FaqSection({ site = defaultSite }: { site?: SiteInfo }) {
  return <Section id="duvidas" theme="light" spacing="md" className={s.faq_home_wrap}><Container><div className={s.faq_home_layout}><div className={s.faq_home_content} data-reveal><Heading>Boas perguntas.<br/>Caminho livre.</Heading><Text>A gente te ajuda a dar<br/>o próximo passo.</Text><Button href={site.whatsapp} target="_blank" rel="noopener noreferrer" variant="tertiary" size="sm">Tire suas dúvidas <Icon name="arrow"/></Button></div><div className={s.faq_home_questions}>{questions.map(([q,a],index)=><details key={q} className={s.faq_home_item} name="faq" data-reveal><summary><span className={s.faq_home_index}>0{index+1}</span><span>{q}</span><Icon name="plus"/></summary><Text>{a}</Text></details>)}</div></div></Container></Section>
}
