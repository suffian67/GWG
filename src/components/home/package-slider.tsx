
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers3,
} from 'lucide-react'

const packages = [
  {
    name: 'Korean Glass Glow Facial',
    subtitle: 'Oxygenceuticals Astrodome Experience',
    description:
      'A luxurious Korean-inspired facial experience designed to deeply hydrate, refresh and enhance the appearance of your complexion.',
    sessions: '3 SESSIONS',
    image: '/images/home/signature/korean-glass.jpeg',
    treatment: 'korean-glass-glow-package',
    href: '/services/hydra-facial',
    category: 'FACIAL REJUVENATION',
  },
  {
    name: 'Diamond Glow Facial',
    subtitle: 'Reveal a beautifully refreshed complexion',
    description:
      'A multi-session facial experience focused on exfoliation, skin refinement and a smoother, more radiant-looking appearance.',
    sessions: '3 SESSIONS',
    image: '/images/home/packages/diamond-glow.jpeg',
    treatment: 'diamond-glow-package',
    href: '/services/hydra-facial',
    category: 'FACIAL REJUVENATION',
  },
  {
    name: 'BioRePeel',
    subtitle: 'Advanced skin resurfacing',
    description:
      'A three-session peel experience designed to support skin renewal and improve the appearance of uneven skin texture.',
    sessions: '3 SESSIONS',
    image: '/images/home/packages/bio-repeel.jpeg',
    treatment: 'biorepeel-package',
    href: '/services/dermabrasion-skin-resurfacing',
    category: 'SKIN RESURFACING',
  },
  {
    name: 'MINE Peel',
    subtitle: 'A journey towards renewed-looking skin',
    description:
      'A planned series of advanced peel treatments designed to refresh the complexion and support a more refined-looking skin texture.',
    sessions: '3 SESSIONS',
    image: '/images/home/signature/mine.jpeg',
    treatment: 'mine-peel-package',
    href: '/services/dermabrasion-skin-resurfacing',
    category: 'SKIN REJUVENATION',
  },
  {
    name: 'PDRN Microneedling',
    subtitle: 'Advanced skin rejuvenation',
    description:
      'A multi-session microneedling experience incorporating PDRN skin rejuvenation as part of a personalized treatment plan.',
    sessions: '3 SESSIONS',
    image: '/images/home/signature/pdrn.jpeg',
    treatment: 'pdrn-microneedling-package',
    href: '/services/microneedling',
    category: 'ADVANCED MICRONEEDLING',
  },
  {
    name: 'Exosome Microneedling',
    subtitle: 'An advanced rejuvenation journey',
    description:
      'An advanced multi-session microneedling experience incorporating exosome-based skincare products.',
    sessions: '3 SESSIONS',
    image: '/images/home/signature/exosomes.jpeg',
    treatment: 'exosome-microneedling-package',
    href: '/services/microneedling',
    category: 'ADVANCED MICRONEEDLING',
  },
  {
    name: 'Scalp Microneedling',
    subtitle: 'Hair growth booster package',
    description:
      'A specialized scalp care package combining microneedling with selected hair growth boosters.',
    sessions: 'PACKAGE',
    image: '/images/home/signature/scalp.jpeg',
    treatment: 'scalp-microneedling-package',
    href: '/services/scalp-rejuvenation',
    category: 'SCALP REJUVENATION',
  },
  {
    name: 'Scalp Stamping with Boosters',
    subtitle: 'Targeted scalp rejuvenation',
    description:
      'A scalp treatment package combining derma stamping with hair growth serum for a personalized scalp care experience.',
    sessions: 'PACKAGE',
    image: '/images/home/signature/scalp-rejuvenation.jpeg',
    treatment: 'scalp-stamping-package',
    href: '/services/scalp-rejuvenation',
    category: 'SCALP REJUVENATION',
  },
  {
    name: 'Microneedling with Peptides or Boosters',
    subtitle: 'Personalized skin renewal',
    description:
      'A multi-session microneedling package incorporating selected peptides or skin boosters according to individual skin needs.',
    sessions: 'PACKAGE',
    image: '/images/home/signature/skin-boosters.jpeg',
    treatment: 'microneedling-peptides-package',
    href: '/services/microneedling',
    category: 'ADVANCED MICRONEEDLING',
  },
  {
    name: 'Chemical Peel – AHA',
    subtitle: 'A three-session exfoliation plan',
    description:
      'An AHA-based chemical peel package designed to support surface exfoliation and a refreshed-looking complexion.',
    sessions: '3 SESSIONS',
    image: '/images/home/packages/aha-peel.jpeg',
    treatment: 'aha-chemical-peel-package',
    href: '/services/dermabrasion-skin-resurfacing',
    category: 'CHEMICAL PEELS',
  },
  {
    name: 'Chemical Peel – BHA',
    subtitle: 'A targeted skin-refining plan',
    description:
      'A BHA-based chemical peel package designed as a multi-session approach to personalized skincare.',
    sessions: '3 SESSIONS',
    image: '/images/home/packages/bha-peel.jpeg',
    treatment: 'bha-chemical-peel-package',
    href: '/services/dermabrasion-skin-resurfacing',
    category: 'CHEMICAL PEELS',
  },
  {
    name: 'Full Body Laser – Excluding Bikini',
    subtitle: 'Full body hair reduction',
    description:
      'A multi-session laser hair removal package covering full body areas, excluding the bikini area.',
    sessions: '6 SESSIONS',
    image: '/images/home/packages/full-body.jpeg',
    treatment: 'full-body-laser-6',
    href: '/services/laser-hair-removal',
    category: 'LASER HAIR REMOVAL',
  },
  {
    name: 'Full Body Laser – Excluding Bikini',
    subtitle: 'Extended treatment package',
    description:
      'An extended full-body laser hair removal package, excluding the bikini area.',
    sessions: '8 SESSIONS',
    image: '/images/home/packages/full-body-ext.jpeg',
    treatment: 'full-body-laser-8',
    href: '/services/laser-hair-removal',
    category: 'LASER HAIR REMOVAL',
  },
  {
    name: 'Underarm Laser',
    subtitle: 'Targeted hair reduction',
    description:
      'A six-session laser hair removal package focused on the underarm area.',
    sessions: '6 SESSIONS',
    image: '/images/home/packages/under-arm.jpeg',
    treatment: 'underarm-laser-package',
    href: '/services/laser-hair-removal',
    category: 'LASER HAIR REMOVAL',
  },
  {
    name: 'Upper Lip & Chin Laser',
    subtitle: 'A targeted facial-area package',
    description:
      'A six-session laser hair removal package for the upper lip and chin areas.',
    sessions: '6 SESSIONS',
    image: '/images/home/packages/upper-lip.jpeg',
    treatment: 'upper-lip-chin-laser-package',
    href: '/services/laser-hair-removal',
    category: 'LASER HAIR REMOVAL',
  },
]

