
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

const bookingLink = '/contact?treatment=hydra-facial#book'

const treatmentGroups = [
  {
    title: 'Exfoliation & Skin Refinement',
    subtitle: 'Refresh the skin’s surface',
    treatments: [
      {
        number: '01',
        title: 'Microdermabrasion',
        price: '$120',
        description:
          'A non-invasive exfoliation treatment that gently removes dead skin cells from the outermost layer of the skin. It helps improve the appearance of dullness, uneven texture and congested-looking skin.',
        image: '/images/dermabrasion/microdermabrasion.jpeg',
        label: 'Gentle exfoliation',
      },
      {
        number: '02',
        title: 'Dermaplaning with Customized Mask & LED Light Therapy',
        price: '$50',
        description:
          'A professional exfoliation treatment that removes surface dead skin cells and fine facial hair. It is followed by a customized mask and LED light therapy as part of a refreshing skincare experience.',
        image: '/images/dermabrasion/led.jpeg',
        label: 'Multi-step treatment',
      },
      {
        number: '03',
        title: 'Express Peel (Gentle)',
        price: '$90–$110',
        description:
          'A gentle exfoliating peel designed to refresh the skin’s surface and improve the appearance of dullness and uneven texture. A suitable option for those seeking a lighter resurfacing treatment.',
        image: '/images/dermabrasion/express-peel.jpeg',
        label: 'Gentle peel',
      },
    ],
  },
  {
    title: 'Advanced Peel Treatments',
    subtitle: 'Targeted skin renewal',
    treatments: [
      {
        number: '04',
        title: 'Signature Chemical Peel',
        price: '$120–$160',
        description:
          'A customized chemical exfoliation treatment selected according to your skin type and concerns. It helps improve the appearance of uneven tone, rough texture and dull-looking skin.',
        image: '/images/dermabrasion/chemical-peel.jpeg',
        label: 'Customized peel',
      },
      {
        number: '05',
        title: 'MINE Peel Skin Rejuvenation',
        price: '$200',
        description:
          'A specialized peel treatment designed to support skin renewal and improve the appearance of uneven texture and tone. The treatment approach is tailored to individual skin needs.',
        image: '/images/dermabrasion/mine-peel.jpeg',
        label: 'Skin rejuvenation',
      },
      {
        number: '06',
        title: 'BioRePeel Facial',
        price: '$130 (Package of 3: $350)',
        description:
          'An advanced peel-based facial designed to improve the appearance of skin texture, dullness and uneven tone while supporting a refreshed-looking complexion.',
        image: '/images/dermabrasion/biorepeel.jpeg',
        label: 'Advanced peel',
      },
      {
        number: '07',
        title: 'Green Sea Spicule Peel',
        price: '$180',
        description:
          'A specialized exfoliating treatment featuring marine-derived spicules. It is designed to support skin renewal and improve the appearance of uneven texture and dullness.',
        image: '/images/dermabrasion/green-peel.jpeg',
        label: 'Marine-based treatment',
      },
    ],
  },
  {
    title: 'Signature Skin Treatments',
    subtitle: 'Personalized treatment combinations',
    treatments: [
      {
        number: '08',
        title: 'Aurora Signature Treatment – with Microneedling',
        price: '$400',
        description:
          'A signature skin-rejuvenation treatment combining the Aurora approach with microneedling. This option is designed for clients seeking a more comprehensive approach to improving the appearance of skin texture and tone.',
        image: '/images/dermabrasion/aurora-micro.jpeg',
        label: 'Signature treatment',
      },
      {
        number: '09',
        title: 'Aurora Signature Treatment – with Ultrasound Infusion',
        price: '$350',
        description:
          'A signature treatment incorporating ultrasound infusion as part of a personalized skincare experience. It is designed to complement the treatment routine and leave skin looking refreshed.',
        image: '/images/dermabrasion/aurora-ultrasound.jpeg',
        label: 'Signature treatment',
      },
    ],
  },
]

const benefits = [
  'Helps remove accumulated dead skin cells and surface buildup.',
  'Improves the appearance of dull and tired-looking skin.',
  'Helps refine uneven skin texture.',
  'May soften the appearance of selected fine lines.',
  'Can improve the appearance of certain forms of uneven skin tone.',
  'Supports a smoother, fresher-looking complexion.',
]

