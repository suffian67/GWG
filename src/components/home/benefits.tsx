
import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { BookLink } from '@/components/book-link'

const benefits = [
  'Boosts brain power',
  'Helps you breathe better',
  'Improves your strength',
  'Helps you focus',
  'Helps give meaning to your day',
]

export function Benefits() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-2 lg:gap-20">

        <div className="flex flex-col gap-8 lg:order-2">
          <SectionHeading
            eyebrow="Benefits of Spa & Massage"
            title="Professional care that goes beyond the surface"
            description="Spa and massage treatments relieve stress, ease muscle tension, and boost circulation. They promote relaxation, improve sleep, and enhance overall well-being."
          />

          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-4 py-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <span className="font-serif text-2xl">{b}</span>
              </li>
            ))}
          </ul>

          <BookLink className="self-start" />
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:order-1">
          <img
            src="/images/home/spa-massage.jpeg"
            alt="Warm stones placed along a client's back during a hot stone massage"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

      </div>
    </section>
  )
}
