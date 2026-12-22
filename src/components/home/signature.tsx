
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Sparkles,
  Check,
  MoveUpRight,
} from 'lucide-react'

const signatureTreatments = [
  {
    name: 'Oxygenceuticals Astrodome Korean Glass Glow Facial',
    description:
      'An advanced Korean-inspired facial experience focused on deep hydration and a luminous, glass-like complexion.',
    benefits: ['Hydrated-looking skin', 'Fresh, radiant appearance', 'Advanced skincare experience'],
    price: '$170',
    image: '/images/home/signature/korean-glass.jpeg',
    href: '/services/hydra-facial',
    treatment: 'korean-glass-glow-facial',
  },
  {
    name: 'Microneedling with Peptides & Skin Boosters',
    description:
      'A targeted skin-renewal treatment combining microneedling with selected peptides and skin boosters.',
    benefits: ['Supports skin renewal', 'Improves the look of texture', 'Personalized skin boosters'],
    price: '$199',
    image: '/images/home/signature/skin-boosters.jpeg',
    href: '/services/microneedling',
    treatment: 'microneedling-peptides',
  },
  {
    name: 'PDRN Salmon DNA Microneedling',
    description:
      'A specialized microneedling experience incorporating PDRN to support a refreshed and revitalized-looking complexion.',
    benefits: ['Skin rejuvenation', 'Supports a smoother appearance', 'Advanced treatment approach'],
    price: '$250–$350',
    image: '/images/home/signature/pdrn.jpeg',
    href: '/services/microneedling',
    treatment: 'pdrn-salmon-dna',
  },
  {
    name: 'Exosome Microneedling',
    description:
      'An advanced microneedling treatment paired with exosome-based skincare for a focused skin-rejuvenation experience.',
    benefits: ['Supports skin renewal', 'Improves the look of skin texture', 'Advanced skincare approach'],
    price: '$350–$450',
    image: '/images/home/signature/exosomes.jpeg',
    href: '/services/microneedling',
    treatment: 'exosome-microneedling',
  },
  {
    name: 'Microneedling with Exosomes + Salmon DNA (PDRN)',
    description:
      'A combination treatment bringing together exosome-based skincare and PDRN in one advanced microneedling experience.',
    benefits: ['Combined advanced ingredients', 'Skin rejuvenation focus', 'Personalized treatment approach'],
    price: '$550',
    image: '/images/home/signature/pdrn-dna.jpeg',
    href: '/services/microneedling',
    treatment: 'exosomes-pdrn-microneedling',
  },
  {
    name: 'HydraFacial – 11 Steps',
    description:
      'A multi-step facial designed to cleanse, exfoliate and hydrate while leaving skin feeling refreshed.',
    benefits: ['Deep cleansing experience', 'Gentle exfoliation', 'Hydration and radiance'],
    price: '$150',
    image: '/images/home/signature/hydra.jpeg',
    href: '/services/hydra-facial',
    treatment: 'hydrafacial-11-steps',
  },
  {
    name: 'Circadia Oxygen RX Facial',
    description:
      'A specialized oxygen-focused facial designed to refresh the appearance of the skin and enhance its natural glow.',
    benefits: ['Fresh-looking complexion', 'Skin revitalization', 'Professional facial care'],
    price: '$130',
    image: '/images/home/signature/oxygen.jpeg',
    href: '/services/medical-grade-facials',
    treatment: 'circadia-oxygen-rx',
  },
  {
    name: 'Diamond Glow Facial',
    description:
      'A skin-refining facial experience designed to exfoliate and refresh the complexion for a smoother-looking finish.',
    benefits: ['Skin exfoliation', 'Smoother-looking texture', 'Refreshed appearance'],
    price: '$150',
    image: '/images/home/signature/diamond.jpeg',
    href: '/services/hydra-facial',
    treatment: 'diamond-glow-facial',
  },
  {
    name: 'MINE Peel Skin Rejuvenation',
    description:
      'An advanced peel treatment designed to renew the appearance of the skin and support a more refined complexion.',
    benefits: ['Skin renewal', 'Improved-looking texture', 'Radiance-focused care'],
    price: '$200',
    image: '/images/home/signature/mine.jpeg',
    href: '/services/dermabrasion-skin-resurfacing',
    treatment: 'mine-peel',
  },
  {
    name: 'Green Sea Spicule Peel',
    description:
      'A specialist spicule-based peel treatment designed to refine the look and feel of the skin.',
    benefits: ['Skin texture refinement', 'Exfoliation-focused treatment', 'Fresh-looking complexion'],
    price: '$180',
    image: '/images/home/signature/green-sea.jpeg',
    href: '/services/dermabrasion-skin-resurfacing',
    treatment: 'green-sea-spicule-peel',
  },
  {
    name: 'Zena Algae Peel',
    description:
      'An algae-based skin treatment designed to refresh the complexion and support a smoother, more radiant appearance.',
    benefits: ['Skin-refreshing experience', 'Texture-focused care', 'Natural-looking radiance'],
    price: '$180',
    image: '/images/home/signature/zena.jpeg',
    href: '/services/algae-peel',
    treatment: 'zena-algae-peel',
  },
  {
    name: 'Bridal Glow Facial',
    description:
      'A special facial experience designed to help prepare your complexion for celebrations, photographs and your big day.',
    benefits: ['Radiance-focused care', 'Personalized facial experience', 'Special-occasion preparation'],
    price: '$250',
    image: '/images/home/signature/bridal.jpeg',
    href: '/services/medical-grade-facials',
    treatment: 'bridal-glow-facial',
  },
]