export function TreatmentPackages() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const activePackage = packages[activeIndex]

  useEffect(() => {
    if (isPaused) return

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % packages.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [isPaused])

  const previousPackage = () => {
    setActiveIndex((current) =>
      (current - 1 + packages.length) % packages.length,
    )
  }

  const nextPackage = () => {
    setActiveIndex((current) => (current + 1) % packages.length)
  }

  return (
    <section id='packages' className="relative isolate overflow-hidden bg-[#ffffff] py-24 text-[#2a1d1f] md:py-32">

      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-20 -z-10 size-[500px] rounded-full bg-white/70 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-0 -z-10 size-[500px] rounded-full bg-[#d9aaa0]/25 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* SECTION HEADING */}
        <div className="mb-14 text-center md:mb-20">
          <h2 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight text-[#2a1d1f] sm:text-6xl md:text-7xl lg:text-8xl">
            Our Exclusive
            <span className="mt-2 block italic text-[#a35d58]">
              Packages
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#786567] sm:text-base">
            Discover thoughtfully curated treatment packages and enjoy a
            more personalized journey towards your skincare and wellness goals.
          </p>

          <div className="mx-auto mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#a35d58]/40" />
            <span className="size-1.5 rotate-45 bg-[#a35d58]" />
            <span className="h-px w-12 bg-[#a35d58]/40" />
          </div>
        </div>

        {/* PACKAGE SLIDER */}
        <div
          className="mx-auto max-w-6xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false)
            }
          }}
        >
          <div className="relative overflow-hidden bg-[#39292b] shadow-[0_30px_80px_rgba(42,29,31,0.16)]">

            {/* Main slide */}
            <div
              key={activePackage.treatment}
              className="grid min-h-[540px] animate-[packageFade_650ms_ease] md:grid-cols-[1.08fr_0.92fr] lg:min-h-[590px]"
            >
              {/* Image */}
              <div className="group relative min-h-[330px] overflow-hidden md:min-h-full">
                <img
                  src={activePackage.image}
                  alt={activePackage.name}
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                <div className="absolute left-6 top-6 border border-white/50 bg-black/10 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md">
                  Featured Package
                </div>

                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/75">
                    {activePackage.category}
                  </p>
                  <p className="mt-2 font-serif text-4xl italic text-white sm:text-5xl">
                    The Glow Edit
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center px-7 py-12 sm:px-10 md:px-12 lg:px-16">
                <div className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#e8b4a6]">
                  <span className="size-1.5 rounded-full bg-[#e8b4a6]" />
                  {activePackage.category}
                </div>

                <h3 className="mt-6 font-serif text-4xl leading-[1.12] text-white sm:text-5xl">
                  {activePackage.name}
                </h3>

                <p className="mt-4 text-xs font-medium uppercase tracking-[0.15em] text-[#e8b4a6]">
                  {activePackage.subtitle}
                </p>

                <p className="mt-7 text-sm leading-8 text-white/65">
                  {activePackage.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-y border-white/15 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-full border border-[#e8b4a6]/40 text-[#e8b4a6]">
                      <Layers3 size={20} />
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-white/45">
                        Package includes
                      </p>
                      <p className="mt-1 text-sm font-semibold tracking-[0.12em] text-white">
                        {activePackage.sessions}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-white/45">
                      Package pricing
                    </p>
                    <p className="mt-1 font-serif text-xl text-[#e8b4a6]">
                      Call for Prices
                    </p>
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <Link
                    to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform?fbzx=6251040307319256650"
                    className="inline-flex items-center gap-3 bg-[#e8b4a6] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2a1d1f] transition hover:bg-white"
                    target='blank'
                  >
                    Book Now
                    <ArrowUpRight size={15} />
                  </Link>

                  <Link
                    to="/#services"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70 transition hover:text-[#e8b4a6]"
                  >
                    Explore Treatment
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* SLIDER CONTROLS */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#302225] px-6 py-5 sm:px-9">
              <div className="flex items-center gap-3">
                <span className="font-serif text-lg text-[#e8b4a6]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-8 bg-white/20" />
                <span className="text-[10px] tracking-widest text-white/50">
                  {String(packages.length).padStart(2, '0')}
                </span>
              </div>

              {/* Pagination */}
              <div className="hidden items-center gap-2 sm:flex">
                {packages.map((item, index) => (
                  <button
                    key={item.treatment}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show package ${index + 1}: ${item.name}`}
                    aria-current={activeIndex === index ? 'true' : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index
                      ? 'w-8 bg-[#e8b4a6]'
                      : 'w-1.5 bg-white/30 hover:bg-white/70'
                      }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden text-[9px] uppercase tracking-[0.15em] text-white/40 sm:block">
                  {isPaused ? 'Paused' : 'Auto sliding'}
                </span>

                <button
                  type="button"
                  onClick={previousPackage}
                  aria-label="Previous package"
                  className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-[#e8b4a6] hover:bg-[#e8b4a6] hover:text-[#39292b]"
                >
                  <ArrowLeft size={16} />
                </button>

                <button
                  type="button"
                  onClick={nextPackage}
                  aria-label="Next package"
                  className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-[#e8b4a6] hover:bg-[#e8b4a6] hover:text-[#39292b]"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-[10px] tracking-wide text-[#927c78]">
            Hover over the featured package to pause and explore at your own pace.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes packageFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[packageFade_650ms_ease\\] {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
