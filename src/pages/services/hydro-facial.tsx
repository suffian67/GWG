
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Droplets,
  Sparkles,
  Waves,
  ShieldCheck,
  Clock3,
  Heart,
  Sun,
  CircleCheck,
} from 'lucide-react'
import { site } from '@/lib/site'
import { CtaBand } from '@/components/cta-band'

const bookingLink = '/contact?treatment=hydra-facial#book'

const treatments = [
  {
    number: '01',
    title: 'HydraFacial – 11 Steps',
    price: '$150',
    description:
      'A comprehensive facial experience combining multiple steps of cleansing, exfoliation, extraction and hydration for refreshed, glowing-looking skin.',
    image: '/images/hydra/hydra-facial.jpeg',
    tag: 'Signature Experience',
  },
  {
    number: '02',
    title: 'Diamond Glow Facial',
    price: '$150',
    description:
      'A resurfacing and serum-infusion facial designed to improve the appearance of skin texture, smoothness and radiance.',
    image: '/images/home/packages/diamond-glow.jpeg',
    tag: 'Skin Resurfacing',
  },
  {
    number: '03',
    title: 'Hydrating Facial',
    price: '$100',
    description:
      'A nourishing facial focused on replenishing moisture and refreshing dry, tired or dull-looking skin.',
    image: '/images/hydra/hydrating facial.jpeg',
    tag: 'Deep Hydration',
  },
]

const steps = [
  {
    number: '01',
    title: 'Cleansing & Exfoliation',
    description:
      'The skin is cleansed and gently exfoliated to remove surface impurities and dead skin cells, helping reveal a fresher-looking complexion.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Gentle Acid Peel',
    description:
      'A gentle peel solution helps loosen dirt, debris and buildup within the pores without relying on aggressive manual exfoliation.',
    icon: Droplets,
  },
  {
    number: '03',
    title: 'Extraction',
    description:
      'Specialized vacuum-assisted technology helps remove impurities and congestion from the pores.',
    icon: Waves,
  },
  {
    number: '04',
    title: 'Hydration',
    description:
      'The final step infuses the skin with moisturizing and nourishing serums to leave it feeling refreshed and hydrated.',
    icon: Heart,
  },
]

const benefits = [
  'Deeply cleanses and hydrates the skin',
  'Helps improve the appearance of fine lines',
  'Supports smoother-looking skin texture',
  'Helps improve the appearance of uneven skin tone',
  'Helps remove surface impurities and pore congestion',
  'Leaves the skin looking refreshed and radiant',
]