const scalpTreatments = [
  {
    name: 'Scalp Microneedling with Hair Growth Boosters',
    description:
      'A targeted scalp treatment combining microneedling with selected hair growth boosters.',
    benefits: ['Scalp-focused care', 'Hair growth booster infusion', 'Personalized treatment'],
    price: '$250',
    image: '/images/home/signature/scalp.jpeg',
    treatment: 'scalp-microneedling-boosters',
  },
  {
    name: 'Hair Growth Serum Infusion',
    description:
      'A non-needle scalp experience using an ultrasound device to assist serum application, combined with red light therapy.',
    benefits: ['Serum infusion experience', 'Ultrasound technology', 'Red light therapy'],
    price: '$150',
    image: '/images/home/signature/growth-serum.jpeg',
    treatment: 'hair-growth-serum-infusion',
  },
  {
    name: 'Derma Stamping with Hair Growth Serum',
    description:
      'A focused scalp treatment combining derma stamping with a selected hair growth serum.',
    benefits: ['Targeted scalp application', 'Serum-based treatment', 'Scalp rejuvenation focus'],
    price: '$200',
    image: '/images/home/signature/derma-stamping.jpeg',
    treatment: 'derma-stamping-hair-serum',
  },
  {
    name: 'Scalp Microneedling with Exosomes',
    description:
      'An advanced scalp microneedling experience incorporating exosome-based skincare products.',
    benefits: ['Advanced scalp care', 'Exosome-based formulation', 'Personalized treatment approach'],
    price: '$300',
    image: '/images/home/signature/microneedling-exosomes.jpeg',
    treatment: 'scalp-microneedling-exosomes',
  },
]

const bookingLink = (treatment: string) =>
  `/contact?treatment=${treatment}#book`

