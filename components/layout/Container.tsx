import { cn } from '@/lib/utils'
import s from './Container.module.css'
export function Container({ children, size = 'main', className }: { children: React.ReactNode; size?: 'main' | 'sm' | 'full'; className?: string }) {
  return <div className={cn(s.container, s[`container--${size}`], className)}>{children}</div>
}
