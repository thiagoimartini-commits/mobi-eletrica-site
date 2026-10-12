'use client'
import { useGSAP } from '@/hooks/useGSAP'
import { ScrollSmoother, SplitText } from '@/lib/gsap'
import { introDelay, introSeen, markIntroSeen } from '@/lib/motion'

// Site-wide motion. Runs only without prefers-reduced-motion (useGSAP); otherwise the page is static,
// anchors jump natively, the intro curtain is hidden by CSS and nothing starts hidden.
//   · opening curtain (logo draws, curtain lifts) + page-to-page curtain
//   · ScrollSmoother inertia scrolling, eased anchor scrolling
//   · h2 / [data-split] lines rise from a mask, [data-reveal] fades up in batches
//   · [data-img] photos: clip reveal, zoom-out, scroll parallax, hover zoom
//   · [data-bar] fills, [data-count] counts up, FAQ <details> open/close, press feedback
const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export function Motion() {
  useGSAP(({ gsap, ScrollTrigger }) => {
    const smoother = ScrollSmoother.get()
    const delay = introDelay()

    // Opening curtain
    const intro = document.querySelector<HTMLElement>('[data-intro]')
    if (intro) {
      const paths = intro.querySelectorAll<SVGPathElement>('[data-intro-path]')
      const tl = gsap.timeline({ onComplete: () => { gsap.set(intro, { visibility: 'hidden' }); markIntroSeen() } })
      if (!introSeen()) {
        paths.forEach(path => { const length = path.getTotalLength(); gsap.set(path, { strokeDasharray: length, strokeDashoffset: length }) })
        tl.to(paths, { strokeDashoffset: 0, duration: .9, stagger: .15, ease: 'power2.inOut' })
          .from('[data-intro-word]', { xPercent: -30, opacity: 0, duration: .7, ease: 'power3.out' }, .35)
      } else gsap.set(intro.firstElementChild, { opacity: 0 })
      tl.to(intro.firstElementChild, { y: -30, opacity: 0, duration: .45, ease: 'power2.in' }, Math.max(0, delay - .3))
        .to(intro, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, delay)
    }
    const header = document.querySelector('header')
    if (header) gsap.from(header, { y: -30, opacity: 0, duration: 1, delay: delay + .5, ease: 'power3.out' })

    // Links: eased scroll for anchors, curtain transition for other pages
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a')
      if (!link || link.target || link.hasAttribute('download') || event.metaKey || event.ctrlKey || event.shiftKey || link.origin !== location.origin) return
      if (link.pathname === location.pathname && link.hash) {
        const target = document.querySelector(link.hash)
        if (!target) return
        event.preventDefault()
        if (smoother) gsap.to(smoother, { scrollTop: smoother.offset(target, 'top top'), duration: 1.4, ease: 'expo.inOut' })
        else gsap.to(window, { scrollTo: target, duration: 1.4, ease: 'expo.inOut' })
        history.pushState(null, '', link.hash)
      } else if (intro && link.pathname !== location.pathname) {
        event.preventDefault()
        gsap.set(intro, { visibility: 'visible', yPercent: 100 })
        gsap.set(intro.firstElementChild, { opacity: 0 })
        gsap.to(intro, { yPercent: 0, duration: .8, ease: 'expo.inOut', onComplete: () => { location.href = link.href } })
      }
    }
    document.addEventListener('click', onClick)
    if (location.hash) { const target = document.querySelector(location.hash); if (target) gsap.delayedCall(delay + .2, () => smoother?.scrollTo(target, true, 'top top')) }

    // Press feedback on every link and button
    let pressed: Element | null = null
    const down = (event: PointerEvent) => { pressed = (event.target as Element).closest?.('a, button, summary') ?? null; if (pressed) gsap.to(pressed, { scale: .97, duration: .15, ease: 'power2.out' }) }
    const up = () => { if (pressed) gsap.to(pressed, { scale: 1, duration: .6, ease: 'elastic.out(1, .5)' }); pressed = null }
    document.addEventListener('pointerdown', down); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up)

    // Headings: lines rise out of a mask
    const splits = gsap.utils.toArray<HTMLElement>('#smooth-content section:not(#inicio) h2, [data-split]').map(el => SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: self => gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
    }))
    const words = gsap.utils.toArray<HTMLElement>('[data-split-chars]').map(el => SplitText.create(el, {
      type: 'words,chars', mask: 'words',
      onSplit: self => gsap.from(self.chars, { yPercent: 120, duration: 1, stagger: .025, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }),
    }))

    // Blocks fade up in batches
    gsap.set('[data-reveal]', { opacity: 0, y: 60 })
    ScrollTrigger.batch('[data-reveal]', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, stagger: .12, ease: 'expo.out', overwrite: true }) })

    // Photos: clip reveal + zoom out, then scroll parallax and hover zoom
    const hovers = gsap.utils.toArray<HTMLElement>('[data-img]').map(wrap => {
      const img = wrap.querySelector('img')
      gsap.fromTo(wrap, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: wrap, start: 'top 88%', once: true } })
      if (!img) return () => {}
      gsap.fromTo(img, { scale: 1.45 }, { scale: 1.12, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: wrap, start: 'top 88%', once: true } })
      gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } })
      const float = wrap.querySelector('[data-float]')
      const enter = () => { gsap.to(img, { scale: 1.2, duration: 1.2, ease: 'expo.out', overwrite: 'auto' }); if (float) gsap.to(float, { y: -8, duration: .8, ease: 'expo.out' }) }
      const leave = () => { gsap.to(img, { scale: 1.12, duration: 1.2, ease: 'expo.out', overwrite: 'auto' }); if (float) gsap.to(float, { y: 0, duration: .8, ease: 'expo.out' }) }
      wrap.addEventListener('mouseenter', enter); wrap.addEventListener('mouseleave', leave)
      return () => { wrap.removeEventListener('mouseenter', enter); wrap.removeEventListener('mouseleave', leave) }
    })

    // Bars fill, numbers count up
    gsap.utils.toArray<HTMLElement>('[data-bar]').forEach(bar => gsap.from(bar, { scaleX: 0, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 90%', once: true } }))
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach(el => {
      const value = Number(el.dataset.count), counter = { value: 0 }
      gsap.to(counter, { value, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { el.textContent = brl(counter.value) }, onComplete: () => { el.textContent = brl(value) } })
    })

    // FAQ: animated open/close, one open at a time
    const toggle = (details: HTMLDetailsElement, open: boolean) => {
      const body = details.querySelector<HTMLElement>(':scope > :not(summary)'), icon = details.querySelector('summary svg')
      if (!body) return
      gsap.to(icon, { rotation: open ? 45 : 0, duration: .5, ease: 'expo.out' })
      if (open) {
        details.open = true
        gsap.fromTo(body, { height: 0, opacity: 0, overflow: 'hidden' }, { height: 'auto', opacity: 1, duration: .7, ease: 'expo.out', clearProps: 'height,opacity,overflow', onComplete: () => ScrollTrigger.refresh() })
      } else gsap.to(body, { height: 0, opacity: 0, overflow: 'hidden', duration: .5, ease: 'expo.inOut', onComplete: () => { details.open = false; gsap.set(body, { clearProps: 'height,opacity,overflow' }); ScrollTrigger.refresh() } })
    }
    const onSummary = (event: MouseEvent) => {
      const summary = (event.target as Element).closest?.('details > summary')
      const details = summary?.parentElement as HTMLDetailsElement | undefined
      if (!details) return
      event.preventDefault()
      if (!details.open) details.parentElement?.querySelectorAll<HTMLDetailsElement>(':scope > details[open]').forEach(other => toggle(other, false))
      toggle(details, !details.open)
    }
    document.addEventListener('click', onSummary)

    return () => {
      document.removeEventListener('click', onClick); document.removeEventListener('click', onSummary)
      document.removeEventListener('pointerdown', down); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up)
      hovers.forEach(off => off()); splits.forEach(split => split.revert()); words.forEach(split => split.revert())
    }
  })
  return null
}
