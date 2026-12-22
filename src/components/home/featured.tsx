
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getTreatment } from '@/lib/treatments'
import { SectionHeading } from '@/components/section-heading'
import { TreatmentCard } from '@/components/treatment-card'

const featuredSlugs = [
  'korean-glass-glow-facial',
  'hydra-facial',
  '24k-gold-facial',
  'microneedling-exosomes',
  'hydrating-algae-led-combo',
  'ipl-skin-rejuvenation',
]

export function Featured() {
  const items = featuredSlugs.map((s) => getTreatment(s)!).filter(Boolean)

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">

      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Featured Treatments"
          title="Client favourites for a luminous glow"
          description="All face treatments include a consultation and LED light therapy."
        />

        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary hover:underline"
        >
          View full menu
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <li key={t.slug}>
            <TreatmentCard treatment={t} />
          </li>
        ))}
      </ul>

    </section>
  )
}
