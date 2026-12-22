
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Flower2,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Waves,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'

const bookingLink = '/contact?treatment=body-treatments#book'

const treatmentOptions = [
  {
    name: 'Neck & Back Treatment',
    price: '$40',
    tag: 'Targeted Body Care',
    image: '/images/massage/neck-back.webp',
    description:
      'A focused treatment for the neck and back, designed to provide a relaxing skincare and body-care experience while helping you unwind.',
    features: [
      'Focused neck and back care',
      'Relaxing treatment experience',
      'A convenient option for targeted care',
    ],
  },
  {
    name: 'Full Body Polish',
    price: '$120',
    tag: 'Body Exfoliation',
    image: '/images/massage/full-body.jpeg',
    description:
      'A full-body exfoliating treatment designed to help remove surface buildup and leave the skin feeling smoother, softer and refreshed.',
    features: [
      'Full-body exfoliation',
      'Helps smooth the feel of the skin',
      'Leaves skin feeling refreshed',
    ],
    featured: true,
  },
  {
    name: 'Aromatherapy Full Body Massage',
    price: '$110',
    tag: 'Relaxation & Wellness',
    image: '/images/massage/aroma.jpeg',
    description:
      'A relaxing full-body massage experience incorporating aromatic oils and soothing massage techniques to help you unwind and enjoy a moment of relaxation.',
    features: [
      'Full-body relaxation experience',
      'Aromatic oils',
      'Soothing massage techniques',
    ],
  },
  {
    name: 'Hot Stone Full Body Massage',
    price: '$120',
    tag: 'Warm Stone Experience',
    image: '/images/massage/hot-stones.jpeg',
    description:
      'A relaxing massage experience that incorporates comfortably warmed stones alongside massage techniques to create a soothing and calming experience.',
    features: [
      'Warm stone massage experience',
      'Full-body relaxation',
      'A calming spa treatment',
    ],
  },
]

const benefits = [
  {
    icon: Sparkles,
    title: 'Smoother-Feeling Skin',
    description:
      'Body exfoliation helps remove surface buildup and leaves the skin feeling softer and smoother.',
  },
  {
    icon: Heart,
    title: 'Time to Unwind',
    description:
      'Relaxation-focused treatments offer an opportunity to step away from everyday routines.',
  },
  {
    icon: Flower2,
    title: 'Sensory Experience',
    description:
      'Aromatic oils and warm stones add a soothing sensory element to selected massage treatments.',
  },
  {
    icon: Leaf,
    title: 'Personalized Experience',
    description:
      'Your treatment can be discussed with your provider to help select an option suited to your preferences.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Welcome & Consultation',
    description:
      'Your provider discusses your preferences, comfort level and any relevant sensitivities or health considerations.',
  },
  {
    number: '02',
    title: 'Treatment Preparation',
    description:
      'The treatment area is prepared and the products or materials required for your selected service are arranged.',
  },
  {
    number: '03',
    title: 'Your Treatment',
    description:
      'Enjoy your selected body treatment or massage in a calm, comfortable spa setting.',
  },
  {
    number: '04',
    title: 'Aftercare Guidance',
    description:
      'Your provider shares any relevant aftercare suggestions based on the treatment you received.',
  },
]

