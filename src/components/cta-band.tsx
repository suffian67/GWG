
import { site } from '@/lib/site'
import { BookLink } from '@/components/book-link'

type CtaBandProps = {
  eyebrow?: string
  title?: string
  description?: string
  image?: string
  buttonText?: string
  phoneText?: string
  backgroundColor?: string
  overlay?: string
  textColor?: string
  eyebrowColor?: string
  descriptionColor?: string
}

export function CtaBand({
  eyebrow = 'Step into your glow',
  title = 'Refresh your look, renew your spirit',
  description = 'Personalized treatments to help you look refreshed, feel confident, and bring out your natural glow.',
  image = '/images/home/skincare.jpg',
  buttonText = 'Book Your Appointment',
  phoneText = 'or call',
  backgroundColor = '#e9a9b8',
  overlay = 'linear-gradient(to right, rgba(242,185,199,0.65), rgba(237,176,192,0.90), rgba(245,198,206,0.95))',
  textColor = '#2a1d1f',
  eyebrowColor = '#824b58',
  descriptionColor = '#51383d',
}: CtaBandProps) {
  return (
    <section
      className="relative isolate overflow-hidden"
      style={{
        backgroundColor,
        color: textColor,
      }}
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div
        className="absolute inset-0 -z-10"
        style={{ background: overlay }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-5 py-14 text-center md:py-20">

        <p
          className="text-[11px] font-semibold uppercase tracking-[0.3em]"
          style={{ color: eyebrowColor }}
        >
          {eyebrow}
        </p>

        <h2
          className="max-w-2xl font-serif text-3xl leading-tight text-balance sm:text-4xl md:text-5xl"
          style={{ color: textColor }}
        >
          {title}
        </h2>

        <p
          className="max-w-xl text-sm leading-relaxed sm:text-base"
          style={{ color: descriptionColor }}
        >
          {description}
        </p>

        <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
          <BookLink size="lg" />

          <div
            className="text-xs font-semibold uppercase tracking-[0.16em] underline-offset-4 transition-colors"
            style={{ color: descriptionColor }}
          >
            {phoneText} {site.phone}
          </div>
        </div>

      </div>
    </section>
  )
}
