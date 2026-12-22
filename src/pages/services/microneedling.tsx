
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  ShieldCheck,
  Sparkles,
  Sun,
  Waves,
  Phone,
} from 'lucide-react'
import { CtaBand } from '@/components/cta-band'
import { site } from '@/lib/site'

const bookingLink = '/contact?treatment=hydra-facial#book'

const treatmentOptions = [
  {
    number: '01',
    title: 'Basic Microneedling',
    price: '$199–$250',
    description:
      'A foundational collagen induction treatment using fine, sterilized needles to create controlled micro-injuries in the skin. Designed to improve the appearance of skin texture, fine lines and uneven tone.',
    image: '/images/microneedling/basic.jpeg',
    label: 'Essential treatment',
  },
  {
    number: '02',
    title: 'Microneedling with Peptides & Skin Boosters',
    price: '$199',
    description:
      'Combines microneedling with selected peptides and skin boosters as part of a personalized skin treatment approach, helping support a smoother, refreshed-looking complexion.',
    image: '/images/microneedling/peptides.jpeg',
    label: 'Enhanced skincare',
  },
  {
    number: '03',
    title: 'PDRN Salmon DNA Microneedling',
    price: '$250–$350',
    description:
      'An advanced microneedling option incorporating PDRN, also known as Salmon DNA, into the treatment. It is designed for clients seeking an enhanced skin-rejuvenation approach.',
    image: '/images/microneedling/salmon.jpeg',
    label: 'Advanced option',
  },
  {
    number: '04',
    title: 'Exosome Microneedling',
    price: '$350–$450',
    description:
      'Combines microneedling with an exosome-based skincare product as part of an advanced treatment protocol tailored to individual skin concerns.',
    image: '/images/microneedling/exosomes.jpeg',
    label: 'Advanced option',
  },
  {
    number: '05',
    title: 'Microneedling with Exosomes + Salmon DNA (PDRN)',
    price: '$550',
    description:
      'An advanced combination treatment incorporating exosomes and PDRN (Salmon DNA) alongside microneedling for a more comprehensive, personalized skin-rejuvenation experience.',
    image: '/images/microneedling/exosomes-pdrn.jpeg',
    label: 'Signature combination',
  },
]

const benefits = [
  'Helps reduce the appearance of fine lines and wrinkles.',
  'May improve the appearance of acne scars and selected surgical scars.',
  'Helps improve uneven skin texture and tone.',
  'May reduce the appearance of enlarged pores.',
  'Can help improve the appearance of stretch marks.',
  'May help soften the appearance of certain forms of hyperpigmentation.',
]

const treatmentAreas = [
  {
    name: 'Face',
    description: 'For concerns involving texture, fine lines, acne scarring and uneven-looking skin.',
    image: '/images/microneedling/face.jpg',
  },
  {
    name: 'Neck',
    description: 'For the appearance of fine lines and uneven skin texture.',
    image: '/images/microneedling/neck.jpeg',
  },
  {
    name: 'Décolletage',
    description: 'For visible texture and signs of skin ageing across the upper chest.',
    image: '/images/microneedling/decolletage.png',
  },
  {
    name: 'Hands',
    description: 'For selected concerns involving skin texture and visible signs of ageing.',
    image: '/images/microneedling/hands.jpeg',
  },
]

const procedureDetails = [
  {
    icon: Clock3,
    title: 'Treatment time',
    value: '30–60 minutes',
    description: 'The appointment length may vary depending on the treatment area.',
  },
  {
    icon: Waves,
    title: 'Comfort',
    value: 'Mild discomfort may occur',
    description: 'Numbing cream is often used to help improve comfort during treatment.',
  },
  {
    icon: Sun,
    title: 'Downtime',
    value: 'Usually 1–3 days of redness',
    description: 'Temporary redness and sensitivity may occur and vary between individuals.',
  },
  {
    icon: Sparkles,
    title: 'Treatment plan',
    value: 'Typically 3–6 sessions',
    description: 'The number and spacing of sessions depend on your skin and treatment goals.',
  },
]

