import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

type Props = {
  href?: string
  label?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'outline' | 'light'
  className?: string
}

export function BookLink({
  href = site.bookHref,
  label = 'Book Appointment',
  size = 'md',
  variant = 'solid',
  className,
}: Props) {
  return (
    <Link
      to={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase tracking-[0.18em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        size === 'sm' && 'h-10 px-5 text-[11px]',
        size === 'md' && 'h-12 px-7 text-xs',
        size === 'lg' && 'h-14 px-9 text-sm',
        variant === 'solid' && 'bg-primary text-primary-foreground hover:bg-primary/90',
        variant === 'outline' && 'border border-current hover:bg-foreground/5',
        variant === 'light' && 'bg-ink-foreground text-ink hover:bg-secondary',
        className,
      )}
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}