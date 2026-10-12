import { Container } from './Container'
import { Logo } from './Logo'
import { Text } from '@/components/ui/Text'
import { Icon } from '@/components/ui/Icon'
import { site as defaultSite, type SiteInfo } from '@/lib/site'
import s from './Footer.module.css'
export function Footer({ site = defaultSite }: { site?: SiteInfo }) {
  return <footer className={s.footer} data-theme="dark"><Container><div className={s.footer__top}><div><Logo/><Text size="sm">Economia, praticidade e liberdade.<br/>Um novo jeito de viver a cidade.</Text></div><nav aria-label="Navegação do rodapé"><a href="#modelos">Encontre sua Mobi</a><a href="#vantagens">Por que elétrica?</a><a href="#universo">Universo Mobi</a><a href="#duvidas">Dúvidas frequentes</a></nav><div className={s.footer__contact}><Text size="sm"><Icon name="pin"/> {site.location}</Text><a href={site.instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram"/> @mobi.eletrica <Icon name="diagonal"/></a><a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="chat"/> Fale com a equipe <Icon name="diagonal"/></a></div></div><div className={s.footer__word} aria-hidden="true" data-split-chars>VIVA EM MOVIMENTO<span>↗</span></div><div className={s.footer__bottom}><Text size="sm">© {new Date().getFullYear()} Eleva Mobi. Todos os direitos reservados.</Text><a href="/privacidade">Privacidade</a><a href="#inicio">Voltar ao topo ↑</a></div></Container></footer>
}
