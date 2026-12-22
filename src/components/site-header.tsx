import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Menu, Phone, X, ChevronDown, ArrowUpRight, MessageCircle } from 'lucide-react'
import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { BookLink } from '@/components/book-link'

const serviceLinks = [
  {
    name: 'Hydra Facial',
    description: 'Hydration, cleansing & facial rejuvenation',
    href: '/services/hydra-facial',
  },
  {
    name: 'Medical Grade Facials',
    description: 'Personalized professional facial treatments',
    href: '/services/medical-grade-facials',
  },
  {
    name: 'Skin Brightening',
    description: 'Treatments for a radiant-looking complexion',
    href: '/services/skin-brightening',
  },
  {
    name: 'IPL Skin Treatments',
    description: 'Advanced light-based skin treatments',
    href: '/services/ipl-therapy',
  },
  {
    name: 'Microneedling',
    description: 'Advanced collagen-focused skin rejuvenation',
    href: '/services/microneedling',
  },
  {
    name: 'Dermabrasion & Skin Resurfacing',
    description: 'Peels, exfoliation & skin renewal',
    href: '/services/microdermabrasion',
  },
  {
    name: 'Laser Hair Removal',
    description: 'Personalized laser hair reduction',
    href: '/services/laser-hair-removal',
  },
  {
    name: 'Algae Peel Treatments',
    description: 'Algae-based exfoliation & skin refreshment',
    href: '/services/algae-peel',
  },
  {
    name: 'Scalp Rejuvenation',
    description: 'Scalp care & hair restoration treatments',
    href: '/services/scalp-rejuvenation',
  },
  {
    name: 'Lymphatic Drainage Massage',
    description: 'Gentle full-body lymphatic massage',
    href: '/services/lymph-massage',
  },
  {
    name: 'Body Treatments & Massage',
    description: 'Body polishing & relaxation experiences',
    href: '/services/body-treatments',
  },
  {
    name: 'Packages & Special Offers',
    description: 'Explore curated treatment packages',
    href: '/services/special-offers',
  },
]
export function SiteHeader() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-ink-foreground transition-colors duration-300',
        scrolled || open
          ? 'bg-ink/95 shadow-lg shadow-ink/20 backdrop-blur'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-20 max-w-8xl items-center justify-between gap-6 px-5 md:px-20">

        <Link to="/" className="flex items-center gap-3" aria-label="Go with the Glow — home">
          <img
            src="/images/gwg-logo.png"
            alt=""
            width={56}
            height={40}
            className="h-15 w-auto"
          />

          <span className="flex flex-col leading-none">
            <span className="font-serif text-2xl italic">Go with the Glow</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.3em] text-rose">
              Medspa
            </span>
          </span>
        </Link>

        {/* <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.href === '/services' ? (
              <div key={link.href} className="group relative">
                <Link
                  to={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'py-2 text-sm uppercase tracking-[0.2em] transition-colors hover:text-rose',
                    isActive(link.href) && 'text-rose',
                  )}
                >
                  {link.label}
                </Link>

                <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="flex flex-col rounded-xl bg-card p-2 text-card-foreground shadow-xl">
                    {categories.map((c) => (
                      <li key={c.id}>
                        <Link
                          to={`/services#${c.id}`}
                          className="block rounded-lg px-4 py-2.5 text-sm hover:bg-secondary"
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'text-sm uppercase tracking-[0.2em] transition-colors hover:text-rose',
                  isActive(link.href) && 'text-rose',
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav> */}
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.href === '/services' ? (
              <div key={link.href} className="group relative">

                {/* SERVICES TRIGGER */}
                <button
                  type="button"
                  className="flex items-center gap-2 py-7 text-sm uppercase tracking-[0.2em] transition-colors duration-300 hover:text-rose"
                >
                  {link.label}

                  <ChevronDown
                    size={14}
                    className="transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                  />
                </button>

                {/* MEGA DROPDOWN */}
                <div className="invisible absolute left-1/2 top-full w-[680px] -translate-x-1/2 translate-y-3 pt-2 opacity-0 transition-all duration-300 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                  <div className="relative overflow-hidden rounded-2xl border border-[#e9d2ca] bg-[#fffaf8] p-7 shadow-[0_24px_70px_rgba(42,29,31,0.16)]">

                    {/* Decorative accent */}
                    <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-[#e8b4a6]/15 blur-3xl" />

                    {/* Dropdown heading */}
                    <div className="relative mb-6 flex items-end justify-between border-b border-[#eadbd6] pb-5">
                      <div>
                        <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#a35d58]">
                          Discover Your Glow
                        </p>

                        <h3 className="font-serif text-3xl text-[#2a1d1f]">
                          Explore Our Services
                        </h3>
                      </div>

                      <span className="mb-1 font-serif text-sm italic text-[#a35d58]">
                        Beauty. Care. Confidence.
                      </span>
                    </div>

                    {/* Service links */}
                    <div className="relative grid grid-cols-2 gap-x-7 gap-y-1">
                      {serviceLinks.map((service, index) => (
                        <Link
                          key={service.href}
                          to={service.href}
                          className="group/item flex items-start gap-3 rounded-xl px-3 py-3 transition-all duration-300 hover:bg-[#f7eeeb]"
                        >
                          <span className="mt-0.5 font-serif text-xs italic text-[#c28d87]">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block font-serif text-[17px] leading-tight text-[#39292b] transition-colors group-hover/item:text-[#a35d58]">
                              {service.name}
                            </span>

                            <span className="mt-1 block text-[10px] leading-relaxed text-[#927c78]">
                              {service.description}
                            </span>
                          </span>

                          <ArrowUpRight
                            size={14}
                            className="mt-1 shrink-0 text-[#c28d87] opacity-0 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:opacity-100"
                          />
                        </Link>
                      ))}
                    </div>

                    {/* Bottom link */}
                    <div className="relative mt-6 flex items-center justify-between border-t border-[#eadbd6] pt-5">
                      <p className="text-[10px] tracking-wide text-[#927c78]">
                        Thoughtful treatments. Personalized care.
                      </p>

                      {/* <Link
                        to="/services"
                        className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a35d58] transition-colors hover:text-[#39292b]"
                      >
                        View All Services
                        <ArrowUpRight size={14} />
                      </Link> */}
                    </div>

                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'text-sm uppercase tracking-[0.2em] transition-colors hover:text-rose',
                  isActive(link.href) && 'text-rose',
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">

          <a
            href="https://wa.me/16478656890"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="flex items-center gap-2 text-sm transition-colors hover:text-rose"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </a>

          <div
            // href={site.phoneHref}
            className="flex items-center gap-2 text-sm transition-colors hover:text-rose"
          >
            <Phone className="size-4" />
            {site.phone}
          </div>

          <BookLink size="sm" />

        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>


      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink-foreground/10 bg-ink/95 lg:hidden"
        >
          <ul className="flex flex-col px-5 py-4">

            {navLinks.map((link) => (
              <li key={link.href}>

                {link.href === '/services' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((value) => !value)}
                      aria-expanded={servicesOpen}
                      className="flex w-full items-center justify-between py-3 font-serif text-3xl transition-colors hover:text-rose"
                    >
                      <span>Services</span>

                      <ChevronDown
                        size={19}
                        className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180 text-rose' : ''
                          }`}
                      />
                    </button>

                    {servicesOpen && (
                      <ul className="mb-4 ml-2 border-l border-rose/40 pl-4">
                        {serviceLinks.map((service) => (
                          <li key={service.href}>
                            <Link
                              to={service.href}
                              onClick={() => {
                                setOpen(false)
                                setServicesOpen(false)
                              }}
                              className="block py-2.5"
                            >
                              <span className="block font-serif text-lg text-ink-foreground transition-colors hover:text-rose">
                                {service.name}
                              </span>

                              <span className="mt-0.5 block text-[10px] text-ink-foreground/55">
                                {service.description}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={cn(
                      'block py-3 font-serif text-3xl',
                      isActive(link.href) && 'italic text-rose',
                    )}
                  >
                    {link.label}
                  </Link>
                )}

              </li>
            ))}

          </ul>

          <div className="flex flex-col gap-6 px-5 pb-6">
            <a
              href="https://wa.me/16478656890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="flex items-center gap-2 text-sm transition-colors hover:text-rose"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
            <p className="flex items-center gap-2 text-sm">
              <Phone className="size-4" aria-hidden="true" />
              {site.phone}
            </p>

            <BookLink className="w-full" />
          </div>
        </nav>
      )}
    </header>
  )
}