
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { site } from '@/lib/site'

const benefits = [
  'Helps improve the appearance of hyperpigmentation and uneven skin tone.',
  'Targets visible signs of sun damage and sun-related pigmentation.',
  'May help improve selected acne-related concerns and breakouts.',
  'Helps reduce the appearance of broken capillaries and visible redness.',
  'May help improve the appearance of certain forms of rosacea.',
  'Can help soften the appearance of fine lines.',
  'Promotes a brighter, more refreshed-looking complexion and overall skin rejuvenation.',
]

const treatmentAreas = [
  {
    name: 'Face',
    description:
      'Targets visible pigmentation, sun damage, redness and uneven skin tone for a brighter-looking complexion.',
    image: '/images/brightening/ipl-face.jpg',
  },
  {
    name: 'Neck',
    description:
      'Helps improve the appearance of uneven tone and visible signs of sun exposure.',
    image: '/images/brightening/ipl-neck.webp',
  },
  {
    name: 'Hands',
    description:
      'Focuses on the appearance of sun-related spots and uneven pigmentation.',
    image: '/images/brightening/ipl-hand.avif',
  },
  {
    name: 'Chest',
    description:
      'Addresses selected visible pigmentation, sun spots and uneven skin tone.',
    image: '/images/brightening/ipl-chest.jfif',
  },
]