export default function HydroFacialPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#39292B]">
        <div className="grid min-h-[680px] lg:min-h-[760px] lg:grid-cols-[0.92fr_1.08fr]">

          {/* TEXT SIDE */}
          <div className="relative z-10 flex items-center px-6 pb-16 pt-32 sm:px-10 lg:px-14 xl:px-20">
            <div className="max-w-xl">

              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
                <span className="h-px w-9 bg-[#e8b4a6]/70" />
                Skin Hydration & Renewal
              </p>

              <h1 className="font-serif text-5xl font-medium leading-[1.04] tracking-tight text-[#fffaf8] sm:text-6xl xl:text-7xl">
                A deeper kind
                <span className="block italic text-[#e8b4a6]">
                  of hydration.
                </span>
                <span className="mt-2 block text-4xl sm:text-5xl">
                  Hydro Facial Treatments
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-[#f3dcd3]">
                Give your skin a fresh start with treatments designed to
                cleanse, exfoliate and replenish moisture. Discover a
                refreshed complexion and a healthy-looking glow.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={bookingLink}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#874a46]"
                >
                  Book Your Facial
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href="#our-treatments"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-[#c99d94] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffaf8] transition-colors hover:bg-white/10"
                >
                  Explore Treatments
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-[#c99d94]/40 pt-6">
                <div className="flex items-center gap-2.5">
                  <Droplets className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-[#f3dcd3]">
                    Deep hydration
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Sparkles className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-[#f3dcd3]">
                    Fresh-looking glow
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* IMAGE SIDE */}
          <div className="relative min-h-[460px] overflow-hidden bg-[#eadbd6] lg:min-h-full">
            <img
              src="/images/home/services/hydra.jpg"
              alt="Relaxing professional facial treatment"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#f4e7e1]/20 via-transparent to-[#2a1d1f]/10" />

            <div className="absolute bottom-8 left-6 right-6 sm:bottom-12 sm:left-10 sm:right-10">
              <div className="ml-auto max-w-[290px] rounded-2xl border border-white/50 bg-white/85 p-6 shadow-xl backdrop-blur-md">
                <Droplets className="size-6 text-primary" />
                <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Your skin deserves care
                </p>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  Cleanse. Nourish. Hydrate. Glow.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Get to know the treatment
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              What is a
              <span className="block italic text-primary">
                HydraFacial?
              </span>
            </h2>

            <div className="mt-7 h-px w-16 bg-[#d7aaa0]" />

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#6b5658]">
              A multi-step skincare experience that brings cleansing,
              exfoliation, extraction and hydration together in one
              treatment.
            </p>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#6b5658] sm:text-base">
            <p>
              A <strong className="font-semibold text-[#2a1d1f]">HydraFacial</strong>{' '}
              is a non-invasive skincare treatment that combines several
              steps to improve the overall appearance of the skin. It uses
              specialized technology to cleanse and exfoliate the skin,
              help remove pore impurities and deliver hydrating serums.
            </p>

            <p>
              It can be a suitable option for people concerned about
              dryness, dullness, uneven-looking texture or congested pores.
              The treatment can be adapted to individual skin needs, with
              suitability discussed during consultation.
            </p>

            <p>
              At Go with the Glow Medspa, we offer a selection of facial
              treatments focused on hydration, skin refreshment and a
              brighter-looking complexion.
            </p>

            <Link
              to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
              className="inline-flex items-center gap-3 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-[#2a1d1f]"
            >
              Book your facial treatment
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* FOUR STEP EXPERIENCE */}
      <section className="relative overflow-hidden bg-[#f7eeeb] py-20 md:py-28">

        <div className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-[#e8b4a6]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              The HydraFacial experience
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Four steps.
              <span className="block italic text-primary">
                One refreshed complexion.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Discover the key stages of the HydraFacial process, from
              cleansing and exfoliation to the final infusion of hydration.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon

              return (
                <article
                  key={step.number}
                  className="relative rounded-[1.4rem] border border-[#ead8d2] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(72,43,43,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-4xl text-[#d7aaa0]">
                      {step.number}
                    </span>

                    <div className="flex size-12 items-center justify-center rounded-full bg-[#f7eeeb] text-primary">
                      <Icon className="size-5" strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="mt-8 h-px w-10 bg-[#d7aaa0]" />

                  <h3 className="mt-5 font-serif text-2xl leading-tight text-[#2a1d1f]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#6b5658]">
                    {step.description}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="absolute -right-3 top-1/2 z-10 hidden size-6 items-center justify-center rounded-full border border-[#ead8d2] bg-white text-primary lg:flex">
                      <ArrowRight className="size-3" />
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-[#806d6c]">
            These steps describe the HydraFacial process. Other facial
            treatments may use different techniques and products.
          </p>

        </div>
      </section>

      {/* TREATMENT OPTIONS */}
      <section id="our-treatments" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                Choose your experience
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
                Find your
                <span className="block italic text-primary">
                  perfect facial.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#6b5658]">
              Different skin needs call for different approaches.
              Explore our facial treatments and find the experience
              that feels right for you.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment) => (
              <article
                key={treatment.number}
                className="group overflow-hidden rounded-[1.4rem] border border-[#ead8d2] bg-[#fbf5f3] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(72,43,43,0.10)]"
              >
                <div className="relative h-[190px] overflow-hidden bg-[#eadbd6]">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/50 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/75 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#493437] backdrop-blur-sm">
                    {treatment.tag}
                  </span>

                  <span className="absolute bottom-5 right-5 font-serif text-4xl text-white/85">
                    {treatment.number}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl leading-tight text-[#2a1d1f]">
                    {treatment.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#6b5658]">
                    {treatment.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e9d2ca] pt-5">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8b7474]">
                        Treatment Price
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[#2a1d1f]">
                        {treatment.price}
                      </p>
                    </div>

                    <Link
                      to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-primary transition-colors hover:text-[#2a1d1f]"
                      target='blank'
                    >
                      Book Now
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-[#806d6c]">
            Your treatment will be selected according to your skin needs
            and individual consultation.
          </p>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="relative overflow-hidden bg-[#3d2b2e] py-20 text-white md:py-28">

        <div className="pointer-events-none absolute -left-32 bottom-0 size-96 rounded-full bg-[#e8b4a6]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
              The glow benefits
            </p>

            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Give your skin
              <span className="block italic text-[#e8b4a6]">
                a little more love.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-white/70">
              A well-chosen facial can help refresh the appearance of
              your skin while giving it the care and hydration it needs.
              Discover some of the benefits associated with our facial
              treatments.
            </p>

            <Link
              to={bookingLink}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#e8b4a6]/60 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#3d2b2e]"
            >
              Book a facial consultation
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-4 border-b border-white/15 pb-5">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8b4a6]/15 text-[#e8b4a6]">
                  <Check className="size-4" />
                </div>

                <p className="text-sm leading-7 text-white/85">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* IDEAL FOR */}
      <section className="bg-[#f7eeeb] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">

          <div className="relative min-h-[390px] overflow-hidden rounded-[1.5rem] bg-[#eadbd6]">
            <img
              src="/images/hydra/hydra-approach.jpeg"
              alt="Relaxing facial skincare treatment"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/35 to-transparent" />

            <div className="absolute bottom-6 left-6 rounded-xl border border-white/40 bg-white/85 p-5 backdrop-blur-md">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
                A moment for yourself
              </p>
              <p className="mt-1 font-serif text-2xl text-[#2a1d1f]">
                Your skin, refreshed.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Is it right for you?
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              A fresh approach
              <span className="block italic text-primary">
                to skin care.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#6b5658]">
              HydraFacial may be worth considering if you are looking
              to refresh your skin without an intensive treatment.
              It may be suitable for people concerned about:
            </p>

            <div className="mt-7 space-y-4">
              {[
                'Dryness and dehydration',
                'Dull or tired-looking skin',
                'Congested pores and excess oil',
                'Uneven-looking skin texture',
                'Fine lines and early signs of ageing',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CircleCheck className="size-5 shrink-0 text-primary" />
                  <span className="text-sm text-[#493437]">{item}</span>
                </div>
              ))}
            </div>

            <p className="mt-7 border-l-2 border-[#d7aaa0] pl-5 text-xs leading-6 text-[#806d6c]">
              Skin conditions, sensitivities and individual treatment
              suitability should be discussed during your consultation.
            </p>
          </div>

        </div>
      </section>

      {/* DURATION & RESULTS */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              Your appointment
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              A little time.
              <span className="block italic text-primary">
                A refreshed feeling.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Enjoy a facial experience that fits comfortably into
              your self-care routine.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">

            <div className="rounded-[1.3rem] border border-[#ead8d2] bg-[#fbf5f3] p-8 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#f3dcd3] text-primary">
                <Clock3 className="size-5" />
              </div>

              <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8b7474]">
                HydraFacial Duration
              </p>

              <p className="mt-2 font-serif text-4xl text-[#2a1d1f]">
                30–45
              </p>

              <p className="mt-1 text-xs text-[#6b5658]">
                Minutes
              </p>
            </div>

            <div className="rounded-[1.3rem] border border-[#ead8d2] bg-[#fbf5f3] p-8 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#f3dcd3] text-primary">
                <Sun className="size-5" />
              </div>

              <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8b7474]">
                After Your Treatment
              </p>

              <p className="mt-2 font-serif text-3xl text-[#2a1d1f]">
                Fresh & Glowing
              </p>

              <p className="mt-2 text-xs leading-6 text-[#6b5658]">
                Many clients notice a refreshed appearance immediately.
              </p>
            </div>

          </div>

          <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-6 text-[#806d6c]">
            The duration above refers to the HydraFacial. Other facial
            treatments may have different appointment times. Individual
            results and experiences vary.
          </p>

        </div>
      </section>

      {/* AFTERCARE */}
      <section className="bg-[#f7eeeb] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                Keep your glow going
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
                Care that continues
                <span className="block italic text-primary">
                  beyond the facial.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#6b5658]">
                Following your treatment, gentle skincare and good
                daily habits can help support your skin's appearance.
                Your practitioner can recommend aftercare based on
                the facial you receive.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Keep skin hydrated',
                  text: 'Use a gentle moisturizer to help maintain skin hydration.',
                },
                {
                  title: 'Wear sun protection',
                  text: 'Apply broad-spectrum sunscreen as part of your daily routine.',
                },
                {
                  title: 'Choose gentle skincare',
                  text: 'Follow the product recommendations provided after your facial.',
                },
                {
                  title: 'Follow your aftercare',
                  text: 'Use the personalized guidance provided by your practitioner.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#ead8d2] bg-white p-6"
                >
                  <ShieldCheck className="size-5 text-primary" />
                  <h3 className="mt-4 font-serif text-xl text-[#2a1d1f]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#6b5658]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your glow begins here"
        title="Ready for your hydration moment?"
        description="Give your skin the care it deserves. Explore our facial treatments and find the right experience for your skin."
        buttonText="Book Your Facial"
      />

    </>
  )
}
