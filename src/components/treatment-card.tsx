import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Treatment } from '@/lib/treatments'
import { cn } from '@/lib/utils'

export function TreatmentCard({
  treatment,
  className,
}: {
  treatment: Treatment
  className?: string
}) {
  return (
    <Link
      to={`/services/${treatment.slug}`}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-sm ring-1 ring-border transition-shadow hover:shadow-xl',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={treatment.image}
          alt={treatment.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {treatment.price}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-serif text-2xl leading-tight text-balance">
          {treatment.name}
        </h3>

        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {treatment.summary}
        </p>

        <span className="mt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
          View treatment
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}