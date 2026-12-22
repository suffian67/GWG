
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Droplets,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  Microscope,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'

const bookingLink = '/contact?treatment=scalp-rejuvenation#book'

const treatmentOptions = [
  {
    name: 'Scalp Microneedling with Hair Growth Boosters',
    price: '$250',
    tag: 'Hair & Scalp Care',
    description:
      'A professional scalp treatment combining microneedling with selected hair growth boosters. Designed to support scalp care and complement an individualized hair restoration plan.',
    features: [
      'Scalp microneedling treatment',
      'Application of selected hair growth boosters',
      'Personalized scalp assessment',
    ],
  },
  {
    name: 'Hair Growth Serum Infusion with Ultrasound Device + Red Light Therapy',
    price: '$150',
    tag: 'Non-Needling Treatment',
    description:
      'A non-needling scalp treatment that combines topical hair growth serum application, ultrasound technology and red light therapy as part of a targeted scalp care experience.',
    features: [
      'Topical hair growth serum application',
      'Ultrasound-assisted treatment',
      'Red light therapy',
    ],
    featured: true,
  },
  {
    name: 'Derma Stamping with Hair Growth Serum',
    price: '$200',
    tag: 'Targeted Scalp Treatment',
    description:
      'A targeted scalp treatment using a professional derma stamping technique alongside hair growth serum. The approach is selected according to scalp condition and individual suitability.',
    features: [
      'Targeted derma stamping technique',
      'Hair growth serum application',
      'Scalp-focused treatment approach',
    ],
  },
  {
    name: 'Scalp Microneedling with Exosomes',
    price: '$300',
    tag: 'Advanced Scalp Care',
    description:
      'An advanced scalp treatment combining microneedling with an exosome-based topical product. Treatment suitability and product selection are assessed during consultation.',
    features: [
      'Professional scalp microneedling',
      'Exosome-based topical product',
      'Individual scalp assessment',
    ],
  },
]

const benefits = [
  {
    icon: Sparkles,
    title: 'Scalp-Focused Care',
    description:
      'Treatment options are designed around scalp condition and individual hair-care concerns.',
  },
  {
    icon: Droplets,
    title: 'Targeted Serum Application',
    description:
      'Selected treatments incorporate topical serums and hair growth boosters as part of the treatment protocol.',
  },
  {
    icon: Microscope,
    title: 'Advanced Techniques',
    description:
      'Options include microneedling, derma stamping, ultrasound technology and red light therapy.',
  },
  {
    icon: Leaf,
    title: 'Personalized Approach',
    description:
      'Your provider can help identify an appropriate treatment option based on your scalp and goals.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Scalp Consultation',
    description:
      'Your provider discusses your hair and scalp concerns, reviews your treatment history and assesses whether the selected procedure is suitable.',
  },
  {
    number: '02',
    title: 'Treatment Preparation',
    description:
      'The scalp is prepared according to the selected treatment protocol. Your provider explains the procedure and answers any questions.',
  },
  {
    number: '03',
    title: 'Treatment Session',
    description:
      'The selected technique is performed using the appropriate products and equipment for your treatment plan.',
  },
  {
    number: '04',
    title: 'Aftercare & Follow-Up',
    description:
      'You receive aftercare instructions and guidance on any recommended follow-up appointments.',
  },
]

