
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Sparkles,
  Heart,
  ShieldCheck,
  Flower2,
  MoveUpRight,
} from 'lucide-react'

const values = [
  {
    icon: Sparkles,
    number: '01',
    title: 'Advanced Aesthetics',
    subtitle: 'Innovation meets beauty',
    text: 'Explore modern skincare technologies and thoughtfully selected treatments designed to support your individual skin goals.',
    image: '/images/home/intro1.jpg',
  },
  {
    icon: Heart,
    number: '02',
    title: 'Personalized Care',
    subtitle: 'Your journey, your glow',
    text: 'Every skin journey is different. We take time to understand your needs and create an experience centered around you.',
    image: '/images/home/intro2.jpg',
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Doctor-Led Approach',
    subtitle: 'Care with confidence',
    text: 'Enjoy attentive guidance and a considered approach to skincare, comfort, and naturally refreshed results.',
    image: '/images/home/intro3.jpg',
  },
]

export function Welcome() {
  return (
    <section className="relative overflow-hidden bg-background">

      {/* Decorative background element */}
      <div
        className="pointer-events-none absolute -right-40 top-40 size-[500px] rounded-full bg-secondary/40 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">

        {/* Introduction */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-primary sm:text-xs">
            <Sparkles className="size-3.5" />
            Welcome to Go with the Glow
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-[1.1] text-foreground text-balance sm:text-5xl lg:text-6xl">
            A little time for yourself.
            <span className="block italic text-primary">
              A beautiful difference.
            </span>
          </h2>

        </div>

        {/* Image and editorial content */}
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Image */}
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] sm:min-h-[520px] lg:min-h-[590px]">
            <img
              src="/images/home/intro.jpeg"
              alt="The calm, light-filled treatment room at Go with the Glow"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-7 right-7 sm:bottom-10 sm:left-10">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/80">
                <Flower2 className="size-4" />
                Your space to unwind
              </div>

              <p className="mt-3 max-w-sm font-serif text-3xl leading-tight text-white sm:text-4xl">
                Beauty, balance and a moment just for you.
              </p>
            </div>
          </div>

          {/* Text without a card */}
          <div className="flex flex-col justify-center py-4 lg:py-8">

            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-primary sm:text-xs">
              Our philosophy
            </span>

            <h3 className="mt-5 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-[2.8rem]">
              Where modern aesthetics meet genuine care.
            </h3>

            <div className="mt-7 space-y-5 text-sm leading-[1.95] text-muted-foreground sm:text-base">
              <p>
                Led by Dr. Somia Khurram, Go with the Glow brings together
                advanced skincare solutions, rejuvenating treatments, and
                personalized attention in a welcoming medspa environment.
              </p>

              <p>
                Whether you want to refresh your complexion, explore
                treatments for specific skin concerns, or simply enjoy a
                little time dedicated to yourself, we're here to make your
                experience comfortable and meaningful.
              </p>

              <p>
                Our philosophy is to celebrate your natural beauty. We believe
                great skincare is not about changing who you are, but helping
                you feel refreshed, confident, and beautifully yourself.
              </p>
            </div>

            <div className="relative mt-8 border-l-2 border-primary pl-6">
              <span className="absolute -left-2 -top-3 font-serif text-5xl text-primary/30">
                “
              </span>

              <p className="font-serif text-2xl italic leading-snug text-foreground sm:text-3xl">
                We believe glowing skin is just the beginning.
              </p>

              <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Dr. Somia Khurram
              </p>
            </div>

            <Link
              to="/about"
              className="group mt-9 inline-flex items-center gap-3 self-start text-xs font-semibold uppercase tracking-[0.18em] text-primary"
            >
              Discover Our Story
              <span className="flex size-9 items-center justify-center rounded-full border border-primary/40 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Premium feature section */}
        <div className="mt-24 sm:mt-16">

          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-primary">
                The Go with the Glow difference
              </span>

              <h3 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
                More than a treatment. An experience.
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              Every detail is designed around your comfort, confidence, and
              individual beauty journey.
            </p>
          </div>


          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.number}
                  className="group relative isolate min-h-[320px] overflow-hidden rounded-[1.75rem] border border-border/70 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(42,29,31,0.10)] sm:p-8"
                >
                  {/* Image revealed from the top-right corner */}
                  <img
                    src={value.image}
                    alt=""
                    loading="lazy"
                    className="absolute right-0 top-0 -z-20 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* White overlay with a circular reveal in the top-right */}
                  <div
                    className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,transparent_0%,rgba(255,255,255,0.45)_18%,rgba(255,255,255,0.78)_42%,#ffffff_68%)]"
                    aria-hidden="true"
                  />

                  <span className="pointer-events-none absolute -right-2 -top-8 font-serif text-[150px] leading-none text-primary/[0.07]">
                    {value.number}
                  </span>

                  <div className="relative flex items-center justify-between">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-all duration-500 group-hover:rotate-[-8deg]">
                      <Icon className="size-6" />
                    </div>

                    <MoveUpRight className="size-5 text-primary/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <div className="relative mt-12">
                    <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-primary">
                      {value.subtitle}
                    </p>

                    <h4 className="mt-2 font-serif text-2xl text-[#2a1d1f] sm:text-[1.7rem]">
                      {value.title}
                    </h4>

                    <p className="mt-3 max-w-sm text-sm leading-7 text-[#6b5658]">
                      {value.text}
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                </div>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}
