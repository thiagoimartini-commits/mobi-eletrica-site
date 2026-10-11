'use client'
import { useGSAP } from '@/hooks/useGSAP'

// Site-wide motion: nav intro, smooth anchor scrolling and scroll reveals for [data-reveal] / [data-bar].
// Runs only without prefers-reduced-motion (useGSAP); otherwise anchors jump natively and nothing is hidden.
export function Motion() {
  useGSAP(({ gsap, ScrollTrigger }) => {
    gsap.from('header', { y: -24, opacity: 0, duration: 1, delay: .1, ease: 'power3.out' })

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a')
      if (!link?.hash || link.pathname !== location.pathname || link.target) return
      const target = document.querySelector(link.hash)
      if (!target) return
      event.preventDefault()
      gsap.to(window, { scrollTo: { y: target, autoKill: true }, duration: 1.2, ease: 'power3.inOut' })
      history.pushState(null, '', link.hash)
    }
    document.addEventListener('click', onClick)

    gsap.set('[data-reveal]', { opacity: 0, y: 48 })
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%',
      once: true,
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: .1, ease: 'power3.out', overwrite: true }),
    })
    gsap.utils.toArray<HTMLElement>('[data-bar]').forEach(bar => gsap.from(bar, { scaleX: 0, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: bar, start: 'top 90%', once: true } }))

    return () => document.removeEventListener('click', onClick)
  })
  return null
}
