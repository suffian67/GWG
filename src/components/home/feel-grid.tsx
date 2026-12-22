
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  {
    name: 'Hydra Facial',
    description:
      'Deeply cleanse, exfoliate and hydrate your skin with a refreshing treatment designed to restore your natural glow.',
    href: '/services/hydra-facial',
    image: '/images/home/services/hydra.jpg',
  },
  {
    name: 'Lymphatic Drainage Massage',
    description:
      'A gentle massage experience designed to support relaxation, circulation and your overall sense of well-being.',
    href: '/services/lymph-massage',
    image: '/images/home/services/drainage.jpg',
  },
  {
    name: 'Medical Grade Facials',
    description:
      'Personalized facial treatments focused on your skin concerns, helping improve skin texture, clarity and radiance.',
    href: '/services/medical-grade-facials',
    image: '/images/home/services/medical.jpg',
  },
  {
    name: 'Microneedling',
    description:
      'A skin-renewing treatment that supports collagen production and helps improve the appearance of texture and fine lines.',
    href: '/services/microneedling',
    image: '/images/home/services/microneedling.jpg',
  },
  {
    name: 'Dermabrasion',
    description:
      'Refresh your complexion with a treatment that exfoliates the skin and helps reveal a smoother, brighter appearance.',
    href: '/services/microdermabrasion',
    image: '/images/home/services/dermabrasion.jpeg',
  },
  {
    name: 'Multi IPL Skin Brightening Treatment',
    description:
      'An advanced light-based treatment designed to target uneven pigmentation and promote a more even-looking skin tone.',
    href: '/services/skin-brightening',
    image: '/images/home/services/skin-brightening.jpeg',
  },
  {
    name: 'Laser Hair Removal',
    description:
      'Enjoy a smoother skin feel with advanced laser technology designed to reduce unwanted hair over time.',
    href: '/services/laser-hair-removal',
    image: '/images/home/services/laser.jpeg',
  },
  {
    name: 'Intense Pulsed Light (IPL) Therapy',
    description:
      'A light-based skin treatment that targets selected skin concerns and helps improve the appearance of your complexion.',
    href: '/services/ipl-therapy',
    image: '/images/home/services/ipl.jpeg',
  },
  {
    name: 'Algae Peel Treatments',
    description:
      'Professional algae-based skin treatments designed to refresh the complexion, improve the appearance of skin texture and enhance natural-looking radiance.',
    href: '/services/algae-peel',
    image: '/images/home/services/algae.jpg',
  },
  {
    name: 'Scalp Rejuvenation & Hair Restoration',
    description:
      'Advanced scalp treatments combining microneedling, hair growth serums, ultrasound and red light therapy to support personalized scalp care.',
    href: '/services/scalp-rejuvenation',
    image: '/images/home/services/scalp.jpeg',
  },
  {
    name: 'Body Treatments & Massage',
    description:
      'Enjoy refreshing body exfoliation, targeted neck and back care, and relaxing full-body massage experiences.',
    href: '/services/body-treatments',
    image: '/images/home/services/massage.jpg',
  },
  {
    name: 'Packages & Special Offers',
    description:
      'Explore curated skincare packages and selected promotional offers across facial treatments, skin rejuvenation and laser hair removal.',
    href: '/services/special-offers',
    image: '/images/home/services/special.webp',
  },
]

export function FeelGrid() {
  return (
    <section id='services' className="relative isolate overflow-hidden bg-[#f0ded8] py-20 md:py-28">
      {/* Decorative background elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 size-[420px] rounded-full bg-white/35 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[480px] rounded-full bg-[#d9aaa0]/30 blur-[110px]"
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-white/50 px-5 py-2">
            <Sparkles className="size-3.5 text-primary" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-primary">
              Discover Our Services
            </span>
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            A little care.
            <span className="block italic text-primary">
              A whole new glow.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            From advanced skin treatments to moments of complete relaxation,
            discover experiences thoughtfully designed to bring out your
            natural beauty and help you feel your very best.
          </p>

          <div className="mx-auto mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-primary/35" />
            <span className="size-1.5 rotate-45 bg-primary/60" />
            <span className="h-px w-12 bg-primary/35" />
          </div>
        </div>

        {/* Treatment cards — unchanged */}
        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {services.map((service) => (
            <li
              key={service.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Image area */}
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* White content area */}
              <div className="flex min-h-[195px] flex-col p-5 sm:p-6">
                <h3 className="font-serif text-xl font-bold leading-[1.2] tracking-[-0.035em] text-[#2a1d1f] sm:text-[1.5rem]">
                  {service.name}
                </h3>

                <p className="mt-2 text-[13px] leading-5 text-muted-foreground">
                  {service.description}
                </p>

                <Link
                  to={service.href}
                  className="mt-auto inline-flex items-center gap-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
                >
                  Explore Treatment
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {/* Bottom section detail */}
        <div className="mt-16 flex flex-col items-center justify-center gap-4 border-t border-primary/15 pt-8 text-center sm:flex-row sm:gap-8">
          <p className="text-sm text-muted-foreground">
            Your skin deserves thoughtful care.
          </p>

          {/* <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-primary transition-colors hover:text-foreground"
          >
            Explore All Treatments
            <ArrowUpRight className="size-4" />
          </Link> */}
        </div>
      </div>
    </section>
  )
}
