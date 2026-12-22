import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  ShieldCheck,
  Sparkles,
  Sun,
  CalendarDays,
  Zap,
  Heart,
  Info,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'

const bookingLink = ''

const treatmentGroups = [
  {
    number: '01',
    title: 'Small Areas',
    subtitle: 'Precise treatment for smaller areas',
    description:
      'A focused approach for smaller facial areas where unwanted hair can be particularly noticeable.',
    image: '/images/laser/upper-chin.jpeg',
    icon: Sparkles,
    treatments: [
      {
        name: 'Upper Lip & Chin OR Sideburns & Forehead',
        price: '$40',
        unit: 'Per session',
        package: '6 sessions for $200',
        note: 'Choose one of the listed area combinations.',
      },
    ],
  },
  {
    number: '02',
    title: 'Medium Areas',
    subtitle: 'Everyday areas made smoother',
    description:
      'Treatment options for commonly requested areas, with package pricing available for a planned course.',
    image: '/images/laser/underarms.jpeg',
    icon: Sun,
    treatments: [
      {
        name: 'Underarms OR Bikini Line OR Half Arms',
        price: '$80',
        unit: 'Per session',
        package: '6 sessions for $420',
        note: 'Choose one treatment area.',
      },
    ],
  },
  {
    number: '03',
    title: 'Large Areas',
    subtitle: 'More coverage, tailored care',
    description:
      'Options for larger body areas, with a package designed for a series of treatments.',
    image: '/images/laser/legs.jpeg',
    icon: Zap,
    treatments: [
      {
        name: 'Full Arms OR Half Legs OR Back OR Chest',
        price: '$100',
        unit: 'Per session',
        package: '8 sessions for $700',
        note: 'Choose one treatment area.',
      },
    ],
  },
  {
    number: '04',
    title: 'Full Body',
    subtitle: 'A comprehensive treatment approach',
    description:
      'Full-body options are available with or without the bikini area. Choose from standard packages or current limited-time offers.',
    image: '/images/laser/fullbody-laser.jpeg',
    icon: Heart,
    treatments: [
      {
        name: 'Full Body – Excluding Bikini',
        price: '$250',
        unit: 'Per session',
        package: '6 sessions: $1,200  |  8 sessions: $1,300',
        note: 'Standard package pricing.',
      },
      {
        name: 'Full Body – Excluding Bikini',
        price: '$999',
        unit: '8-session limited-time offer',
        package: '',
        note: 'Limited-time package.',
        featured: true,
      },
      {
        name: 'Full Body – Including Bikini',
        price: '$1,200',
        unit: '8-session limited-time offer',
        package: '',
        note: 'Limited-time package.',
        featured: true,
      },
    ],
  },
]

const benefits = [
  'Helps reduce unwanted hair growth over a course of treatments.',
  'Can reduce the need for frequent shaving and waxing.',
  'May help minimize ingrown hairs and shaving-related irritation.',
  'Offers precise treatment of selected areas.',
  'Treatment options are available for different body areas.',
  'Sessions can be planned around your individual needs.',
]

const treatmentSteps = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'Your practitioner discusses your goals, reviews relevant skin and medical history, and assesses whether laser hair removal is suitable.',
  },
  {
    number: '02',
    title: 'Skin preparation',
    description:
      'The treatment area is prepared according to your practitioner’s instructions. Protective eyewear is used during the procedure.',
  },
  {
    number: '03',
    title: 'Laser treatment',
    description:
      'Controlled pulses of light are directed at the selected treatment area. You may feel brief warmth or a snapping sensation.',
  },
  {
    number: '04',
    title: 'Aftercare',
    description:
      'Your practitioner provides guidance on caring for your skin and planning any recommended follow-up sessions.',
  },
]

const preparationTips = [
  'Avoid tanning and excessive sun exposure before your appointment.',
  'Follow your practitioner’s instructions about shaving the treatment area.',
  'Avoid waxing, plucking or other methods that remove the hair root before treatment, as advised.',
  'Arrive with clean skin and avoid applying products to the treatment area unless instructed otherwise.',
]

const aftercareTips = [
  'Protect treated skin from direct sun exposure and use sunscreen as recommended.',
  'Follow the skincare and aftercare instructions provided by your practitioner.',
  'Avoid excessive heat or activities that may irritate the treated area immediately after treatment, if advised.',
  'Allow the skin to settle and contact the clinic if you experience an unexpected reaction.',
]