export default function SkinBrighteningPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#312425]">
        <div className="grid min-h-[calc(100svh-5rem)] lg:grid-cols-[0.92fr_1.08fr]">

          {/* Hero content */}
          <div className="relative z-10 flex items-center bg-gradient-to-br from-[#493437] via-[#3d2b2e] to-[#312425] px-6 py-20 pt-28 sm:px-10 lg:px-14 xl:px-20">
            <div className="max-w-xl">

              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
                Advanced Skin Brightening
              </p>

              <h1 className="font-serif text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl">
                Multi IPL
                <span className="mt-2 block italic text-[#e8b4a6]">
                  Skin Brightening
                </span>
                <span className="mt-2 block text-4xl text-white sm:text-5xl xl:text-6xl">
                  Treatment
                </span>
              </h1>

              <div className="mt-7 h-px w-20 bg-[#e8b4a6]/60" />

              <p className="mt-7 max-w-lg text-base leading-8 text-white/75">
                An advanced light-based skincare treatment designed to improve
                skin tone, reduce the appearance of pigmentation and enhance
                your skin's overall brightness for a clearer, more radiant
                complexion.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact?treatment=multi-ipl-skin-brightening-treatment#book"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#874a46]"
                >
                  Book Your Consultation
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href="#treatment"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-[#b9948d] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10"
                >
                  Explore Treatment
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-white/75">
                    Skin brightening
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
              src="/images/home/services/ipl.jpeg"
              alt="Intense Pulsed Light treatment for skin brightening"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div
              className="absolute inset-0 bg-[#312425]/25"
              aria-hidden="true"
            />

            <div
              className="absolute inset-0 bg-gradient-to-b from-[#312425]/40 via-transparent to-[#312425]/35"
              aria-hidden="true"
            />

            <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">
              <div className="ml-auto max-w-xs rounded-2xl border border-white/30 bg-white/85 p-5 shadow-xl backdrop-blur-md">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Your skin. Your treatment.
                </p>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  A brighter, more even-looking complexion.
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
              Understanding the treatment
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              What is Multi IPL
              <span className="block italic text-primary">
                Skin Brightening?
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#6b5658]">
              Advanced light-based skincare designed to address multiple
              visible skin concerns and enhance your natural radiance.
            </p>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#6b5658] sm:text-base">

            <p>
              <strong className="font-semibold text-[#2a1d1f]">
                Multi IPL Skin Brightening Treatment
              </strong>{' '}
              is an advanced skincare procedure that uses{' '}
              <strong className="font-semibold text-[#2a1d1f]">
                Intense Pulsed Light (IPL)
              </strong>{' '}
              technology to improve skin tone, reduce pigmentation and
              enhance overall brightness. It targets multiple skin concerns
              in a single treatment, helping promote a clearer, more radiant
              complexion.
            </p>

            <p>
              The treatment may address concerns such as hyperpigmentation,
              sun damage, redness, broken capillaries, selected acne-related
              concerns and the visible signs of skin ageing.
            </p>

            <p>
              Every treatment begins with an individual consultation. Your
              practitioner will assess your skin, discuss your concerns and
              determine whether IPL is an appropriate option for your
              treatment goals.
            </p>

            <Link
              to="/contact#book"
              className="inline-flex items-center gap-3 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-[#2a1d1f]"
            >
              Arrange a consultation
              <ArrowUpRight className="size-4" />
            </Link>

          </div>
        </div>
      </section>


      {/* HOW IPL WORKS */}
      <section className="bg-[#fbf5f3] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#eadbd6]">
            <img
              src="/images/brightening/ipl2.jpeg"
              alt="IPL technology used for skin brightening and rejuvenation"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/60 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                The science behind IPL
              </p>
              <h3 className="mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
                Broad-spectrum light. A targeted approach to skin concerns.
              </h3>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              How it works
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              How does IPL
              <span className="block italic text-primary">
                treatment work?
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-8 text-[#6b5658] sm:text-base">
              <p>
                IPL devices emit broad-spectrum light that penetrates the
                skin and targets melanin (pigment) and certain blood vessels.
                The light energy is absorbed by these targeted structures.
              </p>

              <p>
                This controlled light energy creates a thermal effect in
                the targeted areas. Depending on the skin concern being
                addressed, the treatment may help improve the appearance
                of dark spots, redness and uneven pigmentation.
              </p>

              <p>
                Over time, the body's natural processes help clear treated
                pigment. The visible response and number of sessions needed
                can vary depending on the skin concern, treatment area,
                individual skin characteristics and device settings.
              </p>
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
                    Treatment suitability and IPL settings should be
                    assessed individually by a trained professional.
                    Your consultation helps determine whether this
                    treatment is appropriate for your skin.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* SINGLE SIGNATURE TREATMENT */}
      <section id="treatment" className="relative overflow-hidden bg-[#f7eeeb] py-20 md:py-28">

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
              Our signature IPL treatment
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              One treatment.
              <span className="block italic text-primary">
                Multiple skin concerns.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              A personalized IPL approach designed to address multiple
              visible skin concerns as part of your skin brightening
              and rejuvenation goals.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_70px_rgba(67,42,43,0.08)]">
            <div className="grid md:grid-cols-[0.9fr_1.1fr]">

              <div className="relative min-h-[320px] bg-[#eadbd6] md:min-h-full">
                <img
                  src="/images/brightening/ipl.jpeg"
                  alt="Multi IPL Skin Brightening Treatment"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/35 to-transparent" />

                <div className="absolute bottom-6 left-6 rounded-full border border-white/40 bg-white/85 px-4 py-2 backdrop-blur-sm">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary">
                    Signature treatment
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <div className="flex size-12 items-center justify-center rounded-full bg-[#f3dcd3] text-primary">
                  <Sparkles className="size-5" />
                </div>

                <h3 className="mt-6 font-serif text-3xl leading-tight text-[#2a1d1f] sm:text-4xl">
                  Multi IPL Skin Brightening Treatment
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#6b5658]">
                  An advanced IPL procedure focused on pigmentation,
                  sun damage, redness and overall skin brightness.
                  Your treatment approach is determined according
                  to your skin assessment and individual needs.
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-[#ead8d2] pt-6">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#806d6c]">
                      Pricing
                    </p>
                    <p className="mt-1 font-serif text-2xl text-primary">
                      Call for Pricing
                    </p>
                  </div>

                  <Link
                    to="/contact?treatment=multi-ipl-skin-brightening-treatment#book"
                    className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-[#874a46]"
                    aria-label="Book Multi IPL Skin Brightening Treatment"
                  >
                    <ArrowUpRight className="size-5" />
                  </Link>
                </div>

                <Link
                  to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                  className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#874a46]"
                  target="blank"
                >
                  Book This Treatment
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>

            </div>
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-[#806d6c]">
            Treatment suitability, settings and expected results vary
            between individuals and are discussed during consultation.
          </p>

        </div>
      </section>


      {/* BENEFITS */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">

          <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-[#eadbd6]">
            <img
              src="/images/brightening/brightening.jfif"
              alt="IPL skin rejuvenation treatment"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/45 to-transparent" />

            <div className="absolute bottom-7 left-7 right-7 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Why consider Multi IPL?
              </p>
              <p className="mt-2 max-w-sm font-serif text-3xl leading-tight">
                A brighter, smoother and more refreshed-looking complexion.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Treatment benefits
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              The benefits of
              <span className="block italic text-primary">
                brighter-looking skin.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-[#6b5658]">
              Multi IPL Skin Brightening Treatment offers a versatile
              approach to multiple visible skin concerns. Depending on
              your skin assessment and treatment plan, IPL may help
              improve the appearance of pigmentation, sun damage,
              acne-related concerns, redness and fine lines while
              promoting overall skin rejuvenation and glow.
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
      <section className="bg-[#fbf5f3] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Common treatment areas
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              More than just
              <span className="block italic text-primary">
                your complexion.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Multi IPL Skin Brightening Treatment may be considered
              for different areas, depending on the skin concern and
              individual assessment.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {treatmentAreas.map((area) => (
              <article
                key={area.name}
                className="group overflow-hidden rounded-[1.5rem] bg-white shadow-[0_12px_40px_rgba(67,42,43,0.05)]"
              >
                <div className="relative h-64 overflow-hidden bg-[#eadbd6]">
                  <img
                    src={area.image}
                    alt={`IPL treatment area: ${area.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/45 to-transparent" />
                  <h3 className="absolute bottom-5 left-6 font-serif text-3xl text-white">
                    {area.name}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-sm leading-7 text-[#6b5658]">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-[#806d6c]">
            Not every treatment area is suitable for every individual.
            Your practitioner will assess the area and discuss
            suitability during consultation.
          </p>

        </div>
      </section>


      {/* PROCEDURE DETAILS */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Your treatment experience
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              What to expect
              <span className="block italic text-primary">
                during your treatment.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              A straightforward, non-surgical treatment experience
              with an approach tailored to your skin and treatment area.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            <article className="rounded-2xl border border-[#ead8d2] bg-[#fbf5f3] p-8">
              <Clock3 className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Treatment time
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                20–45 minutes
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                A typical session takes approximately 20 to 45 minutes,
                depending on the treatment area and individual plan.
              </p>
            </article>

            <article className="rounded-2xl border border-[#ead8d2] bg-[#fbf5f3] p-8">
              <Waves className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                During the procedure
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                Mild warmth
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                You may experience a mild tingling or warm sensation
                during the procedure. Individual experiences can vary.
              </p>
            </article>

            <article className="rounded-2xl border border-[#ead8d2] bg-[#fbf5f3] p-8">
              <Sparkles className="size-6 text-primary" />

              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Recommended sessions
              </h3>

              <p className="mt-3 font-serif text-3xl text-primary">
                3–6 sessions
              </p>

              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                A course of 3 to 6 sessions may be recommended for
                best results. The number and spacing of sessions
                depend on your skin concerns and response to treatment.
              </p>
            </article>

          </div>

          <div className="mt-8 rounded-2xl border border-[#ead8d2] bg-[#f7eeeb] p-7 sm:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                <ShieldCheck className="size-5" />
              </div>

              <div>
                <h3 className="font-serif text-2xl text-[#2a1d1f]">
                  Downtime and recovery
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#6b5658]">
                  Downtime is generally minimal, although slight redness
                  or temporary warmth may occur after treatment. Your
                  practitioner will provide aftercare instructions
                  based on your skin and the procedure performed.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <p
              // href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/30 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#2a1d1f] transition-colors hover:bg-[#fbf5f3]"
            >
              <Phone className="size-4 text-primary" />
              Call {site.phone}
            </p>

            <Link
              to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#874a46]"
              target="blank"
            >
              Book Now
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

        </div>
      </section>


      {/* IDEAL CANDIDATES & AFTERCARE */}
      <section className="bg-[#fbf5f3] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2">

          {/* IDEAL CANDIDATES */}
          <div className="rounded-[2rem] bg-white p-8 sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Is this treatment right for you?
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#2a1d1f]">
              Who may benefit from
              <span className="block italic text-primary">
                Multi IPL?
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              This treatment may be considered by people experiencing
              pigmentation, sun damage, redness or uneven skin tone
              who are looking for a non-invasive skin brightening solution.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#6b5658]">
              It may be suitable to explore for individuals concerned about:
            </p>

            <ul className="mt-6 space-y-4">
              {[
                'Hyperpigmentation and uneven skin tone.',
                'Visible sun spots and signs of sun damage.',
                'Certain forms of redness and broken capillaries.',
                'Selected acne-related skin concerns.',
                'Fine lines and a dull-looking complexion.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3] text-primary">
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
                IPL is not appropriate for everyone. Skin type, recent
                tanning, medications, medical history and other factors
                must be considered before treatment. Your practitioner
                will assess your individual suitability.
              </p>
            </div>
          </div>


          {/* AFTERCARE */}
          <div className="rounded-[2rem] bg-[#312425] p-8 text-white sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
              Protect your skin
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-white">
              Caring for your skin
              <span className="block italic text-[#e8b4a6]">
                before and after IPL.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/70">
              Proper sun protection and aftercare are important parts
              of your IPL treatment experience. Following your
              practitioner's recommendations can help protect your
              skin while it recovers.
            </p>

            <ul className="mt-7 space-y-5">
              {[
                'Avoid unnecessary direct sun exposure before and after treatment.',
                'Always use broad-spectrum sunscreen as recommended.',
                'Follow your practitioner’s pre-treatment and aftercare instructions.',
                'Avoid irritating skincare products if advised during recovery.',
                'Contact your practitioner if you experience an unexpected skin reaction.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e8b4a6]">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-white/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs leading-6 text-white/55">
                This treatment should be performed by a trained
                professional following an individual skin assessment.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* CTA */}
      <CtaBand
        eyebrow="Advanced skin brightening"
        title="Ready to reveal a brighter-looking complexion?"
        description="Book an individual consultation to explore Multi IPL Skin Brightening Treatment and discover whether it is the right approach for your skin concerns."
      />

    </>
  )
}
