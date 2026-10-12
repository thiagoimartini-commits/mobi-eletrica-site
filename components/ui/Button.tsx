'use client'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { useGSAP } from '@/hooks/useGSAP'
import s from './Button.module.css'
type Shared = { variant?: 'primary' | 'secondary' | 'tertiary'; size?: 'sm' | 'md' | 'lg'; children: React.ReactNode; className?: string }
type Props = Shared & ((React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: never }) | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }))
export function Button({ variant = 'primary', size = 'md', className, children, ...props }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(({ gsap }) => {
    const el = ref.current?.firstElementChild
    if (!el) return
    const icon = el.querySelector('svg')
    const enter = () => { gsap.to(el, { y: -2, duration: .4, ease: 'expo.out', overwrite: 'auto' }); if (icon) gsap.to(icon, { x: 4, duration: .5, ease: 'expo.out' }) }
    const leave = () => { gsap.to(el, { y: 0, duration: .5, ease: 'expo.out', overwrite: 'auto' }); if (icon) gsap.to(icon, { x: 0, duration: .5, ease: 'expo.out' }) }
    el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave) }
  })
  const classes = cn(s.btn, s[`btn--${variant}`], s[`btn--${size}`], className)
  return <span ref={ref} className={s.btn__wrap}>{'href' in props && props.href ? <a {...props as React.AnchorHTMLAttributes<HTMLAnchorElement>} className={classes}>{children}</a> : <button type="button" {...props as React.ButtonHTMLAttributes<HTMLButtonElement>} className={classes}>{children}</button>}</span>
}
