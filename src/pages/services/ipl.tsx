
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Sparkles,
  CalendarDays,
  ShieldCheck,
  Sun,
  Phone,
  Flower2,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { site } from '@/lib/site'

// Add verified before-and-after image paths here when the clinic supplies them.
const resultsImages: { before: string; after: string; label: string }[] = []



const treatmentOptions = [
  {
    title: 'Advanced IPL Skin Rejuvenation',
    description:
      'A personalized light-based treatment designed to improve the appearance of uneven skin tone, sun-related changes and visible signs of skin ageing.',
    image: '/images/ipl/ipl-treatment.jpeg',
    icon: Sparkles,
  },
  {
    title: 'IPL Acne Treatment',
    description:
      'A targeted IPL approach for selected acne-related skin concerns, following an individual assessment of your skin and treatment suitability.',
    image: '/images/brightening/ipl2.jpeg',
    icon: ShieldCheck,
  },
  {
    title: 'Rosacea & Broken Capillaries Treatment',
    description:
      'A light-based treatment targeting selected forms of visible redness and broken capillaries to help improve the appearance of the skin.',
    image: '/images/ipl/rosacca.jpeg',
    icon: Sun,
  },
]




const benefits = [
  'May help improve the appearance of selected acne-related concerns.',
  'Targets certain forms of visible redness and broken capillaries.',
  'May improve the appearance of uneven skin texture.',
  'Can help address visible signs of sun-related skin changes.',
  'May support a smoother and more refreshed-looking complexion.',
]


