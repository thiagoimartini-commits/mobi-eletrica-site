import { cn } from '@/lib/utils'
import s from './Text.module.css'
export function Text({ size = 'md', className, ...props }: React.HTMLAttributes<HTMLParagraphElement> & { size?: 'sm' | 'md' | 'lg' }) {
  return <p className={cn(s[`text--${size}`], className)} {...props} />
}
