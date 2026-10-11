'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@/hooks/useGSAP'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { products, site as defaultSite, type SiteInfo } from '@/lib/site'
import s from './ModelsSection.module.css'
export function ModelsSection({ site = defaultSite }: { site?: SiteInfo }) {
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const ref = useRef<HTMLElement>(null)
  useGSAP(({ gsap }) => {
    const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', ref.current)
    const off = panels.map(panel => {
      const img = panel.querySelector('img'), chip = panel.lastElementChild
      const enter = () => { gsap.to(img, { scale: 1.06, duration: .9, ease: 'power3.out' }); gsap.to(chip, { y: -6, duration: .6, ease: 'power3.out' }) }
      const leave = () => { gsap.to(img, { scale: 1, duration: .9, ease: 'power3.out' }); gsap.to(chip, { y: 0, duration: .6, ease: 'power3.out' }) }
      panel.addEventListener('mouseenter', enter); panel.addEventListener('mouseleave', leave)
      return () => { panel.removeEventListener('mouseenter', enter); panel.removeEventListener('mouseleave', leave) }
    })
    return () => off.forEach(fn => fn())
  })
  useEffect(() => {
    if (!selected) return
    const el = dialog.current
    el?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { el?.close(); document.body.style.overflow = previous }
  }, [selected])
  return <Section ref={ref} id="modelos" spacing="lg"><Container><div className={s.models_home_layout}>
    <div className={s.models_home_content} data-reveal>
      <Heading size="h3">Um novo jeito<br/>de <span>chegar lá.</span></Heading>
      <Text>Cada rotina pede uma companhia. Descubra a elétrica que combina com a sua.</Text>
      <Button href={site.whatsapp} target="_blank" rel="noopener noreferrer" variant="tertiary" size="sm" className={s.models_home_help}>Ainda em dúvida? Fale com a equipe <Icon name="arrow"/></Button>
    </div>
    <div className={s.models_home_grid}>{products.map(p => <article key={p.id} className={s.models_home_item} data-reveal>
      <div className={s.models_home_panel} data-panel>
        <Image src={p.image} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 30vw" className={s.models_home_image}/>
        <div className={s.models_home_chip} data-theme="light">
          <span className={s.models_home_chip_icon}><Icon name="bolt"/></span>
          <span className={s.models_home_chip_text}><strong>{p.name}</strong><span><i/>{p.category === 'Bikes' ? 'E-bike' : 'Scooter'}</span></span>
          <button type="button" onClick={() => setSelected(p)} aria-label={`Ver detalhes da ${p.name}`}>Detalhes</button>
        </div>
      </div>
      <Heading as="h3" size="h6">{p.label}</Heading>
      <Text>{p.description}</Text>
    </article>)}</div>
    <dialog ref={dialog} className={s.models_home_dialog} onCancel={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)setSelected(null)}} aria-labelledby="model-title" data-theme="light">{selected && <div className={s.models_home_dialog_inner}><div className={s.models_home_dialog_photo}><Image src={selected.image} alt={selected.alt} fill sizes="(max-width: 768px) 90vw, 40vw"/></div><div className={s.models_home_dialog_content}><div className={s.models_home_close}><Button onClick={()=>setSelected(null)} size="sm" variant="secondary" aria-label="Fechar detalhes"><Icon name="close"/></Button></div><Text size="sm">{selected.category.toUpperCase()} / ELEVA MOBI</Text><Heading id="model-title" size="h3">{selected.name}</Heading><Text>{selected.description}</Text><ul>{selected.details.map(detail=><li key={detail}><Icon name="check"/>{detail}</li>)}</ul><Text size="sm">Consulte com a equipe os valores, as cores, a disponibilidade e a ficha técnica da versão desejada.</Text><Button href={site.whatsapp} target="_blank" rel="noopener noreferrer">Tenho interesse <Icon name="chat"/></Button><a href={selected.source} target="_blank" rel="noopener noreferrer" className={s.models_home_source}>Ver no Instagram da Mobi ↗</a></div></div>}</dialog>
  </div></Container></Section>
}
