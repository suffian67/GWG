import { Flower2, Heart, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const pillars = [
  {
    icon: Sparkles,
    title: 'Sleek & Minimalist',
    text: "We offer modern, results-driven treatments that prioritize your skin's health and natural beauty. Simplicity, science, and serenity — all in one place.",
  },
  {
    icon: Heart,
    title: 'Friendly & Empowering',
    text: "We're here to help you love the skin you're in. From rejuvenating facials to advanced treatments, our goal is to boost your glow — and your confidence — with care that feels personal, not clinical.",
  },
  {
    icon: Flower2,
    title: 'Calm & Holistic',
    text: 'We combine advanced skincare therapies with a holistic approach to beauty and wellness. Every treatment is designed to help you feel lighter, brighter, and beautifully balanced — inside and out.',
  },
]

export function Approach() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        align="center"
        eyebrow="Our Approach"
        title="Simplicity, science & serenity"
      />

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {pillars.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex flex-col gap-5 rounded-2xl bg-card p-8 ring-1 ring-border"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>

            <h3 className="font-serif text-3xl">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}