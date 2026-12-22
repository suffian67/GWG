
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Sparkles,
  ShieldCheck,
  Droplets,
  Leaf,
  Sun,
  CalendarDays,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'

const bookingLink = '/contact?treatment=algae-peel#book'

const treatmentOptions = [
  {
    name: 'Algae Peel Basic',
    price: '$120–$140',
    description:
      'A refreshing algae-based exfoliation treatment designed to improve the appearance of dull, uneven skin and reveal a smoother-looking complexion.',
    features: [
      'Gentle skin exfoliation',
      'Helps improve the look of uneven texture',
      'Supports a fresher, more radiant appearance',
    ],
    tag: 'Essential Treatment',
  },
  {
    name: 'Hydrating Algae + LED Combo',
    price: '$140–$180',
    description:
      'Combines an algae peel with hydrating skincare and LED light therapy to leave the skin feeling refreshed, comfortable and replenished.',
    features: [
      'Algae-based exfoliation',
      'Hydrating skincare support',
      'LED light therapy',
    ],
    tag: 'Hydration & Glow',
    featured: true,
  },
  {
    name: 'Advanced Algae Therapy',
    price: '$180–$200',
    description:
      'An enhanced algae treatment designed for clients seeking a more intensive skin-refreshing experience, with the approach selected according to individual skin needs.',
    features: [
      'Advanced algae-based treatment',
      'Focus on skin texture and radiance',
      'Personalized treatment approach',
    ],
    tag: 'Advanced Care',
  },
  {
    name: 'Zena Algae Peel',
    price: '$180',
    description:
      'A specialized algae peel experience designed to refresh the skin and improve the appearance of dullness and uneven texture.',
    features: [
      'Specialized algae peel formulation',
      'Helps refine the appearance of skin texture',
      'Leaves skin looking refreshed',
    ],
    tag: 'Signature Treatment',
  },
  {
    name: 'Glow Starter Package',
    price: '$350–$400',
    description:
      'A three-session skin-refreshing package combining chemical peel treatments with LED therapy to support a brighter, smoother-looking complexion over a series of visits.',
    features: [
      '3 treatment sessions',
      'Chemical peel treatment',
      'LED light therapy',
    ],
    tag: '3-Session Package',
  },
  {
    name: 'Ultimate Hydration Package',
    price: '$350',
    description:
      'A three-session hydration-focused package combining algae peel treatments with hydrating add-ons and LED therapy for a refreshed, nourished-looking complexion.',
    features: [
      '3 treatment sessions',
      'Algae peel treatment',
      'Hydrating add-ons and LED therapy',
    ],
    tag: '3-Session Package',
  },
]

const benefits = [
  {
    icon: Droplets,
    title: 'Refreshed-Looking Skin',
    description:
      'Helps improve the appearance of dullness and leaves the complexion looking fresher.',
  },
  {
    icon: Sparkles,
    title: 'Smoother Appearance',
    description:
      'Exfoliation helps refine the look of uneven skin texture and surface buildup.',
  },
  {
    icon: Sun,
    title: 'Enhanced Radiance',
    description:
      'Supports a brighter-looking complexion and a healthy-looking glow.',
  },
  {
    icon: Leaf,
    title: 'Personalized Care',
    description:
      'Treatment options can be selected according to your skin condition and skincare goals.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Skin Consultation',
    description:
      'Your provider reviews your skin concerns, skincare routine and treatment history to determine whether an algae peel is suitable.',
  },
  {
    number: '02',
    title: 'Skin Preparation',
    description:
      'The skin is cleansed and prepared for the selected algae-based treatment.',
  },
  {
    number: '03',
    title: 'Treatment Application',
    description:
      'The selected peel is applied according to its protocol and your provider’s assessment.',
  },
  {
    number: '04',
    title: 'Aftercare Guidance',
    description:
      'You receive instructions for caring for your skin after treatment, including sun protection and product guidance.',
  },
]

