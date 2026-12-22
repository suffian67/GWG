
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Gift,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { site } from '@/lib/site'

const packages = [
  {
    number: '01',
    category: 'FACIAL GLOW',
    name: 'Korean Glass Glow Facial',
    subtitle: 'Oxygenceuticals Astrodome Treatment',
    description:
      'A multi-session facial experience designed to support hydrated, refreshed-looking skin and a luminous complexion.',
    price: '$450',
    detail: 'Package of 3 sessions',
    image: '/images/medical/serum.jpeg',
    href: '/services/hydro-facial',
    features: [
      'Three facial treatment sessions',
      'Advanced Korean-inspired skincare',
      'A focus on hydration and radiance',
    ],
  },
  {
    number: '02',
    category: 'SKIN RESURFACING',
    name: 'BioRePeel Facial',
    subtitle: 'A refreshing skin renewal experience',
    description:
      'A course of three BioRePeel treatments designed to improve the appearance of skin texture and reveal a fresher-looking complexion.',
    price: '$350',
    detail: 'Package of 3 sessions',
    image: '/images/dermabrasion/biorepeel.jpeg',
    href: '/services/dermabrasion-skin-resurfacing',
    features: [
      'Three BioRePeel sessions',
      'Skin texture-focused treatment',
      'A planned course of treatments',
    ],
  },
  {
    number: '03',
    category: 'GLOW PACKAGE',
    name: 'Glow Starter Package',
    subtitle: 'Chemical Peel + LED Therapy',
    description:
      'A three-session combination of chemical peel treatments and LED therapy, created for clients looking to refresh the appearance of their skin.',
    price: '$350–$400',
    detail: 'Package of 3 sessions',
    image: '/images/algae/glow.jpeg',
    href: '/services/algae-peel',
    features: [
      'Three treatment sessions',
      'Chemical peel treatment',
      'LED light therapy',
    ],
  },
  {
    number: '04',
    category: 'HYDRATION PACKAGE',
    name: 'Ultimate Hydration Package',
    subtitle: 'Algae Peel + Hydrating Add-Ons + LED',
    description:
      'A multi-session hydration-focused experience combining an algae peel with hydrating add-ons and LED light therapy.',
    price: '$350',
    detail: 'Package of 3 sessions',
    image: '/images/algae/hydration.jpeg',
    href: '/services/algae-peel',
    features: [
      'Three treatment sessions',
      'Algae peel treatment',
      'Hydrating add-ons and LED therapy',
    ],
  },
]

const laserOffers = [
  {
    name: 'Full Body Laser Hair Removal',
    detail: 'Excluding bikini area',
    sessions: '8 sessions',
    price: '$999',
    previous: 'Regular package: $1,300',
    image: '/images/laser/fullbody-laser.jpeg',
  },
  {
    name: 'Full Body Laser Hair Removal',
    detail: 'Including bikini area',
    sessions: '8 sessions',
    price: '$1,200',
    previous: '',
    image: '/images/laser/laser-bikini.jpeg',
  },
]

const bookingHref = '/contact?treatment=packages-special-offers#book'

