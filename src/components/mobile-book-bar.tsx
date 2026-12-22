import { Link } from 'react-router-dom'
import { CalendarHeart, Phone } from 'lucide-react'
import { site } from '@/lib/site'

export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-card md:hidden">
      <a
        href={site.phoneHref}
        className="flex h-16 items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-foreground"
      >
        <Phone className="size-4" aria-hidden="true" />
        Call
      </a>

      <Link
        to={site.bookHref}
        className="flex h-16 items-center justify-center gap-2 bg-primary text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground"
      >
        <CalendarHeart className="size-4" aria-hidden="true" />
        Book Now
      </Link>
    </div>
  )
}