export default function ScalpRejuvenationPage() {
  return (
    <main className="overflow-hidden bg-[#fbf5f3] text-[#2a1d1f]">

      {/* HERO */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#39292b] text-[#fffaf8] md:min-h-[760px]">
        <div className="absolute inset-0 -z-20">
          <img
            src="/images/home/services/scalp.jpeg"
            alt="Professional scalp rejuvenation treatment"
            className="h-full w-full object-cover object-center opacity-40"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24191b]/95 via-[#39292b]/80 to-[#39292b]/20" />

        <div className="mx-auto grid min-h-[680px] max-w-8xl items-center gap-12 px-6 py-24 md:min-h-[760px] md:grid-cols-[1.1fr_0.9fr] md:px-10 lg:px-20">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#e8b4a6]">
              <span className="h-px w-10 bg-[#e8b4a6]" />
              Advanced Scalp Treatments
            </div>

            <h1 className="font-[Cormorant_Garamond] text-6xl font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[82px]">
              Scalp Rejuvenation
              <span className="mt-2 block italic text-[#e8b4a6]">
                & Hair Restoration
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#f4e8e4]/85 md:text-lg">
              Discover professional scalp treatments that combine advanced
              techniques and targeted topical products to support your
              personalized hair and scalp care journey.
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
                <Sparkles className="size-4 text-[#e8b4a6]" />
                Advanced Scalp Care
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-[#e8b4a6]" />
                Personalized Assessment
              </span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative ml-auto max-w-[440px]">
              <div className="absolute -right-5 -top-5 h-full w-full rounded-t-[220px] border border-[#e8b4a6]/50" />
              <img
                src="/images/home/services/scalp.jpeg"
                alt="Scalp treatment in a professional medspa"
                className="relative aspect-[4/5] w-full rounded-t-[220px] object-cover shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-12 max-w-[220px] rounded-2xl border border-white/10 bg-[#4b3739] p-6 shadow-xl">
                <Sparkles className="mb-3 size-6 text-[#e8b4a6]" />
                <p className="font-[Cormorant_Garamond] text-2xl leading-tight">
                  A personalized approach to scalp care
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
              src="/images/scalp/scalp-ultra.jpeg"
              alt="Professional scalp and hair care treatment"
              className="aspect-[5/4] w-full rounded-t-[180px] object-cover"
            />
            <div className="absolute -bottom-6 -right-5 hidden rounded-2xl bg-[#f3dcd3] px-7 py-6 md:block">
              <p className="font-[Cormorant_Garamond] text-3xl italic text-[#8f5753]">
                Care starts at the scalp.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
              Understanding the Treatments
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-[1.05] md:text-6xl">
              What Is Scalp
              <span className="block italic text-[#a35d58]">
                Rejuvenation?
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-8 text-[#6b5658]">
              <p>
                Scalp rejuvenation refers to a range of professional treatments
                designed to address scalp and hair-care concerns through
                different techniques and topical products. Depending on the
                treatment, these may include microneedling, derma stamping,
                serum application, ultrasound technology or red light therapy.
              </p>
              <p>
                Some procedures use specialized devices to create controlled
                stimulation on the scalp, while others focus on applying
                selected topical formulations. The treatment approach depends
                on the technique, products used and individual assessment.
              </p>
              <p>
                At Go with the Glow, we offer several scalp treatment options
                so your provider can discuss which approach may be appropriate
                for your needs and expectations.
              </p>
            </div>

            <div className="mt-8 flex items-start gap-4 border-l-2 border-[#e8b4a6] pl-5">
              <Leaf className="mt-1 size-5 shrink-0 text-[#a35d58]" />
              <p className="text-sm leading-7 text-[#6b5658]">
                Hair thinning and hair loss can have different underlying
                causes. A professional scalp treatment is not a substitute
                for medical assessment when hair loss is sudden, unexplained
                or persistent.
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
              The Treatment Experience
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
              A More Targeted
              <span className="block italic text-[#a35d58]">
                Approach to Scalp Care
              </span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#6b5658]">
              Explore treatment options that combine professional techniques
              with selected topical products and advanced skincare technology.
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
                Our Scalp
                <span className="block italic text-[#a35d58]">
                  Treatment Options
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#6b5658]">
              Choose from targeted scalp treatments and advanced techniques.
              Your provider can help you understand the differences and
              discuss an appropriate option during consultation.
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
                    src={
                      index === 0
                        ? '/images/scalp/microneedling.jpeg'
                        : index === 1
                          ? '/images/scalp/red-light.jpeg'
                          : index === 2
                            ? '/images/scalp/derma-stamp.jpeg'
                            : '/images/scalp/exosomes.jpeg'
                    }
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
            All prices are in CAD. Treatment suitability, product selection
            and recommended treatment frequency are discussed during
            consultation.
          </p>
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="bg-[#39292b] px-6 py-24 text-[#fffaf8] md:px-10 md:py-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
              Your Treatment Journey
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
              What to Expect
              <span className="block italic text-[#e8b4a6]">
                During Your Visit
              </span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-8 text-[#f4e8e4]/75">
              Your appointment is tailored to the treatment selected. From
              initial scalp assessment to aftercare guidance, each step is
              designed to help you understand your treatment experience.
            </p>
            <img
              src="/images/scalp-process.jpg"
              alt="Professional scalp treatment preparation"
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

      {/* AFTERCARE */}
      <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
              Supporting Your Scalp
            </p>
            <h2 className="font-[Cormorant_Garamond] text-5xl font-medium leading-tight md:text-6xl">
              Aftercare &
              <span className="block italic text-[#a35d58]">
                Ongoing Care
              </span>
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#6b5658]">
              Aftercare depends on the technique and products used. Your
              provider will give you instructions specific to your session.
              General guidance may include:
            </p>

            <div className="mt-8 space-y-5">
              {[
                'Follow the scalp cleansing and product instructions provided after your treatment.',
                'Avoid scratching, rubbing or irritating the treated area.',
                'Avoid applying unapproved active products to the scalp immediately after treatment.',
                'Follow your provider’s guidance about washing your hair and returning to your regular routine.',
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
              src="/images/scalp/after-care.jpeg"
              alt="Hair and scalp care products"
              className="aspect-[4/5] w-full rounded-t-[200px] object-cover"
            />
            <div className="absolute -bottom-6 -left-5 max-w-[230px] rounded-2xl bg-[#f3dcd3] p-6 shadow-xl">
              <Droplets className="mb-3 size-6 text-[#a35d58]" />
              <p className="font-[Cormorant_Garamond] text-2xl leading-tight text-[#39292b]">
                Consistent care matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUITABILITY */}
      <section className="bg-[#f3e6e1] px-6 py-16 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 border-l-2 border-[#a35d58] pl-6 md:flex-row md:items-start md:gap-8">
          <ShieldCheck className="size-8 shrink-0 text-[#a35d58]" />
          <div>
            <h3 className="font-[Cormorant_Garamond] text-3xl font-semibold">
              Is Scalp Rejuvenation Right for You?
            </h3>
            <p className="mt-3 text-sm leading-8 text-[#6b5658]">
              Not every scalp treatment is suitable for every person.
              Scalp infections, irritation, certain skin conditions,
              medications and other health factors may affect eligibility.
              Microneedling-based procedures require particular care and
              professional assessment. If you are experiencing sudden or
              unexplained hair loss, consult a qualified healthcare
              professional to investigate the cause before proceeding.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Your Hair & Scalp Care Journey"
        title="Take the Next Step Toward Healthier-Looking Hair"
        description="Explore our scalp rejuvenation treatments and discover an approach that aligns with your individual needs. Book a consultation with Go with the Glow."
      />
    </main>
  )
}
