
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Sparkles,
  Droplets,
  Heart,
  ShieldCheck,
} from 'lucide-react'

import { CtaBand } from '@/components/cta-band'
import { useState } from 'react'

const bookingLink = '/contact?treatment=medical-grade-facials#book'

const treatmentGroups = [
  {
    number: '01',
    title: 'Everyday & Customized Care',
    description:
      'Thoughtfully selected facials for hydration, maintenance and everyday skin wellness.',
    treatments: [
      {
        name: 'Customized Facial',
        price: '$100',
        image: '/images/medical/customized.jpeg',
        description:
          'A personalized facial tailored to your skin type and individual skincare needs. Treatment steps and products are selected to complement your complexion and skincare goals.',
      },
      {
        name: 'Hydrating Facial',
        price: '$100',
        image: '/images/medical/hydrating.jpeg',
        description:
          'A moisture-focused facial designed to replenish the skin, improve the appearance of dryness and leave your complexion feeling soft, comfortable and refreshed.',
      },
      {
        name: 'Age Smart Facial',
        price: '$100',
        image: '/images/medical/smart.jpeg',
        description:
          'A targeted skincare experience focused on mature or tired-looking skin, with an emphasis on nourishment, hydration and a refreshed-looking complexion.',
      },
      {
        name: 'Teen Facial',
        price: '$90',
        image: '/images/medical/teen.jpeg',
        description:
          'A gentle facial experience designed around the needs of younger skin, with attention to cleansing, skin comfort and age-appropriate skincare.',
      },
      {
        name: 'Full Back Facial',
        price: '$120',
        image: '/images/medical/fullback.jpeg',
        description:
          'A professional skincare treatment focused on the back area, with cleansing and exfoliation to help improve the appearance and feel of the skin.',
      },
    ],
  },
  {
    number: '02',
    title: 'Targeted Skin Treatments',
    description:
      'Facials designed to address specific concerns such as dullness, visible ageing and blemish-prone skin.',
    treatments: [
      {
        name: 'Anti-Aging Facial',
        price: '$120',
        image: '/images/medical/anti-aging.jpeg',
        description:
          'A rejuvenating facial focused on hydration, nourishment and the appearance of fine lines. A thoughtful option for skin that could benefit from extra care and a refreshed appearance.',
      },
      {
        name: 'Acne Treatment Facial',
        price: '$110',
        image: '/images/medical/acne.jpeg',
        description:
          'A targeted facial for congested and acne-prone skin. The approach is selected according to individual skin needs, with a focus on cleansing and improving the appearance of the complexion.',
      },
      {
        name: 'Vitamin C Brightening Facial',
        price: '$120',
        image: '/images/medical/vitamin.png',
        description:
          'A brightening-focused treatment featuring Vitamin C skincare to help improve the appearance of dullness and uneven skin tone while leaving the complexion looking refreshed.',
      },
      {
        name: 'Circadia Oxygen RX Facial',
        price: '$130',
        image: '/images/medical/circadia.jpg',
        description:
          'An oxygen-focused facial treatment designed to refresh the appearance of the complexion and provide a revitalizing skincare experience.',
      },
      {
        name: 'Oxygen Facial',
        price: '$120',
        image: '/images/medical/oxygen.jpeg',
        description:
          'A refreshing facial experience focused on a revitalized, healthy-looking complexion, with an emphasis on skin freshness and nourishment.',
      },
      {
        name: '24K Gold Facial',
        price: '$130',
        image: '/images/medical/gold.jpeg',
        description:
          'A luxurious facial experience featuring gold-inspired skincare and nourishing products, designed to leave the skin looking refreshed and radiant.',
      },
    ],
  },
  {
    number: '03',
    title: 'Special Occasion & Signature Facials',
    description:
      'Specially selected treatments for a radiant finish, event preparation or an extra touch of care.',
    treatments: [
      {
        name: 'Oxygenceuticals Astrodome Korean Glass Glow Facial',
        price: '$170',
        image: '/images/medical/korean-glass.jpeg',
        description:
          'A Korean-inspired glass-glow facial designed to leave the complexion looking hydrated, smooth and radiant. An indulgent skincare experience for those seeking a luminous finish.',
      },
      {
        name: 'Bridal Glow Facial',
        price: '$250',
        image: '/images/home/signature/bridal.jpeg',
        description:
          'A special-occasion facial designed to help the skin look refreshed and luminous. Treatment planning can be tailored around your skincare needs and event timeline.',
      },
      {
        name: 'Express Glow Facial with Serum Infusion',
        price: '$85',
        image: '/images/medical/serum.jpeg',
        description:
          'A shorter glow-focused treatment featuring serum infusion for a refreshed appearance. A convenient option when you want a little extra skincare care in less time.',
        duration: '45 minutes',
      },
    ],
  },
]