function BookNowLink({ label = 'Book Now' }: { label?: string }) {
  return (
    <Link
      to={bookingLink}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-all hover:bg-[#874a46]"
    >
      {label}
      <ArrowUpRight className="size-4" />
    </Link>
  )
}

export default function LaserHairRemovalPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-[#eadbd6]">
        <div className="grid min-h-[calc(100svh-5rem)] lg:grid-cols-[0.92fr_1.08fr]">
          {/* Hero content */}
          <div className="relative z-10 flex items-center bg-gradient-to-br from-[#493437] via-[#3d2b2e] to-[#312425] px-6 py-16 pt-30 sm:px-10 lg:px-14 xl:px-20">
            <div className="max-w-xl">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
                Advanced Laser Treatments
              </p>

              <h1 className="font-serif text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl">
                Smooth Skin,
                <span className="mt-2 block italic text-[#e8b4a6]">
                  More Confidence.
                </span>
                <span className="mt-3 block text-3xl text-white sm:text-4xl xl:text-5xl">
                  Laser Hair Removal
                </span>
              </h1>

              <div className="mt-7 h-px w-20 bg-[#e8b4a6]/60" />

              <p className="mt-7 max-w-lg text-base leading-8 text-white/75">
                Discover a personalized approach to long-term hair reduction
                with treatment options for smaller areas, larger body areas
                and full-body coverage.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <BookNowLink label="Book Your Consultation" />

                <a
                  href="#pricing"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#b9948d] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10"
                >
                  Explore Pricing
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-white/75">
                    Multiple treatment areas
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-white/75">
                    Consultation-led care
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative min-h-[480px] overflow-hidden bg-[#3a292b] lg:min-h-full">
            <img
              src="/images/laser/laser-hero.jpeg"
              alt="Laser hair removal treatment"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#312425]/25" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#312425]/40 via-transparent to-[#312425]/35"
              aria-hidden="true"
            />

            <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">
              <div className="ml-auto max-w-xs rounded-2xl border border-white/30 bg-white/85 p-5 shadow-xl backdrop-blur-md">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Your treatment. Your choice.
                </p>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  Personalized hair reduction for the areas that matter to you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="treatment" className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Understanding the treatment
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              A smoother approach to
              <span className="block italic text-primary">
                unwanted hair.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#6b5658]">
              A light-based treatment designed to help reduce unwanted hair
              growth over a planned series of sessions.
            </p>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#6b5658] sm:text-base">
            <p>
              <strong className="font-semibold text-[#2a1d1f]">
                Laser Hair Removal
              </strong>{' '}
              is a cosmetic procedure that uses concentrated light energy to
              target hair follicles and help reduce unwanted hair growth over
              time. It offers a longer-lasting hair reduction approach
              compared with temporary methods such as shaving and waxing.
            </p>

            <p>
              The laser emits a specific wavelength of light that is absorbed
              by melanin, the pigment found in hair. This light energy converts
              into heat and targets the hair follicle, helping slow future
              hair growth.
            </p>

            <p>
              Because hair grows in different cycles, multiple sessions are
              generally needed. The number of sessions and response to
              treatment can vary depending on the treatment area, hair
              characteristics, skin tone and individual factors.
            </p>

            <Link
              to={bookingLink}
              className="inline-flex items-center gap-3 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-[#2a1d1f]"
            >
              Arrange a consultation
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#fbf5f3] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#eadbd6]">
            <img
              src="/images/laser/rejuvenation.jfif"
              alt="Laser hair removal technology"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/55 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                The technology
              </p>
              <h3 className="mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
                Targeted light energy for a personalized treatment approach.
              </h3>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              The science behind the treatment
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              How does
              <span className="block italic text-primary">
                laser hair removal work?
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-8 text-[#6b5658] sm:text-base">
              <p>
                Laser hair removal uses selective light energy to target
                melanin within the hair. The pigment absorbs the light and
                converts it into heat, which affects the hair follicle and
                helps reduce its ability to produce new hair.
              </p>

              <p>
                Hair follicles are not all in the same growth phase at once.
                This is why a series of appointments is usually recommended
                rather than relying on a single session.
              </p>

              <p>
                The appropriate laser settings and treatment plan depend on
                factors such as skin tone, hair colour, hair thickness and
                the area being treated.
              </p>
            </div>

            <div className="mt-9 rounded-2xl border border-[#ead8d2] bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3] text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#2a1d1f]">
                    A personalized assessment matters
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#6b5658]">
                    Hair and skin characteristics influence treatment
                    suitability. Your practitioner will assess your needs
                    and discuss the appropriate approach before treatment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Why consider laser hair removal?
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Less time spent on
              <span className="block italic text-primary">
                temporary solutions.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-[#6b5658]">
              Laser hair removal can be a convenient option for people who
              want to reduce unwanted hair over time. Treatment benefits and
              results vary, and a personalized plan helps set realistic
              expectations.
            </p>

            <ul className="mt-8 space-y-5">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3] text-primary">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-[#4f4041]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[450px] overflow-hidden rounded-[2rem] bg-[#eadbd6]">
            <img
              src="/images/laser/fullbody.jpeg"
              alt="Laser hair removal treatment in a professional setting"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/55 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Thoughtful treatment planning
              </p>
              <p className="mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
                A treatment plan built around your goals and your skin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENT AREAS & PRICING */}
      <section id="pricing" className="relative overflow-hidden bg-[#f7eeeb] py-20 md:py-28">
        <div
          className="pointer-events-none absolute -left-32 top-20 size-80 rounded-full bg-[#e8b4a6]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-[#a35d58]/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Treatment areas & pricing
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Find the right treatment
              <span className="block italic text-primary">
                for your needs.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Explore our laser hair removal options, from smaller treatment
              areas to comprehensive full-body packages.
            </p>
          </div>

          <div className="mt-14 space-y-8">
            {treatmentGroups.map((group) => {
              const Icon = group.icon

              return (
                <article
                  key={group.number}
                  className="overflow-hidden rounded-[1.7rem] border border-[#ead8d2] bg-white shadow-[0_10px_35px_rgba(72,43,43,0.04)]"
                >
                  <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
                    {/* Category image */}
                    <div className="relative min-h-[230px] overflow-hidden bg-[#eadbd6] lg:min-h-full">
                      <img
                        src={group.image}
                        alt={`${group.title} laser hair removal`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/75 via-[#2a1d1f]/15 to-transparent" />

                      <div className="absolute bottom-7 left-7 right-7 text-white">
                        <div className="mb-5 flex size-11 items-center justify-center rounded-full border border-white/40 bg-white/15 backdrop-blur-md">
                          <Icon className="size-5" />
                        </div>

                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                          Treatment category {group.number}
                        </p>

                        <h3 className="mt-2 font-serif text-3xl sm:text-4xl">
                          {group.title}
                        </h3>

                        <p className="mt-2 text-sm text-white/80">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Pricing content */}
                    <div className="p-6 sm:p-8 lg:p-10">
                      <p className="max-w-xl text-sm leading-7 text-[#6b5658]">
                        {group.description}
                      </p>

                      <div className="mt-7 space-y-5">
                        {group.treatments.map((treatment) => (
                          <div
                            key={`${treatment.name}-${treatment.price}`}
                            className={`rounded-2xl border p-5 sm:p-6 ${treatment.featured
                                ? 'border-[#d7aaa0] bg-[#fbf5f3]'
                                : 'border-[#ead8d2] bg-white'
                              }`}
                          >
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                              <div className="min-w-0 flex-1">
                                {treatment.featured && (
                                  <span className="mb-3 inline-flex rounded-full bg-[#a35d58] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-white">
                                    Limited-time offer
                                  </span>
                                )}

                                <h4 className="font-serif text-xl leading-snug text-[#2a1d1f] sm:text-2xl">
                                  {treatment.name}
                                </h4>

                                <p className="mt-2 text-xs leading-6 text-[#806d6c]">
                                  {treatment.note}
                                </p>
                              </div>

                              <div className="flex shrink-0 items-center justify-between gap-5 border-t border-[#ead8d2] pt-4 sm:min-w-[210px] sm:flex-col sm:items-end sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                                <div className="sm:text-right">
                                  <p className="font-serif text-3xl font-semibold text-primary">
                                    {treatment.price}
                                  </p>
                                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#806d6c]">
                                    {treatment.unit}
                                  </p>
                                </div>

                                {/* <BookNowLink /> */}
                                <Link
                                  to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#874a46]"
                                  target='_blank'
                                >
                                  Book Now
                                  <ArrowUpRight className="size-4" />
                                </Link>
                              </div>
                            </div>

                            {treatment.package && (
                              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#ead8d2] pt-4">
                                <CalendarDays className="size-4 text-primary" />
                                <span className="text-xs font-semibold text-[#4f4041]">
                                  Package pricing:
                                </span>
                                <span className="text-xs text-[#6b5658]">
                                  {treatment.package}
                                </span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-[#806d6c]">
            Package prices apply to the stated number of sessions. Please
            confirm treatment area, eligibility and current offer availability
            with the clinic during consultation.
          </p>
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Your treatment journey
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              What to expect
              <span className="block italic text-primary">
                at your appointment.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Each appointment follows a considered process, with treatment
              recommendations based on your individual assessment.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {treatmentSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-[#ead8d2] bg-[#fbf5f3] p-7"
              >
                <p className="font-serif text-4xl text-[#d7aaa0]">
                  {step.number}
                </p>

                <div className="my-5 h-px w-12 bg-[#d7aaa0]" />

                <h3 className="font-serif text-2xl text-[#2a1d1f]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DURATION & SESSIONS */}
      <section className="bg-[#f7eeeb] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Planning your visits
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              A schedule designed
              <span className="block italic text-primary">
                around your treatment.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Treatment time and the number of appointments depend on the
              selected area and your individual hair-growth cycle.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-[#ead8d2] bg-white p-8">
              <Clock3 className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Treatment duration
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                15–60 minutes
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                Smaller areas may take less time, while larger treatment areas
                require longer appointments.
              </p>
            </article>

            <article className="rounded-2xl border border-[#ead8d2] bg-white p-8">
              <CalendarDays className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Recommended sessions
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                6–8 sessions
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                A series of sessions is commonly recommended. Your practitioner
                will discuss the treatment schedule appropriate for your area
                and response.
              </p>
            </article>

            <article className="rounded-2xl border border-[#ead8d2] bg-white p-8">
              <ShieldCheck className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Sensation & recovery
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                Minimal downtime
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                You may experience brief warmth, a snapping sensation or
                temporary redness. Individual experiences can vary.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* PREPARATION & AFTERCARE */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2">
          {/* Before treatment */}
          <div className="rounded-[2rem] bg-[#f7eeeb] p-8 sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Before your appointment
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#2a1d1f]">
              Prepare your skin
              <span className="block italic text-primary">
                for treatment.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Following your practitioner’s preparation instructions helps
              support an appropriate treatment experience.
            </p>

            <ul className="mt-7 space-y-5">
              {preparationTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm leading-7 text-[#4f4041]">
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* After treatment */}
          <div className="rounded-[2rem] bg-[#312425] p-8 text-white sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
              After your appointment
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-white">
              Give your skin
              <span className="block italic text-[#e8b4a6]">
                the care it needs.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/70">
              Your practitioner will provide aftercare guidance based on the
              treatment area and your skin’s response.
            </p>

            <ul className="mt-7 space-y-5">
              {aftercareTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e8b4a6]">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm leading-7 text-white/80">
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SUITABILITY NOTE */}
      <section className="bg-[#fbf5f3] py-14">
        <div className="mx-auto flex max-w-5xl items-start gap-4 px-5 md:px-8">
          <Info className="mt-1 size-5 shrink-0 text-primary" />

          <div>
            <h3 className="font-serif text-xl text-[#2a1d1f]">
              Is laser hair removal suitable for everyone?
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#6b5658]">
              Not every hair or skin type responds in the same way to laser
              treatment. Results depend on factors including hair colour,
              skin tone, hair characteristics and the technology used.
              Certain medications, recent tanning and medical conditions
              may affect suitability. A consultation is important before
              starting treatment.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaBand
        eyebrow="Your smoother-skin journey"
        title="Make time for a treatment tailored to you."
        description="Book a consultation to explore our laser hair removal options and find the treatment areas and package that best suit your goals."
      />
    </>
  )
}