export default function MicroneedlingPage() {

  return (
    <div className="overflow-hidden bg-[#fbf5f3] text-[#2a1d1f]">

      {/* HERO */}
      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#39292b] md:min-h-[690px]">
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/home/microneedling.jpg"
            alt="Professional skincare treatment"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#39292b] via-[#39292b]/95 to-[#39292b]/55" />
        </div>

        <div className="mx-auto grid min-h-[620px] max-w-8xl items-center gap-12 px-6 py-24 md:min-h-[690px] md:grid-cols-[1.05fr_0.95fr] md:px-10 lg:px-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-[#e8b4a6]">
              <span className="h-px w-8 bg-[#e8b4a6]" />
              Advanced Skin Treatments
            </span>

            <h1 className="mt-7 font-serif text-5xl leading-[1.08] text-[#fffaf8] sm:text-6xl lg:text-7xl">
              Microneedling
              <span className="mt-2 block italic text-[#e8b4a6]">
                Renew. Refine. Rejuvenate.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#f4e8e5]/80 md:text-lg">
              Discover collagen induction therapy and personalized
              microneedling options designed to improve the appearance of
              skin texture, fine lines, scars and uneven skin tone.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact?treatment=microneedling#book"
                className="group inline-flex items-center gap-3 bg-[#e8b4a6] px-7 py-4 text-sm font-medium text-[#2a1d1f] transition hover:bg-[#f3dcd3]"
              >
                Book a Consultation
                <ArrowUpRight size={17} />
              </Link>

              <a
                href="#treatment-options"
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-sm text-white transition hover:border-[#e8b4a6] hover:text-[#e8b4a6]"
              >
                Explore Treatments
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-wide text-[#f4e8e5]/65">
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#e8b4a6]" />
                Personalized treatment plans
              </span>
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#e8b4a6]" />
                Multiple treatment options
              </span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative ml-auto max-w-[440px]">
              <div className="absolute -right-5 -top-5 h-full w-full border border-[#e8b4a6]/50" />
              <img
                src="/images/home/microneedling.jpg"
                alt="Skincare and facial treatment"
                className="relative aspect-[4/5] w-full object-cover"
              />
              <div className="absolute -bottom-7 -left-12 max-w-[235px] bg-[#fbf5f3] p-6 shadow-xl">
                <span className="text-xs uppercase tracking-[0.2em] text-[#a35d58]">
                  Skin Rejuvenation
                </span>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  A more refined approach to your skin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a35d58]">
              Understanding the treatment
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              What is <span className="italic text-[#a35d58]">Microneedling?</span>
            </h2>
            <div className="mt-7 h-px w-20 bg-[#a35d58]" />
          </div>

          <div className="max-w-3xl">
            <p className="text-base leading-8 text-[#6b5658]">
              <strong className="font-semibold text-[#2a1d1f]">
                Microneedling
              </strong>
              , also known as{' '}
              <strong className="font-semibold text-[#2a1d1f]">
                collagen induction therapy
              </strong>
              , is a minimally invasive skin treatment that uses fine,
              sterilized needles to create tiny, controlled punctures
              (micro-injuries) in the skin's surface.
            </p>

            <p className="mt-5 text-base leading-8 text-[#6b5658]">
              These micro-injuries stimulate the body's natural healing
              response, supporting collagen and elastin production. As the
              skin heals, it may become smoother, firmer and more even in
              appearance.
            </p>

            <div className="mt-9 border-l-2 border-[#a35d58] bg-white/70 px-6 py-5">
              <p className="font-serif text-2xl italic leading-snug text-[#523d40]">
                A personalized approach to improving the look and feel of
                your skin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#f3dcd3]/55 px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div className="relative">
            <img
              src="/images/home/services/microneedling.jpg"
              alt="Professional skin treatment equipment"
              className="aspect-[5/4] w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border-b border-r border-[#a35d58] md:block" />
          </div>

          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a35d58]">
              The treatment process
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              How Does It <span className="italic text-[#a35d58]">Work?</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-[#6b5658]">
              A professional microneedling device with ultra-fine needles
              is gently moved across the treatment area using controlled
              movements. This creates tiny, precise micro-channels in the
              skin's surface.
            </p>

            <p className="mt-5 text-base leading-8 text-[#6b5658]">
              As the skin goes through its natural healing process, collagen
              and elastin production are stimulated. Over time, this may
              help improve the appearance of skin texture, firmness and
              overall tone.
            </p>

            <div className="mt-8 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#a35d58]">
                <ShieldCheck size={21} />
              </div>
              <p className="text-sm leading-7 text-[#6b5658]">
                Treatment depth and technique should be selected by a
                trained professional according to the individual's skin
                assessment and treatment area.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENT OPTIONS */}
      <section id="treatment-options" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a35d58]">
              Personalized treatment options
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Find Your <span className="italic text-[#a35d58]">Microneedling</span> Treatment
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6b5658]">
              Every skin journey is different. Explore our microneedling
              options and discover an approach suited to your individual
              skin concerns and goals.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {treatmentOptions.map((option) => (
              <article
                key={option.number}
                className="group flex h-full flex-col overflow-hidden border border-[#e9d2ca] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={option.image}
                    alt={option.title}
                    className="aspect-[5/3] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 bg-[#fbf5f3]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#a35d58]">
                    {option.label}
                  </span>
                  <span className="absolute bottom-4 right-5 font-serif text-4xl text-white/90">
                    {option.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-serif text-2xl leading-tight text-[#2a1d1f]">
                    {option.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#6b5658]">
                    {option.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#e9d2ca] pt-5">
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#a35d58]">
                        Treatment Price
                      </span>
                      <span className="mt-1 block font-serif text-2xl text-[#2a1d1f]">
                        {option.price}
                      </span>
                    </div>

                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full bg-[#f3dcd3] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8e514d] transition hover:bg-[#a35d58] hover:text-white"
                    >
                      Book Now
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-9 max-w-2xl text-center text-sm leading-7 text-[#806d6e]">
            Your practitioner will discuss the available options and
            recommend an appropriate treatment approach following an
            individual skin assessment.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#39292b] px-6 py-20 text-[#fffaf8] md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#e8b4a6]">
              Why consider microneedling?
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Benefits of <span className="italic text-[#e8b4a6]">Microneedling</span>
            </h2>
            <p className="mt-7 text-base leading-8 text-white/65">
              By supporting the skin's natural renewal process,
              microneedling may help improve the appearance of several
              common skin concerns.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div key={benefit} className="flex items-start gap-4 border-b border-white/15 pb-6">
                <span className="font-serif text-xl italic text-[#e8b4a6]">
                  0{index + 1}
                </span>
                <p className="text-sm leading-7 text-white/80">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TREATMENT AREAS */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a35d58]">
              Areas of treatment
            </span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Common Treatment <span className="italic text-[#a35d58]">Areas</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-[#6b5658]">
              Microneedling may be performed on different areas depending
              on the skin concern, suitability and professional assessment.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {treatmentAreas.map((area) => (
              <article key={area.name} className="group">
                <div className="overflow-hidden">
                  <img
                    src={area.image}
                    alt={`${area.name} microneedling treatment area`}
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-[#2a1d1f]">
                  {area.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#6b5658]">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCEDURE DETAILS */}
      <section className="bg-[#f3dcd3]/55 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a35d58]">
              Your appointment
            </span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Procedure <span className="italic text-[#a35d58]">Details</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-[#6b5658]">
              Here's what you can generally expect during a microneedling
              appointment. Your individual treatment plan may vary.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-[#e9d2ca] bg-[#e9d2ca] sm:grid-cols-2 lg:grid-cols-4">
            {procedureDetails.map((detail) => {
              const Icon = detail.icon

              return (
                <div key={detail.title} className="bg-[#fbf5f3] p-7 md:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3dcd3] text-[#a35d58]">
                    <Icon size={21} />
                  </div>
                  <p className="mt-7 text-xs font-medium uppercase tracking-[0.18em] text-[#a35d58]">
                    {detail.title}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight text-[#2a1d1f]">
                    {detail.value}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#6b5658]">
                    {detail.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* AFTERCARE */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#a35d58]">
              Care after your treatment
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Looking After Your <span className="italic text-[#a35d58]">Skin</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-[#6b5658]">
              Following microneedling, your skin may be temporarily red
              or sensitive as it begins its natural recovery process.
              Appropriate aftercare is important to support skin comfort
              and recovery.
            </p>

            <div className="mt-9 space-y-5">
              {[
                'Avoid direct sun exposure and follow your practitioner’s sunscreen guidance.',
                'Avoid harsh skincare products until your skin has recovered and your practitioner advises you to resume them.',
                'Follow the aftercare instructions provided for your specific treatment.',
                'Allow your skin time to recover before using active skincare ingredients again.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f3dcd3] text-[#a35d58]">
                    <Check size={14} />
                  </span>
                  <p className="text-sm leading-7 text-[#6b5658]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/microneedling/skincare.jpeg"
              alt="Skincare products for a post-treatment routine"
              className="aspect-[5/4] w-full object-cover"
            />
            <div className="absolute -bottom-6 -left-6 max-w-[260px] bg-[#39292b] p-6 text-white shadow-xl">
              <Sparkles size={22} className="text-[#e8b4a6]" />
              <p className="mt-4 font-serif text-2xl leading-tight">
                Give your skin the care it deserves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL CARE NOTE */}
      <section className="bg-[#f3dcd3]/55 px-6 py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 md:flex-row md:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#a35d58]">
            <ShieldCheck size={23} />
          </div>
          <div>
            <h3 className="font-serif text-2xl text-[#2a1d1f]">
              Professional care matters
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#6b5658]">
              Microneedling should be performed by a trained and appropriately
              licensed professional. A consultation is important to assess
              your skin, discuss suitability and determine the right treatment
              approach.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Personalized skin rejuvenation"
        title="Ready to explore microneedling?"
        description="Book a consultation to discuss your skin concerns and explore our range of microneedling treatments with a personalized approach."
      />
    </div>
  )
}
