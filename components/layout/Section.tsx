import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import s from './Section.module.css'
export function Section({ theme = 'light', spacing = 'md', className, ...props }: ComponentProps<'section'> & { theme?: 'light' | 'dark' | 'brand' | 'light-brand' | 'dark-brand'; spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' }) {
  return <section data-theme={theme} className={cn(s.section, s[`section--${spacing}`], className)} {...props} />
}
