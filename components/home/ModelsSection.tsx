'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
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
  const [photo, setPhoto] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const photos = selected ? [selected.image, ...selected.gallery] : []
  const step = (delta: number) => setPhoto(i => (i + delta + photos.length) % photos.length)
  const motion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (!selected) return
    const el = dialog.current
    el?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (el && motion()) {
      gsap.fromTo(el, { opacity: 0, y: 60, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .9, ease: 'expo.out' })
      gsap.fromTo(el.querySelector('[data-dialog-photo]'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' })
      gsap.from(el.querySelectorAll('[data-dialog-photo] img'), { scale: 1.3, duration: 1.6, ease: 'expo.out' })
      gsap.from(el.querySelectorAll('[data-dialog-content] > *'), { y: 24, opacity: 0, duration: .8, stagger: .06, delay: .2, ease: 'expo.out' })
    }
    return () => { el?.close(); document.body.style.overflow = previous }
  }, [selected])
  useEffect(() => {
    const img = dialog.current?.querySelector('[data-dialog-photo] img')
    if (photo && img && motion()) gsap.fromTo(img, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: .6, ease: 'expo.out' })
  }, [photo])
  const close = () => {
    const el = dialog.current
    if (!el || !motion()) return setSelected(null)
    gsap.to(el, { opacity: 0, y: 40, scale: .97, duration: .45, ease: 'power3.in', onComplete: () => { gsap.set(el, { clearProps: 'all' }); setSelected(null) } })
  }
  return <Section id="modelos" spacing="lg"><Container><div className={s.models_home_layout}>
    <div className={s.models_home_content} data-reveal>
      <Heading size="h3">Um novo jeito<br/>de <span>chegar lá.</span></Heading>
      <Text>Cada rotina pede uma companhia. Descubra a elétrica que combina com a sua.</Text>
      <Button href={site.whatsapp} target="_blank" rel="noopener noreferrer" variant="tertiary" size="sm" className={s.models_home_help}>Ainda em dúvida? Fale com a equipe <Icon name="arrow"/></Button>
    </div>
    <div className={s.models_home_grid}>{products.map(p => <article key={p.id} className={s.models_home_item} data-reveal>
      <div className={s.models_home_panel} data-img>
        <Image src={p.image} alt={p.alt} fill sizes="(max-width: 768px) 85vw, 30vw" placeholder="blur" className={s.models_home_image}/>
        <div className={s.models_home_chip} data-theme="light" data-float>
          <span className={s.models_home_chip_icon}><Icon name="bolt"/></span>
          <span className={s.models_home_chip_text}><strong>{p.name}</strong><span><i/>{p.category === 'Bikes' ? 'E-bike' : 'Scooter'}</span></span>
          <button type="button" onClick={() => { setPhoto(0); setSelected(p) }} aria-label={`Ver detalhes da ${p.name}`}>Detalhes</button>
        </div>
      </div>
      <Heading as="h3" size="h6">{p.label}</Heading>
      <Text>{p.description}</Text>
    </article>)}</div>
    <dialog ref={dialog} className={s.models_home_dialog} onCancel={e=>{e.preventDefault();close()}} onKeyDown={e=>{if(photos.length>1&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))step(e.key==='ArrowLeft'?-1:1)}} onClick={e=>{if(e.target===e.currentTarget)close()}} aria-labelledby="model-title" data-theme="light">{selected && <div className={s.models_home_dialog_inner}><div className={s.models_home_dialog_photo} data-dialog-photo><Image key={photo} src={photos[photo]} alt={photo ? `${selected.name}, foto ${photo + 1} de ${photos.length}` : selected.alt} fill sizes="(max-width: 768px) 90vw, 40vw" placeholder={photo ? 'empty' : 'blur'}/>{photos.length > 1 && <div className={s.models_home_dialog_nav}><Button onClick={() => step(-1)} size="sm" variant="secondary" aria-label="Foto anterior"><Icon name="back"/></Button><span className={s.models_home_dialog_count} aria-live="polite">{photo + 1} / {photos.length}</span><Button onClick={() => step(1)} size="sm" variant="secondary" aria-label="Próxima foto"><Icon name="arrow"/></Button></div>}</div><div className={s.models_home_dialog_content} data-dialog-content><div className={s.models_home_close}><Button onClick={close} size="sm" variant="secondary" aria-label="Fechar detalhes"><Icon name="close"/></Button></div><Text size="sm">{selected.category.toUpperCase()} / ELEVA MOBI</Text><Heading id="model-title" size="h3">{selected.name}</Heading><Text>{selected.description}</Text><ul>{selected.details.map(detail=><li key={detail}><Icon name="check"/>{detail}</li>)}</ul><Text size="sm">Consulte com a equipe os valores, as cores, a disponibilidade e a ficha técnica da versão desejada.</Text><Button href={site.whatsapp} target="_blank" rel="noopener noreferrer">Tenho interesse <Icon name="chat"/></Button><a href={selected.source} target="_blank" rel="noopener noreferrer" className={s.models_home_source}>Ver no Instagram da Mobi ↗</a></div></div>}</dialog>
  </div></Container></Section>
}
