
import {
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  SlidersHorizontal,
  Flower2,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'

import { CtaBand } from '@/components/cta-band'
import { BookLink } from '@/components/book-link'
import { TreatmentGallery } from '@/components/treatment-gallery'
import { useState } from 'react'

export default function About() {
  const [showFullStory, setShowFullStory] = useState(false)
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[calc(115svh-5rem)] items-center overflow-hidden">
        <img
          src="/images/about/hero.jpeg"
          alt="The Go with the Glow Medspa experience"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#241719]/75 via-[#241719]/45 to-[#241719]/10" />

        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#f0c1c5]">
              The story behind the glow
            </p>

            <h1 className="font-serif text-5xl leading-[1.08] text-white text-balance sm:text-6xl md:text-7xl">
              Beauty is personal.
              <span className="mt-2 block italic text-[#f0c1c5]">
                Your care should be too.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              Discover a more thoughtful approach to beauty, where
              advanced treatments, personalized care and confidence
              come together.
            </p>

            <div className="mt-10">
              <BookLink size="lg" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-white/80 md:flex">
          <span className="h-px w-12 bg-white/70" />
          <span className="text-[10px] uppercase tracking-[0.25em]">
            Get to know us
          </span>
        </div>
      </section>

      {/* // MEET THE FOUNDER */}
      <section className="overflow-hidden bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          {/* FOUNDER IMAGE */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[3rem] border-l border-t border-[#dca6ae]" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] bg-[#f3e3df]">
              <img
                src="/images/about/somia.jpeg"
                alt="Dr. Somia Khurram, founder of Go with the Glow Medspa"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-[#e9c0c5] px-6 py-5 shadow-lg sm:-right-8">
              <p className="font-serif text-2xl italic text-[#2a1d1f]">
                Care with purpose.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#684b50]">
                Founder & Visionary
              </p>
            </div>

            <div className="absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-[#f5e6e2]" />
          </div>

          {/* FOUNDER STORY */}
          <div className="flex flex-col gap-6 pt-6 lg:pt-0">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                The Person Behind the Passion
              </p>

              <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
                Meet Dr. Somia
                <span className="block italic text-primary">
                  Khurram
                </span>
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-foreground/80">
              Dr. Somia Khurram, founder of Go with the Glow Medspa,
              is a professionally trained medical doctor who has
              carried her passion for medicine and skin health into
              the world of medical aesthetics in Canada. Her interest
              in dermatology began during medical school and grew into
              a commitment to helping women feel confident through
              healthy, radiant skin.
            </p>

            <p className="leading-relaxed text-muted-foreground">
              Combining her medical background with advanced aesthetic
              training, Dr. Somia takes a thoughtful, personalized
              approach to skincare. Her vision is to create a welcoming,
              comfortable and private space where every woman can enjoy
              treatments tailored to her individual needs and goals.
            </p>

            {/* EXPANDED STORY */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${showFullStory
                ? 'grid-rows-[1fr] opacity-100'
                : 'grid-rows-[0fr] opacity-0'
                }`}
            >
              <div className="overflow-hidden">
                <div className="flex flex-col gap-5 border-t border-[#e9d2ca] pt-6">

                  <p className="leading-relaxed text-muted-foreground">
                    Over the years, Dr. Somia's transition from medicine
                    to medical aesthetics has been guided by her belief
                    that confidence and well-being go hand in hand. She
                    has undertaken extensive training in advanced
                    skincare techniques, including facials, laser
                    treatments, chemical peels, microdermabrasion,
                    microneedling and waxing. Her medical foundation
                    helps inform her understanding of skin concerns and
                    her approach to selecting suitable aesthetic
                    treatments.
                  </p>

                  <p className="leading-relaxed text-muted-foreground">
                    As a mother of three, she understands how easily
                    personal care can take a back seat to everyday
                    responsibilities. She believes self-care is not a
                    luxury, but an important part of feeling comfortable,
                    confident and refreshed.
                  </p>

                  <p className="leading-relaxed text-muted-foreground">
                    This philosophy inspired her to establish Go with
                    the Glow Medspa: a place where women can experience
                    thoughtful, high-quality beauty treatments in a
                    modest and private setting, without compromising
                    their comfort or values.
                  </p>

                  <p className="leading-relaxed text-muted-foreground">
                    Beyond treatments, Dr. Somia values the relationships
                    she builds with her clients. She takes pride in
                    offering personalized consultations, listening to
                    individual concerns and helping clients make informed
                    choices about their skincare journeys.
                  </p>

                  <p className="leading-relaxed text-muted-foreground">
                    Her goal is simple: to help every client embrace
                    her natural beauty, feel empowered in her own skin
                    and discover that a healthy glow begins with
                    confidence and self-care.
                  </p>
                </div>
              </div>
            </div>

            {/* READ MORE */}
            <button
              type="button"
              onClick={() => setShowFullStory((previous) => !previous)}
              aria-expanded={showFullStory}
              className="group inline-flex w-fit items-center gap-3 border-b border-[#dca6ae] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary transition-colors hover:text-[#2a1d1f]"
            >
              {showFullStory ? "Read Less" : "Read Dr. Somia's Story"}

              {showFullStory ? (
                <ChevronUp
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5"
                />
              ) : (
                <ChevronDown
                  size={15}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              )}
            </button>

            {/* FOUNDER QUOTE */}
            <blockquote className="border-l-2 border-[#dca6ae] py-2 pl-6">
              <p className="font-serif text-2xl italic leading-snug text-primary">
                "We believe glowing skin is just the beginning."
              </p>
              <cite className="mt-3 block text-[10px] not-italic uppercase tracking-[0.2em] text-muted-foreground">
                Dr. Somia Khurram
              </cite>
            </blockquote>

            <div className="pt-2">
              <BookLink />
            </div>
          </div>
        </div>
      </section>


      <TreatmentGallery />


      {/* OUR COMMITMENT */}
      <section className="overflow-hidden bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">

          <div className="order-2 lg:order-1">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              The experience matters
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              More than a treatment.
              <span className="mt-2 block italic text-primary">
                A moment for yourself.
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              From your first consultation to your treatment
              experience, we want every visit to feel considered,
              comfortable and welcoming. Our focus is on helping
              you make informed choices and feel confident about
              your skincare journey.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f5e3e2] text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-semibold text-foreground">
                    Thoughtful Consultations
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Understanding your needs and discussing
                    suitable treatment options.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f5e3e2] text-primary">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-semibold text-foreground">
                    Individualized Experiences
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Treatments selected with your personal
                    skincare goals in mind.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f5e3e2] text-primary">
                  <HeartHandshake className="size-5" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-semibold text-foreground">
                    A Welcoming Environment
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    A space where you can take time for yourself
                    and enjoy a more personal experience.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-tr-[3rem] border-r border-t border-[#dca6ae]" />

            <div className="aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#f3e3df]">
              <img
                src="/images/home/intro1.jpg"
                alt="A relaxing professional facial treatment"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-[#e9c0c5] px-7 py-5 shadow-lg sm:-left-8">
              <p className="font-serif text-2xl italic text-[#2a1d1f]">
                Your glow, your way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#f7eeeb] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5c9c5] bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              <Sparkles className="size-3.5" />
              Our philosophy
            </span>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
              A thoughtful approach to
              <span className="block italic text-primary">
                your natural glow.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              Great skincare is not one-size-fits-all. We bring
              together professional treatments and a personalized
              experience to help you work towards your individual
              beauty and skincare goals.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="group rounded-2xl bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-[#f5e3e2] text-primary">
                <HeartHandshake className="size-6" />
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                01 / Personalization
              </p>

              <h3 className="font-serif text-2xl text-foreground">
                Care That Starts With You
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Every client is different. We take your individual
                needs and skincare goals into consideration when
                recommending treatments.
              </p>
            </div>

            <div className="group rounded-2xl bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-[#f5e3e2] text-primary">
                <SlidersHorizontal className="size-6" />
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                02 / Innovation
              </p>

              <h3 className="font-serif text-2xl text-foreground">
                Modern Treatment Solutions
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                We embrace modern skincare technologies and
                professional treatment approaches to support
                your desired results.
              </p>
            </div>

            <div className="group rounded-2xl bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-7 flex size-14 items-center justify-center rounded-2xl bg-[#f5e3e2] text-primary">
                <Flower2 className="size-6" />
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                03 / Well-being
              </p>

              <h3 className="font-serif text-2xl text-foreground">
                Beauty Beyond the Surface
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                We believe self-care is an important part of
                feeling confident, refreshed and comfortable
                in your own skin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand />
    </>
  )
}