export default function AlgaePeelPage() {
  return (
    <main className="overflow-hidden bg-[#fbf5f3] text-[#2a1d1f]">

      {/* HERO */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#39292b] text-[#fffaf8] md:min-h-[760px]">
        <div className="absolute inset-0 -z-20">
          <img
            src="/images/home/services/algae.jpg"
            alt="Algae peel facial treatment at Go with the Glow"
            className="h-full w-full object-cover object-center opacity-45"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24191b]/95 via-[#39292b]/75 to-[#39292b]/15" />

        <div className="mx-auto grid min-h-[680px] max-w-8xl items-center gap-12 px-6 py-24 md:min-h-[760px] md:grid-cols-[1.1fr_0.9fr] md:px-10 lg:px-20">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#e8b4a6]">
              <span className="h-px w-10 bg-[#e8b4a6]" />
              Advanced Skin Treatments
            </div>

            <h1 className="font-[Cormorant_Garamond] text-6xl font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[88px]">
              Algae Peel
              <span className="block italic text-[#e8b4a6]">Treatments</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#f4e8e4]/85 md:text-lg">
              Discover algae-based skin treatments designed to refresh the
              complexion, refine the appearance of skin texture and bring out
              a naturally radiant-looking glow.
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
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#b9948d] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10"
              >
                Explore Treatments
                <ArrowRight className="size-4" />
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-xs tracking-wide text-[#f4e8e4]/75">
              <span className="flex items-center gap-2">
                <Sparkles className="size-4 text-[#e8b4a6]" />
                Skin Refreshing Treatments
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-[#e8b4a6]" />
                Personalized Skin Assessment
              </span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative ml-auto max-w-[440px]">
              <div className="absolute -right-5 -top-5 h-full w-full rounded-t-[220px] border border-[#e8b4a6]/50" />
              <img
                src="/images/home/services/algae.jpg"
                alt="Professional algae peel skincare treatment"
                className="relative aspect-[4/5] w-full rounded-t-[220px] object-cover shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-12 max-w-[220px] rounded-2xl border border-white/10 bg-[#4b3739] p-6 shadow-xl">
                <Sparkles className="mb-3 size-6 text-[#e8b4a6]" />
                <p className="font-[Cormorant_Garamond] text-2xl leading-tight">
                  A fresh approach to skin radiance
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
              src="/images/algae/algae.jpg"
              alt="Algae skincare ingredients and treatment preparation"
              className="aspect-[5/4] w-full rounded-t-[180px] object-cover"
            />
            <div className="absolute -bottom-6 -right-5 hidden rounded-2xl bg-[#f3dcd3] px-7 py-6 md:block">
              <p className="font-[Cormorant_Garamond] text-3xl italic text-[#8f5753]">
                Skin, renewed.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
              Understanding the Treatment
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-[1.05] md:text-6xl">
              What Are <span className="italic text-[#a35d58]">Algae Peels?</span>
            </h2>
            <div className="mt-7 space-y-5 text-[15px] leading-8 text-[#6b5658]">
              <p>
                Algae peels are professional skincare treatments that use
                algae-derived ingredients to exfoliate and refresh the skin.
                Depending on the formulation, these treatments may help
                improve the appearance of dullness, uneven texture and
                surface buildup.
              </p>
              <p>
                Some algae-based peel systems use microscopic marine
                ingredients or spicules to create a controlled exfoliating
                effect. The treatment method, intensity and expected skin
                response vary depending on the product and protocol used.
              </p>
              <p>
                At Go with the Glow, treatment selection begins with an
                individual skin assessment. Your provider will help determine
                which option is appropriate for your skin and goals.
              </p>
            </div>

            <div className="mt-8 flex items-start gap-4 border-l-2 border-[#e8b4a6] pl-5">
              <Leaf className="mt-1 size-5 shrink-0 text-[#a35d58]" />
              <p className="text-sm leading-7 text-[#6b5658]">
                Not every algae peel works the same way. Your treatment
                experience and aftercare will depend on the selected product
                and your skin's individual response.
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
              A Treatment Focused on
              <span className="block italic text-[#a35d58]">Skin Renewal</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#6b5658]">
              Algae peel treatments offer a professional exfoliation
              experience with options tailored to different skin preferences
              and skincare goals.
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
                Our Algae Peel
                <span className="block italic text-[#a35d58]">Treatments</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#6b5658]">
              From individual peel treatments to multi-session packages,
              discover an option that aligns with your skincare goals.
              Final treatment selection is made following consultation.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {treatmentOptions.map((treatment, index) => (
              <article
                key={treatment.name}
                className={`group relative flex flex-col overflow-hidden border ${
                  treatment.featured
                    ? 'border-[#a35d58] bg-[#f3e6e1]'
                    : 'border-[#ead7d0] bg-white'
                } transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                {treatment.featured && (
                  <div className="absolute right-5 top-5 z-10 rounded-full bg-[#a35d58] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                    Popular Choice
                  </div>
                )}

                <div className="relative h-52 overflow-hidden bg-[#ead7d0]">
                  <img
                    src={
                      index === 0
                        ? '/images/algae/basic.jpeg'
                        : index === 1
                          ? '/images/algae/hydrating.jpeg'
                          : index === 2
                            ? '/images/algae/advanced.jpeg'
                            : index === 3
                              ? '/images/algae/zena.jpeg'
                              : index === 4
                                ? '/images/algae/glow.jpeg'
                                : '/images/algae/hydration.jpeg'
                    }
                    alt={treatment.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/40 to-transparent" />
                  <span className="absolute bottom-5 left-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    {treatment.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-[Cormorant_Garamond] text-3xl font-semibold leading-tight">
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
            Prices are listed in CAD. Package prices cover the stated number
            of sessions. Final suitability and treatment details are
            confirmed during consultation.
          </p>
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="bg-[#39292b] px-6 py-24 text-[#fffaf8] md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
              Your Treatment Journey
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
              What to Expect
              <span className="block italic text-[#e8b4a6]">During Your Visit</span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-8 text-[#f4e8e4]/75">
              Every visit begins with understanding your skin. Your provider
              will guide you through the selected treatment and explain what
              to expect before, during and after your appointment.
            </p>
            <img
              src="/images/home/services/algae.jpg"
              alt="Professional skincare treatment preparation"
              className="mt-10 aspect-[5/4] w-full max-w-md rounded-t-[150px] object-cover"
            />
          </div>

          <div className="space-y-0">
            {steps.map((step, index) => (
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

      {/* AFTERCARE */}
      <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
              Caring for Your Skin
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
              Aftercare &
              <span className="block italic text-[#a35d58]">Skin Protection</span>
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#6b5658]">
              Aftercare varies depending on the algae peel formulation and
              treatment intensity. Your provider will give you instructions
              specific to your appointment. General guidance may include:
            </p>

            <div className="mt-8 space-y-5">
              {[
                'Use a gentle cleanser and follow the recommended skincare routine.',
                'Apply broad-spectrum sunscreen and limit direct sun exposure.',
                'Avoid exfoliating products, retinoids and other potentially irritating actives until your provider says they can be resumed.',
                'Avoid picking, scrubbing or manually removing peeling skin.',
                'Contact your provider if you experience unexpected or persistent irritation.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3]">
                    <Check className="size-3.5 text-[#a35d58]" />
                  </div>
                  <p className="text-sm leading-7 text-[#6b5658]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/dermabrasion/skin-care.jpeg"
              alt="Gentle skincare and sun protection products"
              className="aspect-[4/5] w-full rounded-t-[200px] object-cover"
            />
            <div className="absolute -bottom-6 -left-5 max-w-[230px] rounded-2xl bg-[#f3dcd3] p-6 shadow-xl">
              <Sun className="mb-3 size-6 text-[#a35d58]" />
              <p className="font-[Cormorant_Garamond] text-2xl leading-tight text-[#39292b]">
                Protect your glow with daily sun care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUITABILITY NOTE */}
      <section className="bg-[#f3e6e1] px-6 py-16 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 border-l-2 border-[#a35d58] pl-6 md:flex-row md:items-start md:gap-8">
          <ShieldCheck className="size-8 shrink-0 text-[#a35d58]" />
          <div>
            <h3 className="font-[Cormorant_Garamond] text-3xl font-semibold">
              Is an Algae Peel Right for You?
            </h3>
            <p className="mt-3 text-sm leading-8 text-[#6b5658]">
              Algae peel treatments are not suitable for everyone. Skin
              sensitivity, active irritation, certain skin conditions,
              medications and recent cosmetic procedures may affect
              suitability. A consultation is important before treatment.
              Always share your skincare routine and relevant medical or
              treatment history with your provider.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Your Skin, Your Glow"
        title="Ready to Refresh Your Skin?"
        description="Discover the algae peel treatment that fits your skincare goals. Book a consultation with Go with the Glow and let us help you choose your next step."
      />
    </main>
  )
}