const treatmentAreas = [
  {
    name: 'Face',
    description:
      'Treatments selected to refresh the complexion and improve the appearance of skin texture and tone.',
    image: '/images/dermabrasion/face.jpeg',
  },
  {
    name: 'Neck',
    description:
      'Selected treatments may be considered for visible texture and signs of skin ageing.',
    image: '/images/dermabrasion/neck.jpeg',
  },
  {
    name: 'Décolletage',
    description:
      'Certain resurfacing treatments may help improve the appearance of uneven texture and sun-related changes.',
    image: '/images/dermabrasion/decolletage.jpeg',
  },
]

const procedureDetails = [
  {
    icon: Clock3,
    title: 'Appointment time',
    value: 'Varies by treatment',
    description:
      'Treatment duration depends on the selected procedure and area being treated.',
  },
  {
    icon: Waves,
    title: 'Treatment experience',
    value: 'Different techniques',
    description:
      'Options range from gentle exfoliation to more advanced peel and resurfacing treatments.',
  },
  {
    icon: Sun,
    title: 'Recovery',
    value: 'Depends on the procedure',
    description:
      'Some treatments have minimal downtime, while others may involve temporary redness, sensitivity or peeling.',
  },
  {
    icon: Sparkles,
    title: 'Treatment plan',
    value: 'Personalized sessions',
    description:
      'The recommended number and spacing of sessions depend on your skin and treatment goals.',
  },
]