export default function BodyTreatmentsPage() {
  return (
    <main className="overflow-hidden bg-[#fbf5f3] text-[#2a1d1f]">

      {/* HERO */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#39292b] text-[#fffaf8] md:min-h-[760px]">
        <div className="absolute inset-0 -z-20">
          <img
            src="/images/home/spa-massage.jpeg"
            alt="Relaxing body treatment at Go with the Glow"
            className="h-full w-full object-cover object-center opacity-40"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24191b]/95 via-[#39292b]/80 to-[#39292b]/20" />

        <div className="mx-auto grid min-h-[680px] max-w-8xl items-center gap-12 px-6 py-24 md:min-h-[760px] md:grid-cols-[1.1fr_0.9fr] md:px-10 lg:px-20">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#e8b4a6]">
              <span className="h-px w-10 bg-[#e8b4a6]" />
              Relaxation & Body Care
            </div>

            <h1 className="font-[Cormorant_Garamond] text-6xl font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[86px]">
              Body Treatments
              <span className="mt-2 block italic text-[#e8b4a6]">
                & Massage
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#f4e8e4]/85 md:text-lg">
              Take a moment for yourself with relaxing body treatments,
              refreshing exfoliation and soothing massage experiences
              designed to help you feel refreshed and cared for.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to={bookingLink}
                className="group inline-flex items-center gap-3 rounded-full bg-[#e8b4a6] px-7 py-4 text-sm font-semibold text-[#39292b] transition hover:bg-[#f3dcd3]"
              >
                Book Your Consultation
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <a
                href="#treatments"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-[#c99d94] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffaf8] transition-colors hover:bg-white/10"
              >
                Explore Treatments
                <ArrowRight className="size-4" />
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-xs tracking-wide text-[#f4e8e4]/75">
              <span className="flex items-center gap-2">
                <Heart className="size-4 text-[#e8b4a6]" />
                Relaxation-Focused Care
              </span>
              <span className="flex items-center gap-2">
                <Flower2 className="size-4 text-[#e8b4a6]" />
                A Moment for Yourself
              </span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative ml-auto max-w-[440px]">
              <div className="absolute -right-5 -top-5 h-full w-full rounded-t-[220px] border border-[#e8b4a6]/50" />
              <img
                src="/images/home/spa-massage2.jpeg"
                alt="Luxury spa body massage experience"
                className="relative aspect-[4/5] w-full rounded-t-[220px] object-cover shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-12 max-w-[220px] rounded-2xl border border-white/10 bg-[#4b3739] p-6 shadow-xl">
                <Heart className="mb-3 size-6 text-[#e8b4a6]" />
                <p className="font-[Cormorant_Garamond] text-2xl leading-tight">
                  Make time to relax and recharge
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
          <div className="relative">
            <img
              src="/images/home/services/massage.jpg"
              alt="Relaxing spa body treatment setting"
              className="aspect-[5/4] w-full rounded-t-[180px] object-cover"
            />
            <div className="absolute -bottom-6 -right-5 hidden rounded-2xl bg-[#f3dcd3] px-7 py-6 md:block">
              <p className="font-[Cormorant_Garamond] text-3xl italic text-[#8f5753]">
                Relax. Refresh. Reconnect.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
              Your Time to Unwind
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-[1.05] md:text-6xl">
              Body Care That
              <span className="block italic text-[#a35d58]">
                Feels Like You
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-8 text-[#6b5658]">
              <p>
                Taking care of yourself goes beyond your daily skincare
                routine. Body treatments and massage experiences offer
                another way to make time for relaxation and personal care.
              </p>
              <p>
                At Go with the Glow, our body treatment collection includes
                exfoliating care, targeted neck and back treatments and
                relaxation-focused full-body massage options.
              </p>
              <p>
                Whether you are looking to refresh the feel of your skin or
                simply enjoy a calming spa experience, you can explore the
                available treatments and choose an option that suits your
                preferences.
              </p>
            </div>

            <div className="mt-8 flex items-start gap-4 border-l-2 border-[#e8b4a6] pl-5">
              <Leaf className="mt-1 size-5 shrink-0 text-[#a35d58]" />
              <p className="text-sm leading-7 text-[#6b5658]">
                Our massage services are relaxation and wellness treatments
                and are not presented as registered massage therapy (RMT)
                or medical treatment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#f3e6e1] px-6 py-24 md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
              The Experience
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
              A Little Time
              <span className="block italic text-[#a35d58]">
                Just for You
              </span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#6b5658]">
              Discover simple ways to make body care and relaxation part
              of your self-care routine.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.title}
                  className="group border border-[#e5cbc2] bg-[#fbf5f3] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-7 flex size-14 items-center justify-center rounded-full bg-[#f3dcd3] text-[#a35d58] transition group-hover:bg-[#a35d58] group-hover:text-white">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="font-[Cormorant_Garamond] text-2xl font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#6b5658]">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TREATMENT OPTIONS */}
      <section
        id="treatments"
        className="scroll-mt-24 px-6 py-24 md:px-10 md:py-32 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
                Explore Your Options
              </p>
              <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
                Our Body Treatments
                <span className="block italic text-[#a35d58]">
                  & Massage Services
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#6b5658]">
              From refreshing body exfoliation to soothing massage
              experiences, find the treatment that fits the kind of
              self-care you are looking for.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {treatmentOptions.map((treatment, index) => (
              <article
                key={treatment.name}
                className={`group relative flex flex-col overflow-hidden border ${treatment.featured
                    ? 'border-[#a35d58] bg-[#f3e6e1]'
                    : 'border-[#ead7d0] bg-white'
                  } transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                {treatment.featured && (
                  <div className="absolute right-5 top-5 z-10 rounded-full bg-[#a35d58] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                    Featured Treatment
                  </div>
                )}

                <div className="relative h-64 overflow-hidden bg-[#ead7d0]">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/45 to-transparent" />
                  <span className="absolute bottom-5 left-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    {treatment.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="max-w-lg font-[Cormorant_Garamond] text-3xl font-semibold leading-tight">
                      {treatment.name}
                    </h3>
                    <Sparkles className="mt-1 size-5 shrink-0 text-[#a35d58]" />
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#6b5658]">
                    {treatment.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {treatment.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#6b5658]"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-[#a35d58]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-[#ead7d0] pt-6">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#8a7372]">
                        Treatment Price
                      </span>
                      <span className="font-[Cormorant_Garamond] text-3xl font-semibold text-[#a35d58]">
                        {treatment.price}
                      </span>
                    </div>

                    <Link
                      to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                      className="group/link inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#39292b] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#a35d58]"
                      target="_blank"
                    >
                      Book Now
                      <ArrowUpRight className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-[#8a7372]">
            All prices are in CAD. Please confirm treatment details and
            suitability with your provider before booking.
          </p>
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="bg-[#39292b] px-6 py-24 text-[#fffaf8] md:px-10 md:py-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
              Your Spa Visit
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
              Your Time to
              <span className="block italic text-[#e8b4a6]">
                Relax & Recharge
              </span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-8 text-[#f4e8e4]/75">
              We want your visit to feel comfortable from beginning to end.
              Your provider will guide you through the selected service
              and help you understand what to expect.
            </p>
            <img
              src="/images/body-treatment-process.jpg"
              alt="Spa treatment room prepared for a relaxing visit"
              className="mt-10 aspect-[5/4] w-full max-w-md rounded-t-[150px] object-cover"
            />
          </div>

          <div className="space-y-0">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-[64px_1fr] gap-6 border-b border-white/15 py-8 first:pt-0"
              >
                <span className="font-[Cormorant_Garamond] text-3xl italic text-[#e8b4a6]">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-[Cormorant_Garamond] text-3xl font-medium">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-[#f4e8e4]/70">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="px-6 py-20 md:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl border-l-2 border-[#a35d58] pl-6">
          <div className="flex items-start gap-5">
            <ShieldCheck className="mt-1 size-7 shrink-0 text-[#a35d58]" />
            <div>
              <h3 className="font-[Cormorant_Garamond] text-3xl font-semibold">
                Your Comfort & Safety Come First
              </h3>
              <p className="mt-3 text-sm leading-8 text-[#6b5658]">
                Please let your provider know about allergies, skin
                sensitivities, injuries, recent procedures or any relevant
                health concerns before your appointment. Massage and body
                treatments may not be appropriate in every circumstance.
                Your provider can discuss any precautions and whether an
                alternative service would be more suitable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Make Time for Yourself"
        title="A Little Relaxation Goes a Long Way"
        description="Explore our body treatments and massage experiences, and find a moment of care that fits your routine. Book your next visit with Go with the Glow."
      />
    </main>
  )
}