export default function PackagesSpecialOffersPage() {
  return (
    <main className="overflow-hidden bg-[#fbf5f3] text-[#2a1d1f]">

      {/* HERO */}
      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#39292b] md:min-h-[700px]">
        <div className="absolute inset-0">
          <img
            src="/images/home/facial.jpg"
            alt="Luxury skincare and spa treatment setting"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#24191b]/95 via-[#39292b]/75 to-[#39292b]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#39292b]/70 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[620px] max-w-8xl items-center px-6 py-24 md:min-h-[700px] md:px-20">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#e8b4a6]">
              <span className="h-px w-10 bg-[#e8b4a6]" />
              A little more glow, a little more value
            </div>

            <h1 className="font-serif text-5xl leading-[1.08] text-[#fffaf8] sm:text-6xl md:text-7xl">
              Packages &
              <span className="block italic text-[#e8b4a6]">
                Special Offers
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Thoughtfully selected treatment packages and special offers
              designed to make your skincare and self-care journey even more
              rewarding.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#packages"
                className="group inline-flex items-center gap-3 bg-[#e8b4a6] px-7 py-4 text-sm font-medium text-[#2a1d1f] transition hover:bg-[#f3dcd3]"
              >
                Explore Packages
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>

              <Link
                to="/contact?treatment=packages-special-offers#book"
                className="inline-flex items-center gap-3 border border-white/35 px-7 py-4 text-sm font-medium text-white transition hover:border-[#e8b4a6] hover:text-[#e8b4a6]"
              >
                Book Your Consultation
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-xs uppercase tracking-[0.18em] text-white/65">
              <span className="flex items-center gap-2">
                <Sparkles size={15} className="text-[#e8b4a6]" />
                Curated treatment plans
              </span>
              <span className="flex items-center gap-2">
                <Gift size={15} className="text-[#e8b4a6]" />
                Selected package pricing
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a35d58]">
              <span className="h-px w-9 bg-[#a35d58]" />
              Something special awaits
            </p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Your favourite treatments, <span className="italic text-[#a35d58]">beautifully bundled.</span>
            </h2>
          </div>

          <div className="max-w-2xl">
            <p className="text-base leading-8 text-[#6b5658]">
              Some skincare journeys are best enjoyed over a series of
              treatments. Our selected packages bring together complementary
              services in convenient multi-session plans, while our special
              offers provide additional value on selected treatments.
            </p>
            <p className="mt-5 text-base leading-8 text-[#6b5658]">
              Explore the available options below and choose the experience
              that best suits your skincare goals. Our team can help you
              understand the treatments and determine which option may be
              appropriate for you.
            </p>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="bg-white px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a35d58]">
                <span className="h-px w-9 bg-[#a35d58]" />
                Multi-session experiences
              </p>
              <h2 className="font-serif text-4xl md:text-5xl">
                Treatment <span className="italic text-[#a35d58]">Packages</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#6b5658]">
              Discover selected facial and skin treatment packages, each
              designed around a specific skincare experience.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {packages.map((item) => (
              <article
                key={item.number}
                className="group grid overflow-hidden border border-[#eadbd6] bg-[#fbf5f3] sm:grid-cols-[0.85fr_1.15fr]"
              >
                <div className="relative min-h-[280px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/55 to-transparent" />
                  <span className="absolute left-5 top-5 border border-white/60 px-3 py-2 text-[10px] tracking-[0.2em] text-white">
                    {item.number}
                  </span>
                  <span className="absolute bottom-5 left-5 text-[10px] font-medium uppercase tracking-[0.2em] text-white">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-col p-7 md:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a35d58]">
                    {item.subtitle}
                  </p>

                  <h3 className="mt-3 font-serif text-3xl leading-tight">
                    {item.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#6b5658]">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-xs leading-5 text-[#554447]"
                      >
                        <Check size={15} className="mt-0.5 shrink-0 text-[#a35d58]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#e9d2ca] pt-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#8a7475]">
                        {item.detail}
                      </p>
                      <p className="mt-1 font-serif text-3xl text-[#a35d58]">
                        {item.price}
                      </p>
                    </div>

                    <Link
                      to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                      className="group/link inline-flex items-center gap-2 pb-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#39292b] transition hover:text-[#a35d58]"
                      target="_blank"
                    >
                      Book Now
                      <ArrowUpRight size={15} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                  </div>

                  <Link
                    to={item.href}
                    className="mt-5 inline-flex items-center gap-2 text-xs text-[#8a7475] transition hover:text-[#a35d58]"
                  >
                    Explore treatment details
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LASER SPECIAL OFFERS */}
      <section className="relative overflow-hidden bg-[#39292b] px-6 py-20 text-[#fffaf8] md:px-12 md:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
              <span className="h-px w-9 bg-[#e8b4a6]" />
              Selected promotional pricing
            </p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Special <span className="italic text-[#e8b4a6]">Laser Offers</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/65">
              Enjoy special package pricing on selected full-body laser hair
              removal plans. Choose the option that best matches your preferred
              treatment coverage.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {laserOffers.map((offer, index) => (
              <article
                key={offer.detail}
                className="grid overflow-hidden bg-[#fbf5f3] text-[#2a1d1f] sm:grid-cols-[0.8fr_1.2fr]"
              >
                <div className="relative min-h-[280px] overflow-hidden">
                  <img
                    src={offer.image}
                    alt="Laser hair removal treatment"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/50 to-transparent" />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 bg-[#e8b4a6] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2a1d1f]">
                    <Tag size={12} />
                    Limited-time offer
                  </span>
                </div>

                <div className="flex flex-col p-7 md:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a35d58]">
                    Full body laser hair removal
                  </p>

                  <h3 className="mt-3 font-serif text-3xl">
                    {offer.detail}
                  </h3>

                  <div className="mt-7 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#8a7475]">
                        {offer.sessions}
                      </p>
                      <p className="mt-1 font-serif text-4xl text-[#a35d58]">
                        {offer.price}
                      </p>
                      {offer.previous && (
                        <p className="mt-2 text-xs text-[#8a7475]">
                          {offer.previous}
                        </p>
                      )}
                    </div>
                    <div className="flex size-12 items-center justify-center rounded-full border border-[#e9d2ca] text-[#a35d58]">
                      <Gift size={20} />
                    </div>
                  </div>

                  <Link
                    to="/services/laser-hair-removal"
                    className="mt-8 inline-flex items-center gap-2 border-t border-[#e9d2ca] pt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#39292b] transition hover:text-[#a35d58]"
                  >
                    Explore laser hair removal
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-white/50">
            Promotional pricing is subject to availability. Please confirm
            current offer validity and package details with the clinic before
            booking.
          </p>
        </div>
      </section>

      {/* HOW TO CHOOSE */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div className="relative min-h-[420px] overflow-hidden">
            <img
              src="/images/lymphatic/lymphatic.jfif"
              alt="Relaxing skincare consultation"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/45 to-transparent" />
            <div className="absolute bottom-7 left-7 max-w-xs">
              <p className="font-serif text-3xl italic text-white">
                A treatment plan that feels right for you.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a35d58]">
              <span className="h-px w-9 bg-[#a35d58]" />
              Your experience matters
            </p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Not sure which package is <span className="italic text-[#a35d58]">right for you?</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#6b5658]">
              Every skin journey is different. The right treatment depends on
              your individual skin concerns, preferences and suitability.
              Speak with our team before selecting a package so we can help
              guide you toward an appropriate option.
            </p>

            <div className="mt-8 space-y-4">
              {[
                'Discuss your skincare goals and concerns.',
                'Learn what each treatment package includes.',
                'Confirm suitability and available appointment options.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3] text-[#a35d58]">
                    <Check size={14} />
                  </span>
                  <p className="text-sm leading-6 text-[#554447]">{item}</p>
                </div>
              ))}
            </div>

            <Link
              to="/contact?treatment=packages-special-offers#book"
              className="mt-10 inline-flex items-center gap-3 bg-[#a35d58] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#874a46]"
            >
              Book Appointment
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* IMPORTANT NOTE */}
      <section className="border-y border-[#e9d2ca] bg-[#f3dcd3]/45 px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#a35d58]">
              <Clock3 size={19} />
            </div>
            <div>
              <h3 className="font-serif text-2xl">A quick note about our offers</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[#6b5658]">
                Package prices and promotional offers may change. Please
                contact the clinic to confirm availability, treatment details
                and any applicable conditions before purchasing.
              </p>
            </div>
          </div>
          {/* <Link
            to={bookingHref}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#a35d58] transition hover:text-[#874a46]"
          >
            Book Now
            <ArrowRight size={16} />
          </Link> */}
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Your glow, your way"
        title="Make time for the treatments you love."
        description="Explore our treatment packages and special offers, and let us help you plan your next visit."
      />
    </main>
  )
}
