
import { useEffect, useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BookLink } from '@/components/book-link'

const heroImages = [
  '/images/home/hero/laser-1.jpg',
  '/images/home/hero/hot-stones.jpg',
  '/images/home/hero/laser.jpg',
  '/images/home/hero/facial-treat.jfif',
  '/images/home/hero/laser-2.jpg',
]

const popular = [
  { name: 'Hydra Facial', href: '/services/hydra-facial' },
  { name: 'Korean Glass Glow', href: '/#packages' },
  { name: 'Microneedling', href: '/services/microneedling' },
  { name: 'Laser & IPL', href: '/services/laser-hair-removal' },
]

export function HomeHero() {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="relative isolate flex min-h-[850px] flex-col overflow-hidden bg-ink text-ink-foreground sm:min-h-[800px] lg:min-h-svh">

      {/* Background image slider */}
      {heroImages.map((image, index) => (
        <img
          key={image}
          src={image}
          alt=""
          fetchPriority={index === 0 ? 'high' : 'auto'}
          className={`absolute inset-0 z-0 h-full w-full object-cover object-[65%_center] transition-all duration-[6000ms] ease-out sm:object-[70%_center] ${activeImage === index
            ? 'scale-110 opacity-100'
            : 'scale-100 opacity-0'
            }`}
        />
      ))}

      {/* Background overlays */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(42,29,31,0.92) 0%, rgba(42,29,31,0.68) 45%, rgba(42,29,31,0.20) 100%)',
        }}
      />

      <div
        className="absolute inset-0 z-10 pointer-events-none md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(42,29,31,0.20) 0%, rgba(42,29,31,0.25) 45%, rgba(42,29,31,0.85) 100%)',
        }}
      />

      {/* Main content */}
      <div className="relative z-20 mx-auto flex w-full max-w-8xl flex-1 flex-col justify-center px-5 pb-10 pt-32 sm:px-8 sm:pt-36 lg:px-20 lg:pt-32">
        <div className="flex max-w-2xl flex-col items-start">

          <p className="inline-flex animate-in fade-in slide-in-from-bottom-4 items-center gap-2 rounded-full border border-rose/50 bg-ink/35 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-rose backdrop-blur-sm duration-700 sm:px-4 sm:text-xs sm:tracking-[0.3em]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Doctor-led medspa
            <span className="hidden sm:inline"> · Milton, ON</span>
          </p>

          <h1 className="mt-6 max-w-xl animate-in fade-in slide-in-from-bottom-6 font-serif text-[2.75rem] leading-[1.05] text-balance delay-150 duration-700 fill-mode-both sm:mt-7 sm:text-6xl md:text-7xl lg:text-9xl xl:text-[5.5rem]">
            Where beauty meets <em className="text-rose">innovation</em>
          </h1>

          <p className="mt-5 max-w-md animate-in fade-in slide-in-from-bottom-6 text-sm leading-relaxed text-ink-foreground/95 text-pretty delay-300 duration-700 fill-mode-both sm:mt-6 sm:text-base md:text-lg">
            Luxurious, results-driven treatments by Dr. Somia Khurram that enhance your natural beauty — so you glow
            from the inside out.
          </p>

          <div className="mt-8 flex w-full animate-in fade-in slide-in-from-bottom-6 flex-col items-stretch gap-3 delay-500 duration-700 fill-mode-both sm:w-auto sm:flex-row sm:items-center sm:gap-4 sm:mt-10">
            <BookLink size="lg" />

            <Link
              to="/#services"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-ink-foreground/50 bg-ink/20 px-7 text-xs font-medium uppercase tracking-[0.15em] backdrop-blur-sm transition-colors hover:bg-ink-foreground/15 sm:h-14 sm:w-auto sm:px-9 sm:text-sm"
            >
              Explore Treatments
            </Link>
          </div>
        </div>
      </div>

      {/* Popular treatments */}
      <nav
        aria-label="Popular treatments"
        className="relative z-20 mx-auto w-full max-w-7xl animate-in fade-in px-5 pb-8 delay-700 duration-1000 fill-mode-both sm:px-8 sm:pb-10"
      >
        <div className="flex flex-col gap-4 border-t border-ink-foreground/25 pt-5 sm:gap-4 sm:pt-6 md:flex-row md:items-center md:gap-10">

          <span className="text-[10px] uppercase tracking-[0.25em] text-ink-foreground/75 sm:text-xs">
            Most loved
          </span>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
            {popular.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="group inline-flex items-center gap-1 font-serif text-base transition-colors hover:text-rose sm:gap-1.5 sm:text-xl"
                >
                  {item.name}
                  <ArrowUpRight
                    className="size-3.5 shrink-0 opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 sm:size-4"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  )
}