function TreatmentMenu({
  group,
}: {
  group: (typeof treatmentGroups)[number]
}) {
  const [activeIndex, setActiveIndex] = useState(0)

  const activeTreatment = group.treatments[activeIndex]

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">

      {/* LEFT: TREATMENT SELECTOR */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
          Collection {group.number}
        </p>

        <h3 className="mt-4 max-w-sm font-serif text-3xl leading-tight text-[#2a1d1f] sm:text-4xl">
          {group.title}
        </h3>

        <p className="mt-4 max-w-sm text-sm leading-7 text-[#6b5658]">
          {group.description}
        </p>

        {/* EXISTING TREATMENT LIST */}
        <div className="mt-8 space-y-2">
          {group.treatments.map((treatment, index) => (
            <button
              key={treatment.name}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${activeIndex === index
                ? 'border-primary bg-white shadow-sm'
                : 'border-transparent bg-white/40 hover:border-[#d9bdb5] hover:bg-white/70'
                }`}
            >
              <div>
                <p className="text-sm font-medium text-[#2a1d1f]">
                  {treatment.name}
                </p>
                <p className="mt-1 text-xs text-[#8b7475]">
                  {treatment.price}
                </p>
              </div>

              <ArrowUpRight
                className={`size-4 shrink-0 transition-colors ${activeIndex === index
                  ? 'text-primary'
                  : 'text-[#a58d8b]'
                  }`}
              />
            </button>
          ))}
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-[#8b7475]">
          Select a treatment to explore
        </p>
      </div>

      {/* RIGHT: ACTIVE TREATMENT PREVIEW */}
      <div
        className="relative overflow-hidden rounded-2xl border border-[#e4cfc8] bg-white shadow-sm"
        aria-live="polite"
      >
        {/* IMAGE */}
        <div className="relative h-[260px] overflow-hidden bg-[#eadbd6] sm:h-[320px]">
          <img
            key={activeTreatment.image}
            src={activeTreatment.image}
            alt={activeTreatment.name}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/55 via-transparent to-transparent" />

          <span className="absolute bottom-5 left-6 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#754b4d] backdrop-blur-sm">
            {group.title}
          </span>
        </div>

        {/* CONTENT */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-md">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                Featured treatment
              </p>

              <h4 className="mt-3 font-serif text-2xl leading-tight text-[#2a1d1f] sm:text-3xl">
                {activeTreatment.name}
              </h4>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8b7475]">
                Price
              </p>

              <p className="mt-1 font-serif text-3xl text-primary">
                {activeTreatment.price}
              </p>
            </div>
          </div>

          <div className="my-5 h-px bg-[#e9d2ca]" />

          <p className="text-sm leading-7 text-[#6b5658]">
            {activeTreatment.description}
          </p>

          {'duration' in activeTreatment && activeTreatment.duration && (
            <div className="mt-5 flex items-center gap-2 text-xs text-[#806d6e]">
              <Clock3 className="size-4 text-primary" />
              {activeTreatment.duration}
            </div>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#874a46]"
              target='blank'
            >
              Book This Treatment
              <ArrowUpRight className="size-4" />
            </Link>

            <span className="text-[10px] leading-5 text-[#8b7475]">
              Personalized skincare starts with the right treatment.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}


export default function MedicalGradeFacialsPage() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#39292B] text-[#fffaf8]">
        <div className="grid min-h-[680px] lg:min-h-[760px] lg:grid-cols-[1fr_0.95fr]">

          {/* TEXT SIDE */}
          <div className="relative z-10 flex items-center px-6 pb-16 pt-32 sm:px-10 lg:px-14 xl:px-20">
            <div className="max-w-xl">

              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
                <span className="h-px w-9 bg-[#e8b4a6]/70" />
                Personalized Professional Skincare
              </p>

              <h1 className="font-serif text-5xl font-medium leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
                Your skin.
                <span className="block italic text-[#e8b4a6]">
                  Your kind of glow.
                </span>
                <span className="mt-3 block text-4xl sm:text-5xl">
                  Medical Grade Facials
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-[#f3dcd3]">
                Discover professional facial treatments selected to
                complement your skin's individual needs. From everyday
                hydration to targeted skincare and special-occasion
                facials, find a treatment that fits your goals.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={bookingLink}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#874a46]"
                >
                  Book Your Facial
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href="#our-treatments"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-[#c99d94] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffaf8] transition-colors hover:bg-white/10"
                >
                  View Treatments
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-[#c99d94]/40 pt-6">
                <div className="flex items-center gap-2.5">
                  <Droplets className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-[#f3dcd3]">
                    Personalized skincare
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Sparkles className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-[#f3dcd3]">
                    A treatment for your goals
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* IMAGE SIDE */}
          <div className="relative min-h-[460px] overflow-hidden bg-[#eadbd6] lg:min-h-full">
            <img
              src="/images/home/services/medical.jpg"
              alt="Professional facial skincare treatment"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/45 via-transparent to-[#2a1d1f]/10" />

            <div className="absolute bottom-8 left-6 right-6 sm:bottom-12 sm:left-10 sm:right-10">
              <div className="ml-auto max-w-[290px] rounded-2xl border border-white/50 bg-white/90 p-6 shadow-xl backdrop-blur-md">
                <Heart className="size-6 text-primary" />
                <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Care that feels personal
                </p>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  Nourish. Refresh. Reveal your glow.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#fbf5f3] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              <span className="h-px w-9 bg-primary/60" />
              Skincare with intention
            </p>

            <h2 className="max-w-md font-serif text-4xl leading-[1.12] text-[#2a1d1f] sm:text-5xl">
              What Are Medical Grade Facials?
            </h2>

            <div className="mt-8 h-px w-20 bg-[#e8b4a6]" />
          </div>

          <div className="space-y-6 text-[15px] leading-8 text-[#6b5658]">
            <p>
              Medical Grade Facials are professional skincare treatments
              designed to address individual skin concerns through
              customized techniques, carefully selected skincare products
              and specialized facial protocols.
            </p>

            <p>
              Depending on the treatment, these facials may focus on deep
              cleansing, hydration, exfoliation, skin brightening,
              acne-related concerns or visible signs of ageing.
            </p>

            <p>
              At Go with the Glow Medspa, our facial options offer
              personalized care to help your complexion look refreshed,
              healthy and radiant.
            </p>
          </div>

        </div>
      </section>

      {/* TREATMENT MENU */}
      <section
        id="our-treatments"
        className="scroll-mt-24 bg-[#f0ded8] px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              Explore our facial menu
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Find the facial that feels right for you.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658] sm:text-base">
              Explore our collection of professional facials, each
              offering a different approach to skincare and relaxation.
              Not sure where to begin? A consultation can help guide
              your choice.
            </p>
          </div>


          {/* CATEGORY TABS */}
          <div className="mb-12 flex flex-wrap gap-3">
            {treatmentGroups.map((group, index) => (
              <button
                key={group.number}
                type="button"
                onClick={() => setActiveCategory(index)}
                className={`rounded-full px-6 py-3 text-xs font-semibold transition-all duration-300 ${activeCategory === index
                  ? 'bg-[#a35d58] text-white shadow-md'
                  : 'border border-[#d9bdb5] bg-white/60 text-[#49383a] hover:bg-white'
                  }`}
              >
                {group.title}
              </button>
            ))}
          </div>

          {/* ONE UNIFIED TREATMENT DISPLAY */}
          <TreatmentMenu
            key={activeCategory}
            group={treatmentGroups[activeCategory]}
          />


          {/* PACKAGE NOTE */}
          <div className="mt-16 flex flex-col gap-5 rounded-2xl border border-[#d9bdb5] bg-white/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3]">
                <Sparkles className="size-5 text-primary" />
              </span>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Multi-session offer
                </p>

                <h3 className="mt-2 font-serif text-2xl text-[#2a1d1f]">
                  Astrodome Korean Glass Glow Facial
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#6b5658]">
                  Enjoy three sessions for a package price of $450.
                </p>
              </div>
            </div>

            <div className="shrink-0 sm:text-right">
              <p className="font-serif text-3xl text-primary">$450</p>
              <p className="text-xs text-[#8b7475]">Package of 3 sessions</p>
            </div>
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-[#806d6e]">
            Treatment suitability and results vary by individual.
            A consultation may be recommended before selecting your facial.
          </p>

        </div>
      </section>

      {/* PERSONALIZED CARE */}
      <section className="bg-[#fbf5f3] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[#eadbd6]">
            <img
              src="/images/medical/facial.jpeg"
              alt="Relaxing facial treatment in a spa setting"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              <span className="h-px w-9 bg-primary/60" />
              A personalized experience
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Your skin deserves
              <span className="block italic text-primary">
                individual attention.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#6b5658]">
              Every complexion has its own needs. Choosing the right
              facial starts with understanding your skin type, concerns
              and skincare goals.
            </p>

            <div className="mt-8 space-y-5">
              {[
                'Discuss your skin concerns and treatment goals.',
                'Choose a facial suited to your skin needs.',
                'Receive guidance on treatment-specific aftercare.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f0ded8]">
                    <Check className="size-4 text-primary" />
                  </span>

                  <p className="text-sm leading-6 text-[#49383a]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to={bookingLink}
              className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#874a46]"
            >
              Book a Consultation
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* WHO CAN BENEFIT */}
      <section className="bg-[#2a1d1f] px-5 py-20 text-[#fffaf8] md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
              Made around your needs
            </p>

            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Skincare for different goals.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#d9c5c2]">
              Professional facials can suit different skin types and
              skincare goals. The best option depends on your complexion,
              sensitivities and desired results.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {[
              {
                title: 'Dryness & Dullness',
                text: 'Explore hydration-focused and brightening facial options.',
              },
              {
                title: 'Uneven Skin Tone',
                text: 'Consider treatments selected to address the appearance of dullness and uneven tone.',
              },
              {
                title: 'Blemish-Prone Skin',
                text: 'Discover facial options designed for congested and acne-prone skin.',
              },
              {
                title: 'Ageing Concerns',
                text: 'Explore nourishing and rejuvenating facial experiences.',
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-white/15 pt-6">
                <h3 className="font-serif text-2xl text-[#e8b4a6]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#d9c5c2]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* IMPORTANT NOTE */}
      <section className="bg-[#f0ded8] px-5 py-16">
        <div className="mx-auto flex max-w-5xl gap-5 rounded-2xl border border-[#d9bdb5] bg-white/60 p-6 sm:p-8">
          <ShieldCheck className="mt-1 size-6 shrink-0 text-primary" />

          <div>
            <h2 className="font-serif text-2xl text-[#2a1d1f]">
              A Note About Your Treatment
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#6b5658]">
              A consultation helps determine which facial is appropriate
              for your skin. Please share any sensitivities, active skin
              concerns, allergies or current skincare treatments before
              your appointment. Some treatments may require specific
              aftercare or temporary adjustments to your skincare routine.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Your skincare journey"
        title="Ready to find your perfect facial?"
        description="Explore our professional facial treatments and book a consultation to discover an approach suited to your skin and skincare goals."
      />
    </>
  )
}
