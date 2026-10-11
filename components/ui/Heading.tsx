import { cn } from '@/lib/utils'
import s from './Heading.module.css'
type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
export function Heading({ as: Tag = 'h2', size = 'h2', className, ...props }: React.HTMLAttributes<HTMLHeadingElement> & { as?: Tag; size?: Tag | 'display' }) {
  return <Tag className={cn(s[`heading--${size}`], className)} {...props} />
}
