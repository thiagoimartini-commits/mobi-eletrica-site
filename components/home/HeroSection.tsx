'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { useGSAP } from '@/hooks/useGSAP'
import { SplitText } from '@/lib/gsap'
import { introDelay } from '@/lib/motion'
import heroImage from '@/public/images/hero.jpg'
import { site as defaultSite, type SiteInfo } from '@/lib/site'
import s from './HeroSection.module.css'

// ponytail: illustrative commute — no specs, prices or range, per docs/fontes.md
const rows = [
  { label: 'Saindo de casa', time: '07:40' },
  { label: 'Fila do posto', chip: 'Pulada', time: '07:44' },
  { label: 'Gasolina no trajeto', chip: 'Zero', time: '07:49' },
]
const typed = 'Estacionando na porta'

export function HeroSection({ site = defaultSite }: { site?: SiteInfo }) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(({ gsap }) => {
    const root = ref.current
    if (!root) return
    const q = gsap.utils.selector(root)
    const delay = introDelay() + .25

    // Entrance: heading lines rise from a mask, then copy, button, photo and cards
    const split = SplitText.create(q('h1'), { type: 'lines', mask: 'lines', autoSplit: true, onSplit: self => gsap.from(self.lines, { yPercent: 110, duration: 1.4, stagger: .12, delay, ease: 'expo.out' }) })
    gsap.from(q('[data-enter]'), { y: 40, opacity: 0, stagger: .12, duration: 1.2, delay: delay + .35, ease: 'expo.out' })
    gsap.fromTo(q('[data-photo]'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, delay: delay - .2, ease: 'expo.inOut' })
    gsap.from(q('[data-photo] img'), { scale: 1.35, duration: 2.6, delay: delay - .2, ease: 'expo.out' })
    gsap.from(q('[data-card]'), { y: 60, opacity: 0, scale: .96, stagger: .15, duration: 1.2, delay: delay + .9, ease: 'expo.out' })

    // Leaving: copy drifts up, photo slides slower than the page
    const scroll = { trigger: root, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to(q('[data-main]'), { y: -80, opacity: .2, ease: 'none', scrollTrigger: scroll })
    gsap.to(q('[data-photo-inner]'), { yPercent: 12, ease: 'none', scrollTrigger: scroll })

    // Pointer parallax on desktop: photo and cards drift in opposite directions
    const media = gsap.matchMedia()
    media.add('(min-width: 1024px) and (pointer: fine)', () => {
      const cards = q('[data-cards]')[0]
      gsap.set(cards, { xPercent: -50, yPercent: -50 })
      const imgX = gsap.quickTo(q('[data-photo] img'), 'x', { duration: 1.2, ease: 'power3.out' }), imgY = gsap.quickTo(q('[data-photo] img'), 'y', { duration: 1.2, ease: 'power3.out' })
      const cardX = gsap.quickTo(cards, 'x', { duration: 1.2, ease: 'power3.out' }), cardY = gsap.quickTo(cards, 'y', { duration: 1.2, ease: 'power3.out' })
      const move = (event: PointerEvent) => { const x = event.clientX / innerWidth - .5, y = event.clientY / innerHeight - .5; imgX(x * -24); imgY(y * -16); cardX(x * 28); cardY(y * 20) }
      root.addEventListener('pointermove', move)
      return () => root.removeEventListener('pointermove', move)
    })

    // Live ride card loop
    gsap.fromTo(q('[data-caret]'), { opacity: 1 }, { opacity: 0, duration: .5, repeat: -1, yoyo: true, ease: 'steps(1)' })
    const tl = gsap.timeline({ delay: delay + 1.6, repeat: -1, repeatDelay: .6 })
    tl.fromTo(q('[data-row]'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .6, stagger: .9, ease: 'expo.out' })
      .fromTo(q('[data-chip]'), { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .5, stagger: .9, ease: 'back.out(3)' }, .5)
      .fromTo(q('[data-typed]'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: `steps(${typed.length})` }, '>-.1')
      .fromTo(q('[data-battery]'), { scaleX: .15 }, { scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, '<')
      .to(q('[data-row]'), { opacity: 0, y: -6, duration: .45, stagger: .05, ease: 'power2.in' }, '+=2.4')
    return () => { split.revert(); media.revert() }
  })
  return <Section ref={ref} id="inicio" theme="dark" spacing="xs" className={s.hero_home_wrap}><Container><div className={s.hero_home_layout}>
    <div className={s.hero_home_content}>
      <div className={s.hero_home_main} data-main>
        <Heading as="h1" size="h2" className={s.hero_home_heading}>Menos trânsito.<br/>Mais <span>vida.</span></Heading>
        <Text size="lg" className={s.hero_home_paragraph} data-enter>Troque a pressa pelo vento no rosto. Bikes e scooters elétricas para viver {site.location.split(' · ')[0]} no seu próprio ritmo, da orla ao centro, sem fila no posto.</Text>
        <div className={s.hero_home_actions} data-enter><Button href="#modelos">Encontre sua Mobi <Icon name="arrow"/></Button></div>
      </div>
    </div>
    <div className={s.hero_home_visual}>
      <div className={s.hero_home_photo} data-photo><div className={s.hero_home_photo_inner} data-photo-inner><Image src={heroImage} alt="Bike elétrica preta sobre a duna, com o mar e a praia de Florianópolis ao fundo" fill sizes="(max-width: 768px) 100vw, 50vw" priority placeholder="blur" className={s.hero_home_image}/></div></div>
      <div className={s.hero_home_cards} data-cards data-theme="light" aria-label="Exemplo de trajeto com uma elétrica Mobi" role="img">
        <div className={s.hero_home_card} data-card>
          <div className={s.hero_home_card_head}><span className={s.hero_home_card_badge}><Icon name="bolt"/></span><span><strong>Seu trajeto de hoje</strong><span>Casa → Trabalho · {site.location}</span></span></div>
          <ul className={s.hero_home_card_list}>
            {rows.map(r => <li key={r.label} className={s.hero_home_card_row} data-row><span>{r.label}{r.chip && <em className={s.hero_home_card_chip} data-chip>{r.chip}</em>}</span><span>{r.time}</span></li>)}
            <li className={s.hero_home_card_row} data-row data-active><span><span data-typed>{typed}</span><i className={s.hero_home_card_caret} data-caret/></span><span>07:52</span></li>
          </ul>
        </div>
        <div className={s.hero_home_card} data-card>
          <div className={s.hero_home_card_charge}><span className={s.hero_home_card_badge}><Icon name="battery"/></span><span>Recarregar. Sair. Repetir.</span></div>
          <span className={s.hero_home_card_meter}><span data-battery/></span>
        </div>
      </div>
    </div>
  </div></Container></Section>
}
