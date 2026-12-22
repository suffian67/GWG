
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Heart,
  Leaf,
  Waves,
  ShieldCheck,
  Sparkles,
  Flower2,
} from 'lucide-react'

import { CtaBand } from '@/components/cta-band'
import { site } from '@/lib/site'

const bookingLink =
  '/contact?treatment=lymphatic-drainage-massage#book'

const benefits = [
  {
    icon: Waves,
    title: 'Less Puffiness',
    description:
      'Gentle techniques may help ease temporary puffiness associated with fluid retention.',
  },
  {
    icon: Heart,
    title: 'A Relaxing Experience',
    description:
      'Slow, rhythmic movements create a calming treatment experience that encourages relaxation.',
  },
  {
    icon: Leaf,
    title: 'A Lighter Feeling',
    description:
      'The gentle approach may help ease feelings of heaviness and leave you feeling refreshed.',
  },
  {
    icon: Sparkles,
    title: 'Gentle Body Care',
    description:
      'A soothing alternative to traditional deep-pressure massage, focused on comfort and gentle touch.',
  },
]

const techniques = [
  'Light, rhythmic strokes',
  'Gentle circular movements',
  'Slow, sweeping motions',
  'Movement following lymphatic pathways',
]

export default function LymphaticDrainageMassagePage() {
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
                Relaxation & Body Wellness
              </p>

              <h1 className="font-serif text-5xl font-medium leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
                A gentler way
                <span className="block italic text-[#e8b4a6]">
                  to feel refreshed.
                </span>
                <span className="mt-3 block text-4xl sm:text-5xl">
                  Lymphatic Drainage Massage
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-[#f3dcd3]">
                Experience a soothing full-body treatment using gentle,
                rhythmic massage techniques designed to encourage the
                natural movement of lymph fluid and promote a feeling
                of relaxation and comfort.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={bookingLink}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#874a46]"
                >
                  Book Your Massage
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href="#our-treatment"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-[#c99d94] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffaf8] transition-colors hover:bg-white/10"
                >
                  Explore Treatment
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-[#c99d94]/40 pt-6">
                <div className="flex items-center gap-2.5">
                  <Waves className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-[#f3dcd3]">
                    Gentle rhythmic movements
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock3 className="size-4 text-[#e8b4a6]" />
                  <span className="text-xs text-[#f3dcd3]">
                    30–60 minutes
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* IMAGE SIDE */}
          <div className="relative min-h-[480px] overflow-hidden bg-[#eadbd6] lg:min-h-full">
            <img
              src="/images/home/services/drainage.jpg"
              alt="Relaxing massage treatment in a peaceful spa setting"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d1f]/50 via-transparent to-[#2a1d1f]/10" />

            <div className="absolute bottom-8 left-6 right-6 sm:bottom-12 sm:left-10 sm:right-10">
              <div className="ml-auto max-w-[290px] rounded-2xl border border-white/50 bg-white/90 p-6 shadow-xl backdrop-blur-md">
                <Flower2 className="size-6 text-primary" />
                <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
                  A moment for yourself
                </p>
                <p className="mt-2 font-serif text-2xl leading-tight text-[#2a1d1f]">
                  Relax. Restore. Feel refreshed.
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
              Understanding the treatment
            </p>

            <h2 className="max-w-md font-serif text-4xl leading-[1.12] text-[#2a1d1f] sm:text-5xl">
              What is Lymphatic Drainage Massage?
            </h2>

            <div className="mt-8 h-px w-20 bg-[#e8b4a6]" />
          </div>

          <div className="space-y-6 text-[15px] leading-8 text-[#6b5658]">
            <p>
              Lymphatic Drainage Massage is a gentle massage technique
              that uses slow, rhythmic movements to encourage the natural
              movement of lymph fluid throughout the body.
            </p>

            <p>
              The lymphatic system is a network of vessels and lymph nodes
              that helps maintain fluid balance and plays an important role
              in the body's immune functions.
            </p>

            <p>
              Unlike traditional massage, which may use deeper pressure
              to work on muscles, lymphatic drainage focuses on light,
              controlled movements along the body's lymphatic pathways.
              The result is a gentle, calming treatment experience.
            </p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#f0ded8] px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              Gentle by design
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              How Does It Work?
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658] sm:text-base">
              A specialized approach that uses gentle pressure and
              purposeful movements to support the body's natural
              lymphatic flow.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl bg-white p-8">
              <span className="font-serif text-4xl italic text-[#d49a91]">01</span>
              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Gentle Touch
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                The treatment begins with light, comfortable movements
                rather than deep pressure or forceful muscle manipulation.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8">
              <span className="font-serif text-4xl italic text-[#d49a91]">02</span>
              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                Rhythmic Movements
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                Slow, circular and sweeping movements follow selected
                lymphatic pathways across the body.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8">
              <span className="font-serif text-4xl italic text-[#d49a91]">03</span>
              <h3 className="mt-6 font-serif text-2xl text-[#2a1d1f]">
                A Relaxing Finish
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#6b5658]">
                The session concludes with a gentle approach intended
                to leave you feeling comfortable and refreshed.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#2a1d1f] px-5 py-20 text-[#fffaf8] md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b4a6]">
                Why choose this treatment?
              </p>

              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                A little more comfort.
                <span className="block italic text-[#e8b4a6]">
                  A little more care.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-[#d9c5c2]">
                Lymphatic drainage massage offers a gentle approach to
                body care, combining rhythmic movements with a relaxing
                spa experience.
              </p>
            </div>

            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {benefits.map((benefit) => {
                const Icon = benefit.icon

                return (
                  <div key={benefit.title} className="border-t border-white/15 pt-6">
                    <Icon className="size-6 text-[#e8b4a6]" />

                    <h3 className="mt-5 font-serif text-2xl">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#d9c5c2]">
                      {benefit.description}
                    </p>
                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </section>

      {/* TECHNIQUES */}
      <section className="bg-[#fbf5f3] px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[#eadbd6]">
            <img
              src="/images/massage/massage.jpeg"
              alt="Peaceful spa massage environment"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              <span className="h-px w-9 bg-primary/60" />
              The treatment approach
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Gentle techniques.
              <span className="block italic text-primary">
                Thoughtful care.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#6b5658]">
              Lymphatic drainage massage is different from a conventional
              full-body massage. Its movements are intentionally light
              and controlled, with an emphasis on comfort.
            </p>

            <div className="mt-8 space-y-4">
              {techniques.map((technique) => (
                <div key={technique} className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f0ded8]">
                    <Check className="size-4 text-primary" />
                  </span>
                  <span className="text-sm text-[#49383a]">
                    {technique}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* TREATMENT OPTION */}
      <section
        id="our-treatment"
        className="scroll-mt-24 bg-[#f0ded8] px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
              Our massage service
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#2a1d1f] sm:text-5xl">
              Your moment to unwind.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#6b5658]">
              Enjoy a full-body treatment designed around gentle,
              rhythmic movements and a relaxing experience.
            </p>
          </div>

          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl bg-white shadow-sm md:grid md:grid-cols-[0.85fr_1.15fr]">

            <div className="relative min-h-[280px] bg-[#eadbd6] md:min-h-full">
              <img
                src="/images/massage/fullbody.jpeg"
                alt="Full body massage at Go with the Glow Medspa"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                Full Body Treatment
              </p>

              <h3 className="mt-4 font-serif text-3xl leading-tight text-[#2a1d1f]">
                Full Body Lymphatic Drainage Massage
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#6b5658]">
                A gentle full-body massage using slow, rhythmic
                movements to encourage natural lymph fluid movement
                and promote relaxation.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-[#e9d2ca] pt-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b7475]">
                    Duration
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#2a1d1f]">
                    <Clock3 className="size-4 text-primary" />
                    30–60 minutes
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b7475]">
                    Price
                  </p>
                  <p className="mt-1 font-serif text-2xl text-[#2a1d1f]">
                    $100
                  </p>
                </div>
              </div>

              <Link
                to="https://docs.google.com/forms/d/e/1FAIpQLSctf0VqXJm9c_CpGdbCL1srUG73FqE98cv96N_37pbxRyH0gQ/viewform"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#874a46]"
                target="_blank"
              >
                Book This Treatment
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* DURATION & RESULTS */}
      <section className="bg-[#fbf5f3] px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">

          <div className="border-l-2 border-[#d49a91] pl-7">
            <Clock3 className="size-6 text-primary" />
            <h2 className="mt-5 font-serif text-3xl text-[#2a1d1f]">
              Treatment Duration
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#6b5658]">
              Each session generally takes between 30 and 60 minutes,
              depending on the treatment approach and individual needs.
            </p>
          </div>

          <div className="border-l-2 border-[#d49a91] pl-7">
            <Sparkles className="size-6 text-primary" />
            <h2 className="mt-5 font-serif text-3xl text-[#2a1d1f]">
              What to Expect
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#6b5658]">
              Some people notice a temporary reduction in puffiness or
              a feeling of lightness after a session. Individual
              experiences vary, and results are not guaranteed.
            </p>
          </div>

        </div>
      </section>

      {/* IMPORTANT CONSIDERATIONS */}
      <section className="bg-[#f0ded8] px-5 py-16">
        <div className="mx-auto flex max-w-5xl gap-5 rounded-2xl border border-[#d9bdb5] bg-white/60 p-6 sm:p-8">
          <ShieldCheck className="mt-1 size-6 shrink-0 text-primary" />

          <div>
            <h2 className="font-serif text-2xl text-[#2a1d1f]">
              Important Considerations
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#6b5658]">
              Lymphatic drainage massage may not be suitable for everyone.
              Please consult your healthcare provider before booking if
              you have an active infection, a history or suspicion of
              blood clots, significant heart or kidney conditions, or
              other medical concerns. Anyone seeking treatment for
              lymphedema or recovering from surgery should obtain medical
              clearance and seek a therapist with appropriate specialized
              training.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        eyebrow="Relaxation starts here"
        title="Make time to feel refreshed."
        description="Discover the comfort of a gentle full-body massage. Book your lymphatic drainage session and enjoy a little time dedicated to your well-being."
      />
    </>
  )
}
