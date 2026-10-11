'use client'
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
export function useGSAP(callback: (context: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }) => void | (() => void)) {
  const latest = useRef(callback)
  latest.current = callback
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let cleanup: void | (() => void)
      const context = gsap.context(() => { cleanup = latest.current({ gsap, ScrollTrigger }) })
      return () => { cleanup?.(); context.revert() }
    })
    return () => media.revert()
  }, [])
}
