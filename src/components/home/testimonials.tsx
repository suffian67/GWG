
import { Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

// Placeholder reviews — replace with genuine client testimonials before launch.
const testimonials = [
  {
    quote: 'My skin has never looked so fresh. The Korean Glass Glow facial was pure bliss from start to finish.',
    name: 'Client review',
  },
  {
    quote: 'Such a calm, welcoming space. The hot stone massage melted away weeks of tension.',
    name: 'Client review',
  },
  {
    quote: 'Dr. Somia took the time to understand my skin and recommended exactly what I needed.',
    name: 'Client review',
  },
]

export function Testimonials() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Kind Words"
          title="What our clients say"
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col gap-6 rounded-2xl border border-ink-foreground/15 p-8">
                <div className="flex gap-1 text-rose" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="size-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="flex-1 font-serif text-2xl italic leading-snug">
                  {`"${t.quote}"`}
                </blockquote>

                <figcaption className="text-xs uppercase tracking-[0.25em] text-ink-foreground/60">
                  {t.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
