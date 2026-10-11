'use client'
import { useEffect, useState } from 'react'
import { Container } from './Container'
import { Logo } from './Logo'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { site as defaultSite, type SiteInfo } from '@/lib/site'
import s from './Nav.module.css'
const links = [['Modelos', '#modelos'], ['Por que elétrica?', '#vantagens'], ['Universo Mobi', '#universo'], ['Dúvidas', '#duvidas']]
export function Nav({ site = defaultSite }: { site?: SiteInfo }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return <header className={cn(s.nav, open && s.nav__open)} data-theme="dark">
    <a className={s.nav__skip} href="#conteudo">Pular para o conteúdo</a>
    <Container><div className={s.nav__inner}><div className={s.nav__left}><Logo/><nav aria-label="Navegação principal" className={s.nav__links}>{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav></div><div className={s.nav__contact}><Button href="#modelos" variant="secondary" size="sm">Ver as bikes</Button></div><div className={s.nav__toggle}><Button size="sm" variant="secondary" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu-mobile"><Icon name={open ? 'close' : 'menu'}/></Button></div></div>
    {open && <nav id="menu-mobile" className={s.nav__mobile} aria-label="Navegação móvel">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<Icon name="arrow"/></a>)}<Button href={site.whatsapp} target="_blank" rel="noopener noreferrer">Conversar no WhatsApp <Icon name="chat"/></Button></nav>}</Container>
  </header>
}
