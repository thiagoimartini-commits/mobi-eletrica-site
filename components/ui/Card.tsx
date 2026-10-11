import { cn } from '@/lib/utils'
import s from './Card.module.css'
export function Card({ className, hoverable, ...props }: React.HTMLAttributes<HTMLDivElement> & { hoverable?: boolean }) {
  return <div className={cn(s.card, hoverable && s['card--hoverable'], className)} {...props} />
}
