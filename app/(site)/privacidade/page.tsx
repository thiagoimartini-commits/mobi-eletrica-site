import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { site } from '@/lib/site'
import s from './page.module.css'
export const metadata = { title: 'Privacidade' }
export default function PrivacyPage() { return <main><Section spacing="md"><Container size="sm"><div className={s.privacy__content}><Button href="/" variant="tertiary" size="sm">← Voltar ao site</Button><Heading as="h1" size="h2">Sua privacidade</Heading><Text>Este site apresenta os modelos e os canais de contato da Eleva Mobi. A navegação pública não exige cadastro.</Text><Heading as="h2" size="h5">Contato por WhatsApp e Instagram</Heading><Text>Ao acessar esses canais, você passa a utilizar serviços externos, sujeitos às respectivas políticas de privacidade. As informações que você enviar à equipe serão usadas para responder à sua solicitação.</Text><Heading as="h2" size="h5">Estimativa de economia</Heading><Text>A estimativa de economia exibida no site é apenas informativa e não coleta nenhum dado seu.</Text><Heading as="h2" size="h5">Cookies e dados técnicos</Heading><Text>Esta versão não instala ferramentas de publicidade ou análise de comportamento. O serviço de hospedagem pode processar registros técnicos necessários para disponibilizar e proteger o site.</Text><Heading as="h2" size="h5">Fale com a Mobi</Heading><Text>Para dúvidas sobre informações que você compartilhou ou solicitações sobre seus dados, entre em contato pelo canal oficial.</Text><Button href={site.whatsapp} target="_blank" rel="noopener noreferrer">Falar com a equipe</Button></div></Container></Section></main> }
