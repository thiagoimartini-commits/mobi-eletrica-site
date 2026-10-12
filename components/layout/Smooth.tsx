'use client'
import { useGSAP } from '@/hooks/useGSAP'
import { ScrollSmoother } from '@/lib/gsap'

// Inertia scrolling. Rendered before the page so it exists before any section creates ScrollTriggers.
export function Smooth() {
  useGSAP(() => {
    const smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1, smoothTouch: .1, effects: true })
    return () => smoother.kill()
  })
  return null
}