function TreatmentRow({
  item,
}: {
  item: (typeof signatureTreatments)[number]
}) {
  return (
    <article className="group grid grid-cols-[112px_1fr] gap-5 border-b border-white/10 py-7 sm:grid-cols-[150px_1fr] sm:gap-8 md:grid-cols-[180px_1fr] md:gap-10">
      <Link
        to={item.href}
        className="relative block aspect-[4/5] overflow-hidden bg-[#4a3638]"
      >
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className="absolute bottom-3 right-3 flex size-8 items-center justify-center rounded-full border border-white/50 text-white transition group-hover:bg-[#e8b4a6] group-hover:text-[#39292b]">
          <MoveUpRight size={15} />
        </span>
      </Link>

      <div className="flex min-w-0 flex-col justify-center py-1">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#e8b4a6]">
            Signature Collection
          </span>
          <span className="h-px w-7 bg-[#e8b4a6]/40" />
        </div>

        <h3 className="mt-2 font-serif text-xl leading-tight text-[#fffaf8] sm:text-2xl md:text-[1.7rem]">
          {item.name}
        </h3>

        <p className="mt-3 max-w-xl text-xs leading-6 text-white/60 sm:text-sm sm:leading-7">
          {item.description}
        </p>

        <div className="mt-4 hidden flex-wrap gap-x-4 gap-y-2 sm:flex">
          {item.benefits.map((benefit) => (
            <span
              key={benefit}
              className="inline-flex items-center gap-1.5 text-[10px] text-white/55"
            >
              <Check size={12} className="text-[#e8b4a6]" />
              {benefit}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="block text-[9px] uppercase tracking-[0.18em] text-white/40">
              Treatment price
            </span>
            <span className="mt-0.5 block font-serif text-2xl text-[#e8b4a6]">
              {item.price}
            </span>
          </div>

          <Link
            to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform?fbzx=6251040307319256650"
            className="inline-flex items-center gap-2 border border-[#e8b4a6]/50 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#fffaf8] transition hover:border-[#e8b4a6] hover:bg-[#e8b4a6] hover:text-[#39292b] sm:px-5 sm:text-[10px]"
            target='blank'
          >
            Book Now
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function SignatureTreatments() {
  return (
    <section className="relative isolate overflow-hidden bg-[#39292b] text-[#fffaf8]">

      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-64 top-40 -z-10 size-[550px] rounded-full bg-[#a35d58]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-64 bottom-40 -z-10 size-[550px] rounded-full bg-[#e8b4a6]/10 blur-[130px]"
      />

      {/* SECTION INTRO */}
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-24 md:px-8 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#e8b4a6]">
            <Sparkles size={14} />
            The Go With The Glow Edit
            <Sparkles size={14} />
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.1] sm:text-5xl md:text-7xl">
            The Signature
            <span className="block italic text-[#e8b4a6]">
              Treatment Collection
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
            Discover our specially selected treatments, bringing together
            advanced skincare, innovative rejuvenation techniques and
            personalized experiences to help you look and feel your best.
          </p>

          <div className="mx-auto mt-9 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#e8b4a6]/50" />
            <span className="size-1.5 rotate-45 bg-[#e8b4a6]" />
            <span className="h-px w-14 bg-[#e8b4a6]/50" />
          </div>
        </div>
      </div>

      {/* FEATURED AURORA TREATMENT */}
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative grid overflow-hidden bg-[#493638] md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[350px] overflow-hidden md:min-h-[590px]">
            <img
              src="/images/home/signature/skin-rejuvenation.jpg"
              alt="Aurora Signature skin rejuvenation treatment"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24191b]/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#493638]/20" />
            <span className="absolute left-6 top-6 border border-white/50 bg-black/10 px-4 py-2 text-[9px] uppercase tracking-[0.25em] text-white backdrop-blur-sm">
              Featured Signature Treatment
            </span>
          </div>

          <div className="relative flex flex-col justify-center px-7 py-12 sm:px-10 md:px-12 lg:px-16">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
              An exclusive experience
            </span>

            <h3 className="mt-5 font-serif text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Aurora
              <span className="block italic text-[#e8b4a6]">
                Signature Treatment
              </span>
            </h3>

            <p className="mt-6 text-sm leading-7 text-white/65">
              A distinctive skin rejuvenation experience combining MINE Peel
              and PDRN skin rejuvenation. The treatment is delivered with
              microneedling or ultrasound infusion, selected according to
              individual skin needs and clinical suitability.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <p className="text-sm text-white">With Microneedling</p>
                  <p className="mt-1 text-[10px] text-white/45">
                    MINE Peel + PDRN
                  </p>
                </div>
                <span className="font-serif text-3xl text-[#e8b4a6]">
                  $400
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <p className="text-sm text-white">With Ultrasound Infusion</p>
                  <p className="mt-1 text-[10px] text-white/45">
                    MINE Peel + PDRN
                  </p>
                </div>
                <span className="font-serif text-3xl text-[#e8b4a6]">
                  $350
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform?fbzx=6251040307319256650"
                className="inline-flex items-center gap-3 bg-[#e8b4a6] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2a1d1f] transition hover:bg-[#f3dcd3]"
                target='blank'
              >
                Book Now
                <ArrowUpRight size={15} />
              </Link>

              <Link
                to="/services/dermabrasion-skin-resurfacing"
                className="inline-flex items-center gap-2 border border-white/30 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#e8b4a6] hover:text-[#e8b4a6]"
              >
                Explore Treatment
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SIGNATURE SKIN TREATMENTS */}
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
              Carefully selected for your skin
            </p>
            <h3 className="font-serif text-4xl sm:text-5xl">
              Skin & <span className="italic text-[#e8b4a6]">Facial Rituals</span>
            </h3>
          </div>
          <p className="max-w-sm text-xs leading-6 text-white/50">
            Explore advanced facials, skin renewal experiences and
            personalized rejuvenation treatments.
          </p>
        </div>

        <div className="grid gap-x-12 lg:grid-cols-2">
          {signatureTreatments.map((item) => (
            <TreatmentRow key={item.name} item={item} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/#services"
            className="inline-flex items-center gap-3 border-b border-[#e8b4a6]/50 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e8b4a6] transition hover:border-[#e8b4a6] hover:text-white"
          >
            Explore All Treatments
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {/* SCALP COLLECTION */}
      <div className="border-t border-white/10 bg-[#302225]/70">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-12 md:grid-cols-[0.75fr_1.25fr] md:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8b4a6]">
                <Sparkles size={14} />
                Beyond skincare
              </div>

              <h3 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                Scalp
                <span className="block italic text-[#e8b4a6]">
                  Rejuvenation
                </span>
              </h3>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
                Give your scalp its own moment of care. Explore specialized
                treatments combining microneedling, targeted serums,
                ultrasound and red light therapy.
              </p>

              <Link
                to="/services/scalp-rejuvenation"
                className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e8b4a6] transition hover:text-white"
              >
                Discover Scalp Treatments
                <ArrowUpRight size={15} />
              </Link>

              <div className="relative mt-12 hidden aspect-[5/4] overflow-hidden md:block">
                <img
                  src="/images/home/signature/scalp-rejuvenation.jpeg"
                  alt="Scalp rejuvenation treatment"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24191b]/40 to-transparent" />
              </div>
            </div>

            <div className="border-t border-white/15 md:border-t-0">
              {scalpTreatments.map((item, index) => (
                <article
                  key={item.name}
                  className="grid grid-cols-[82px_1fr] gap-5 border-b border-white/15 py-6 sm:grid-cols-[110px_1fr] sm:gap-7"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition duration-700 hover:scale-110"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col justify-center">
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] tracking-[0.2em] text-[#e8b4a6]">
                        0{index + 1}
                      </span>
                      <span className="h-px w-6 bg-white/20" />
                      <span className="text-[9px] uppercase tracking-[0.16em] text-white/40">
                        Scalp care
                      </span>
                    </div>

                    <h4 className="mt-2 font-serif text-xl leading-tight sm:text-2xl">
                      {item.name}
                    </h4>

                    <p className="mt-2 text-xs leading-6 text-white/50">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="font-serif text-2xl text-[#e8b4a6]">
                        {item.price}
                      </span>

                      <Link
                        to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform?fbzx=6251040307319256650"
                        className="inline-flex items-center gap-2 border border-[#e8b4a6]/40 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#e8b4a6] hover:text-[#39292b]"
                        target='blank'
                      >
                        Book Now
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
