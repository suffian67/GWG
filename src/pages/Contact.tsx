
import { Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

import { site } from '@/lib/site'
import { getTreatment, treatments } from '@/lib/treatments'
import { BookingForm } from '@/components/booking-form'
import { CtaBand } from '@/components/cta-band'
import BookingTrigger from '@/components/booking/BookingTrigger'

export default function ContactPage() {
  const [searchParams] = useSearchParams()

  const treatment = searchParams.get('treatment') || undefined

  const details = [
    {
      icon: MapPin,
      label: 'Visit Us',
      value: site.location,
    },
    {
      icon: Phone,
      label: 'Call Us',
      value: site.phone,
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: site.email,
    },
  ]

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[calc(115svh-5rem)] items-center overflow-hidden">
        <img
          src="/images/hero-contact.jpg"
          alt="A relaxing spa experience at Go with the Glow"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#241719]/75 via-[#241719]/45 to-[#241719]/10" />

        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#f0c1c5]">
              We'd love to hear from you
            </p>

            <h1 className="font-serif text-5xl leading-[1.08] text-white text-balance sm:text-6xl md:text-7xl">
              Your glow journey
              <span className="mt-2 block italic text-[#f0c1c5]">
                starts with a conversation.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              Whether you're ready to book a treatment or simply
              have a question, we're here to help you find the
              right experience for your skincare goals.
            </p>


            <a
              href="https://wa.me/16478656890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#e9b5bf] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#2a1d1f] transition-all hover:bg-white"
            >
              Get in touch
              <Sparkles className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT & BOOKING */}
      <section
        id="book"
        className="scroll-mt-24 bg-white py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* CONTACT INFORMATION */}
          <div className="flex flex-col">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Let's connect
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              We'd love to help
              <span className="block italic text-primary">
                you glow.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Have a treatment in mind, need some guidance, or
              want to know more about our services? Reach out
              and let us help you take the next step.
            </p>

            <div className="mt-12 space-y-8">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-5">
                  <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-[#f5e3e2] text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                      {label}
                    </p>

                    <p className="mt-2 break-all font-serif text-xl text-foreground sm:text-2xl">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-[#f7eeeb] p-7">
              <p className="font-serif text-2xl italic text-foreground">
                A little time for yourself can make all the difference.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We look forward to welcoming you to Go with the Glow.
              </p>
            </div>
          </div>

          {/* BOOKING */}



          
        </div>
      </section>

      {/* LOCATION MAP */}
      <section className="w-full bg-[#f7eeeb] pt-20 md:pt-24">
        <div className="mb-10 px-5 text-center md:px-8">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
            Find Your Way
          </p>

          <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
            Visit Go with the Glow
          </h2>

          <p className="mt-4 text-sm text-muted-foreground">
            Find us in Milton, Ontario.
          </p>
        </div>

        <div className="w-full overflow-hidden shadow-sm">
          <iframe
            title="Map showing Milton, Ontario"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2894.183472342323!2d-79.86833782400629!3d43.49850797111013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b6f002201342d%3A0x4d28788d2115e83d!2sGo%20With%20The%20Glow%20by%20Dr%20Somia%20Khurram!5e0!3m2!1sen!2s!4v1797678663790!5m2!1sen!2s"
            className="h-[350px] w-full md:h-[500px] lg:h-[550px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* CTA */}
      <CtaBand />
    </>
  )
}