export default function DermabrasionPage() {
  return (
    <div className="overflow-hidden bg-[#fbf5f3] text-[#2a1d1f]">

      {/* HERO */}
      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#39292b] md:min-h-[690px]">
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/dermabrasion/dermabrasion.jfif"
            alt="Professional skin resurfacing and skincare treatment"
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
              Dermabrasion
              <span className="mt-2 block italic text-[#e8b4a6]">
                & Skin Resurfacing
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#f4e8e5]/80 md:text-lg">
              Discover a range of skin-refining treatments designed to
              exfoliate, refresh and improve the appearance of uneven
              texture, dullness and other visible skin concerns.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact?treatment=microdermabrasion#book"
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
                Multiple resurfacing options
              </span>
              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#e8b4a6]" />
                Personalized skincare
              </span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative ml-auto max-w-[440px]">
              <div className="absolute -right-5 -top-5 h-full w-full border border-[#e8b4a6]/50" />
              <img
                src="/images/dermabrasion/dermabrasion.jfif"
                alt="Professional facial skin treatment"
                className="relative aspect-[4/5] w-full object-cover"
              />
              <div className="absolute -bottom-7 -left-12 max-w-[235px] bg-[#fbf5f3] p-6 shadow-xl">
                <span className="text-xs uppercase tracking-[0.2em] text-[#a35d58]">
                  Skin Refinement
                </span>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  Reveal a smoother-looking complexion.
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
              Understanding skin resurfacing
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              What is <span className="italic text-[#a35d58]">Dermabrasion?</span>
            </h2>
            <div className="mt-7 h-px w-20 bg-[#a35d58]" />
          </div>

          <div className="max-w-3xl">
            <p className="text-base leading-8 text-[#6b5658]">
              <strong className="font-semibold text-[#2a1d1f]">
                Dermabrasion
              </strong>{' '}
              is a professional skin-resurfacing procedure that removes
              layers of the skin to improve the appearance of scars,
              fine lines and other visible imperfections.
            </p>

            <p className="mt-5 text-base leading-8 text-[#6b5658]">
              Skin resurfacing is a broader category that includes different
              exfoliation and renewal techniques. Depending on the treatment,
              these may gently remove surface dead skin cells or use
              specialized peel and infusion methods to improve the appearance
              of skin texture and tone.
            </p>

            <div className="mt-9 border-l-2 border-[#a35d58] bg-white/70 px-6 py-5">
              <p className="font-serif text-2xl italic leading-snug text-[#523d40]">
                The right resurfacing approach depends on your skin,
                concerns and desired results.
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
              src="/images/home/services/dermabrasion.jpeg"
              alt="Professional skincare treatment equipment"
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
              Traditional dermabrasion uses a specialized rotating
              instrument to carefully resurface the skin under controlled
              conditions. As the treated area heals, new skin develops
              over the area.
            </p>

            <p className="mt-5 text-base leading-8 text-[#6b5658]">
              Other resurfacing treatments use different methods. For
              example, microdermabrasion gently exfoliates the outermost
              skin layer, while chemical peels use selected exfoliating
              solutions. Treatment methods and recovery therefore vary.
            </p>

            <div className="mt-8 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#a35d58]">
                <ShieldCheck size={21} />
              </div>
              <p className="text-sm leading-7 text-[#6b5658]">
                The treatments listed on this page are different from
                traditional medical dermabrasion. Your practitioner can
                explain the technique used for each option during your
                consultation.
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
              Explore our treatments
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Skin Resurfacing <span className="italic text-[#a35d58]">Treatments</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6b5658]">
              From gentle exfoliation to advanced peel treatments and
              signature combinations, explore our range of options
              designed to complement your skincare goals.
            </p>
          </div>

          <div className="mt-16 space-y-16">
            {treatmentGroups.map((group, groupIndex) => (
              <div key={group.title}>
                <div className="mb-7 flex flex-col justify-between gap-3 border-b border-[#e9d2ca] pb-5 sm:flex-row sm:items-end">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#a35d58]">
                      Collection 0{groupIndex + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl text-[#2a1d1f]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#806d6e]">{group.subtitle}</p>
                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {group.treatments.map((treatment) => (
                    <article
                      key={treatment.number}
                      className="group flex h-full flex-col overflow-hidden border border-[#e9d2ca] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={treatment.image}
                          alt={treatment.title}
                          className="aspect-[5/3] w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <span className="absolute left-5 top-5 bg-[#fbf5f3]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#a35d58]">
                          {treatment.label}
                        </span>
                        <span className="absolute bottom-4 right-5 font-serif text-4xl text-white/90">
                          {treatment.number}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-7">
                        <h4 className="font-serif text-2xl leading-tight text-[#2a1d1f]">
                          {treatment.title}
                        </h4>

                        <p className="mt-4 flex-1 text-sm leading-7 text-[#6b5658]">
                          {treatment.description}
                        </p>

                        <div className="mt-7 flex items-center justify-between border-t border-[#e9d2ca] pt-5">
                          <div>
                            <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#a35d58]">
                              Treatment Price
                            </span>
                            <span className="mt-1 block font-serif text-2xl leading-tight text-[#2a1d1f]">
                              {treatment.price}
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
              </div>
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-7 text-[#806d6e]">
            Treatment availability, suitability and recommended protocols
            are confirmed during an individual consultation.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#39292b] px-6 py-20 text-[#fffaf8] md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#e8b4a6]">
              Why consider skin resurfacing?
            </span>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Benefits of <span className="italic text-[#e8b4a6]">Skin Renewal</span>
            </h2>
            <p className="mt-7 text-base leading-8 text-white/65">
              Skin resurfacing treatments can help address a range of
              visible skin concerns. The benefits depend on the method
              selected and your individual skin condition.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div
                key={benefit}
                className="flex items-start gap-4 border-b border-white/15 pb-6"
              >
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
              Depending on the selected procedure and professional
              assessment, certain skin-resurfacing treatments may be
              performed on different areas.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treatmentAreas.map((area) => (
              <article key={area.name} className="group">
                <div className="overflow-hidden">
                  <img
                    src={area.image}
                    alt={`${area.name} skincare treatment area`}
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
              Every resurfacing treatment is different. Your practitioner
              will explain the procedure, expected recovery and aftercare
              before your appointment.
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
              Appropriate aftercare is an important part of any skin
              resurfacing treatment. Your skin may be temporarily sensitive,
              red or dry depending on the procedure performed.
            </p>

            <div className="mt-9 space-y-5">
              {[
                'Avoid direct sun exposure and follow your practitioner’s sunscreen guidance.',
                'Avoid harsh skincare products and exfoliating ingredients until your skin has recovered.',
                'Do not pick, scratch or peel flaking skin.',
                'Follow the specific aftercare instructions provided for your treatment.',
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
              src="/images/dermabrasion/skin-care.jpeg"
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
              Choose the right treatment for your skin
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#6b5658]">
              Different resurfacing procedures have different levels of
              intensity, suitability and recovery requirements. A professional
              skin assessment helps determine which treatment is appropriate.
              Traditional medical dermabrasion is a more intensive procedure
              and should only be performed by an appropriately qualified
              medical professional.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Your skin, your treatment journey"
        title="Ready to refresh your complexion?"
        description="Book a consultation to explore our skin resurfacing treatments and find an approach suited to your skin concerns and goals."
      />
    </div>
  )
}