export default function MultiIplSkinBrighteningPage() {
  return (
    <>

      {/* HERO */}
      <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-[#eadbd6]">
        <div className="grid min-h-[calc(100svh-5rem)] lg:grid-cols-[0.92fr_1.08fr]">

          {/* Hero content */}
          <div className="relative z-10 flex items-center bg-gradient-to-br from-[#493437] via-[#3d2b2e] to-[#312425] px-6 py-10 pt-30 sm:px-10 lg:px-14 xl:px-20">
            <div className="max-w-xl">

              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
                Advanced Skin Rejuvenation
              </p>

              <h1 className="font-serif text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl">
                Intense Pulsed
                <span className="mt-2 block italic text-[#e8b4a6]">
                  Light Therapy
                </span>
                <span className="mt-2 block text-4xl text-white sm:text-5xl xl:text-6xl">
                  IPL Treatments
                </span>
              </h1>

              <div className="mt-7 h-px w-20 bg-[#e8b4a6]/60" />

              <p className="mt-7 max-w-lg text-base leading-8 text-white/75">
                Discover personalized IPL treatments designed to address
                selected skin concerns, including pigmentation, uneven skin
                tone, acne-related concerns and visible redness.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact#book"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#874a46]"
                >
                  Book Your Consultation
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href="#treatment"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-[#b9948d] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/60 hover:text-[#2a1d1f] sm:ml-3"
                >
                  Explore IPL Treatments
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-white/75">
                    Multiple treatment options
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
              src="/images/ipl/ipl.jpeg"
              alt="Intense Pulsed Light IPL skin treatment"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#312425]/25" aria-hidden="true" />

            <div
              className="absolute inset-0 bg-gradient-to-b from-[#312425]/50 via-transparent to-[#312425]/25"
              aria-hidden="true"
            />

            <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">
              <div className="ml-auto max-w-xs rounded-2xl border border-white/30 bg-white/85 p-5 shadow-xl backdrop-blur-md">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Your skin. Your treatment.
                </p>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  Personalized light-based care for your skin goals.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>




      {/* TREATMENT INTRODUCTION */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Understanding IPL therapy
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Reveal a more
              <span className="block italic text-primary">
                radiant you.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#6b5658]">
              Advanced light-based treatments designed around your individual
              skin concerns and rejuvenation goals.
            </p>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#6b5658] sm:text-base">

            <p>
              <strong className="font-semibold text-[#2a1d1f]">
                Intense Pulsed Light (IPL) Therapy
              </strong>{' '}
              is a non-invasive, light-based treatment that uses controlled
              pulses of broad-spectrum light to target selected structures
              within the skin. Depending on the device, settings and treatment
              approach, IPL may be used to address the appearance of
              pigmentation, uneven skin tone and certain forms of visible
              redness.
            </p>

            <p>
              At Go with the Glow Medspa, IPL treatments are tailored to
              different skin concerns. Available options include Advanced
              IPL Skin Rejuvenation, IPL Acne Treatment, and Rosacea &
              Broken Capillaries Treatment. Each approach is selected
              according to your individual skin concerns and suitability.
            </p>

            <p>
              Every treatment begins with an individual consultation. Your
              practitioner will discuss your concerns, review relevant skin
              and medical history, assess treatment suitability and explain
              the recommended approach before proceeding.
            </p>

            <Link
              to="/contact#book"
              className="inline-flex items-center gap-3 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary hover:text-[#2a1d1f]"
            >
              Arrange a consultation
              <ArrowUpRight className="size-4" />
            </Link>

          </div>
        </div>
      </section>


      {/* HOW IPL WORKS */}
      <section className="bg-[#fbf5f3] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#eadbd6]">
            <img
              src="/images/brightening/ipl2.jpeg"
              alt="Intense Pulsed Light IPL technology used for skin rejuvenation"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/55 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Understanding the technology
              </p>
              <h3 className="mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
                Targeted light. A personalized approach to skin care.
              </h3>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              The science behind IPL
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              How does
              <span className="block italic text-primary">
                IPL treatment work?
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-8 text-[#6b5658] sm:text-base">
              <p>
                Intense Pulsed Light technology works by delivering controlled
                pulses of broad-spectrum light to selected areas of the skin.
                The light is absorbed by targeted structures, including
                melanin in pigmented areas and certain blood vessels.
              </p>

              <p>
                When the light energy is absorbed, it produces a controlled
                thermal effect in the targeted area. Depending on the concern
                being addressed, this process may help improve the appearance
                of dark spots, sun-related pigmentation and selected forms
                of visible redness.
              </p>

              {/* <p>
                Over time, the body's natural processes help clear treated
                pigment. The visible response and the number of sessions
                needed can vary depending on the skin concern, treatment area,
                skin characteristics and device settings.
              </p> */}
            </div>

            <div className="mt-9 rounded-2xl border border-[#ead8d2] bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3] text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#2a1d1f]">
                    Your safety comes first
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#6b5658]">
                    IPL settings and treatment suitability should be assessed
                    individually by a trained practitioner. A consultation
                    helps determine whether this light-based treatment is
                    appropriate for your skin.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENT OPTIONS */}
      <section id="treatment" className="relative overflow-hidden bg-[#f7eeeb] py-20 md:py-28">

        {/* Soft background decoration */}
        <div
          className="pointer-events-none absolute -left-32 top-20 size-80 rounded-full bg-[#e8b4a6]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-[#a35d58]/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">

          {/* SECTION INTRO */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              A personalized approach
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Treatment options
              <span className="block italic text-primary">
                for your skin goals.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Your practitioner will help determine which IPL approach may be
              suitable for your skin during an individual consultation.
            </p>
          </div>


          {/* IMAGE CARDS */}
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {treatmentOptions.map((option) => {
              const Icon = option.icon

              return (
                <article
                  // key={option.number}
                  className="group relative overflow-hidden rounded-[1.4rem] border border-[#ead8d2] bg-white shadow-[0_10px_35px_rgba(72,43,43,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(72,43,43,0.12)]"
                >
                  {/* IMAGE AREA */}
                  <div className="relative h-[175px] overflow-hidden bg-[#eadbd6] sm:h-[190px]">

                    <img
                      src={option.image}
                      alt={option.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/65 via-[#2a1d1f]/10 to-transparent" />

                    <div className="absolute inset-0 bg-[#a35d58]/[0.08] mix-blend-multiply" />

                    {/* <span className="absolute left-6 top-6 font-serif text-5xl text-white/80">
                      {option.number}
                    </span> */}

                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85">
                        IPL Treatment Focus
                      </p>

                      <div className="flex size-11 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-primary">
                        <Icon className="size-5" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>

                  {/* CONTENT AREA */}
                  <div className="relative p-6">

                    <div className="mb-5 h-px w-12 bg-[#d7aaa0] transition-all duration-500 group-hover:w-20" />

                    <h3 className="font-serif text-[1.65rem] leading-tight text-[#2a1d1f]">
                      {option.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#6b5658]">
                      {option.description}
                    </p>

                    <div className="mt-5 border-t border-[#ead8d2] pt-4">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8b7474]">
                        Treatment Pricing
                      </p>

                      <div className="mt-1 flex items-center justify-between gap-3">
                        <p className="font-serif text-xl font-semibold text-[#2a1d1f]">
                          Call for Pricing
                        </p>

                        <Link
                          to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                          target="_blank"
                          className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-primary transition-colors hover:text-[#2a1d1f]"
                        >
                          Book Now
                          <ArrowUpRight className="size-4" />
                        </Link>
                      </div>
                    </div>

                  </div>
                </article>
              )
            })}

          </div>


          {/* DISCLAIMER */}
          <p className="mx-auto mt-9 max-w-3xl text-center text-xs leading-6 text-[#806d6c]">
            Treatment suitability and settings are determined individually.
            These focus areas are discussed during consultation and are not a
            guarantee of results.
          </p>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative min-h-[430px] overflow-hidden rounded-[2rem]">
            <img
              src="/images/ipl/ipl-skin.jpeg"
              alt="IPL treatment equipment"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/35 to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Thoughtful skin care
              </p>
              <p className="mt-2 max-w-sm font-serif text-3xl leading-tight">
                Focused on your skin, not a one-size-fits-all routine.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Why consider IPL?
            </p>
            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              The benefits of a
              <span className="block italic text-primary">brighter outlook.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-[#6b5658]">
              IPL offers a versatile approach to addressing selected skin concerns.
              Depending on your skin assessment and treatment plan, it may help
              improve the appearance of acne-related concerns, visible redness,
              broken capillaries and signs of sun-related skin changes. The
              recommended approach is always tailored to your individual skin needs.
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
        </div>
      </section>

      {/* COMMON TREATMENT AREAS */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Areas that may be treated
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              More than just
              <span className="block italic text-primary">
                your complexion.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Depending on the skin concern and individual assessment,
              IPL treatment may be considered for different areas of the body.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'Face',
                description:
                  'Address selected concerns such as uneven pigmentation, sun spots and visible redness.',
                image: '/images/ipl/ipl-face.jpg',
              },
              {
                name: 'Neck',
                description:
                  'Help improve the appearance of uneven tone and visible signs of sun exposure.',
                image: '/images/ipl/ipl-neck.webp',
              },
              {
                name: 'Hands',
                description:
                  'Focus on the appearance of sun-related spots and uneven pigmentation.',
                image: '/images/ipl/ipl-hand.avif',
              },
              {
                name: 'Chest',
                description:
                  'Address selected visible pigmentation and sun-related skin concerns.',
                image: '/images/ipl/ipl-chest.jfif',
              },
            ].map((area) => (
              <article
                key={area.name}
                className="group overflow-hidden rounded-2xl border border-[#ead8d2] bg-[#fbf5f3]"
              >
                <div className="h-64 overflow-hidden bg-[#eadbd6]">
                  <img
                    src={area.image}
                    alt={`${area.name} IPL skin treatment area`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#2a1d1f]">
                    {area.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-[#806d6c]">
            Not every treatment area is suitable for every individual.
            Your practitioner will discuss appropriate areas during consultation.
          </p>
        </div>
      </section>

      {/* DURATION AND PRICING */}
      <section className="bg-[#f7eeeb] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Planning your visit
            </p>
            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Your treatment,
              <span className="block italic text-primary">planned with care.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Session timing and pricing will depend on your treatment area
              and personalized plan. Contact the clinic for current details.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-[#ead8d2] bg-white p-8">
              <Clock3 className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Treatment duration
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                20–45 minutes
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                A typical session may take approximately 20 to 45 minutes,
                depending on the treatment area and the individual plan.
              </p>
            </article>

            <article className="rounded-2xl border border-[#ead8d2] bg-white p-8">
              <Sparkles className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Recommended sessions
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                3–6 sessions
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                A course of 3 to 6 sessions may be recommended, depending on
                your skin concerns and response to treatment. Your practitioner
                will discuss an appropriate schedule during consultation.
              </p>
            </article>

            <article className="rounded-2xl border border-[#ead8d2] bg-white p-8">
              <ShieldCheck className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Downtime and recovery
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                Minimal downtime
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                Some temporary warmth or redness may occur after treatment.
                Your practitioner will provide aftercare instructions based
                on your skin and the treatment performed.
              </p>
            </article>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* <div
              // href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/30 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#2a1d1f] transition-colors hover:bg-white"
            >
              <Phone className="size-4 text-primary" />
              Call 
            </div> */}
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
      </section>

      {/* IDEAL CANDIDATES & AFTERCARE */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2">

          {/* IDEAL CANDIDATES */}
          <div className="rounded-[2rem] bg-[#f7eeeb] p-8 sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Is IPL right for you?
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#2a1d1f]">
              Who may benefit from
              <span className="block italic text-primary">
                IPL treatment?
              </span>
            </h2>


            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              IPL therapy may be considered for individuals looking to address
              selected skin concerns through a personalized, light-based treatment.
              A consultation helps determine which treatment approach, if any,
              is suitable for your skin.
            </p>


            <p className="mt-4 text-sm leading-7 text-[#6b5658]">
              It may be considered by people concerned about:
            </p>

            <ul className="mt-6 space-y-4">

              {[
                'Selected acne-related skin concerns.',
                'Certain forms of facial redness.',
                'Visible broken capillaries.',
                'Uneven-looking skin texture.',
                'Visible signs of sun-related skin changes.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-[#4f4041]">
                    {item}
                  </span>
                </li>
              ))}

            </ul>

            <div className="mt-8 border-t border-[#e6d2cb] pt-6">
              <p className="text-xs leading-6 text-[#806d6c]">
                IPL is not appropriate for everyone. Skin type, tanning,
                medications, medical history and other factors must be
                considered before treatment.
              </p>
            </div>
          </div>

          {/* AFTERCARE */}
          <div className="rounded-[2rem] bg-[#312425] p-8 text-white sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
              Protect your results
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-white">
              Caring for your skin
              <span className="block italic text-[#e8b4a6]">
                after IPL.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/70">
              Appropriate aftercare is an important part of your IPL
              treatment experience. Following your practitioner's
              recommendations can help protect your skin while it recovers.
            </p>

            <ul className="mt-7 space-y-5">
              {[
                'Avoid unnecessary direct sun exposure before and after treatment.',
                'Apply broad-spectrum sunscreen as directed by your practitioner.',
                'Follow the recommended skincare and post-treatment instructions.',
                'Avoid irritating skincare products if advised during recovery.',
                'Contact your practitioner if you experience an unexpected skin reaction.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e8b4a6]">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm leading-7 text-white/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs leading-6 text-white/60">
                Always follow the specific aftercare instructions provided
                by your treating practitioner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER: appears once verified photos are supplied */}
      {resultsImages.length > 0 && (
        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                Real treatment results
              </p>
              <h2 className="font-serif text-4xl text-[#2a1d1f] sm:text-5xl">
                Before & after
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#6b5658]">
                Individual results vary. Images are shared with permission and
                should be viewed as examples, not a guarantee of results.
              </p>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2">
              {resultsImages.map((result) => (
                <article
                  key={result.label}
                  className="overflow-hidden rounded-2xl border border-border bg-[#fbf5f3]"
                >
                  <div className="grid grid-cols-2">
                    <div>
                      <img
                        src={result.before}
                        alt={`${result.label} before treatment`}
                        className="aspect-[4/5] h-full w-full object-cover"
                      />
                      <p className="py-3 text-center text-[10px] font-semibold uppercase tracking-widest text-[#6b5658]">
                        Before
                      </p>
                    </div>
                    <div>
                      <img
                        src={result.after}
                        alt={`${result.label} after treatment`}
                        className="aspect-[4/5] h-full w-full object-cover"
                      />
                      <p className="py-3 text-center text-[10px] font-semibold uppercase tracking-widest text-[#6b5658]">
                        After
                      </p>
                    </div>
                  </div>
                  <p className="px-5 pb-5 text-center font-serif text-xl text-[#2a1d1f]">
                    {result.label}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* <CtaBand /> */}

      <CtaBand
        eyebrow="Advanced skin rejuvenation"
        title="Discover a treatment tailored to your skin."
        description="Book an individual consultation to explore our IPL treatment options and find the right approach for your skin concerns."
      />

    </>
  )
}
