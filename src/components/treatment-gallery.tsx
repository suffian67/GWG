
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'

const galleryImages = [
  {
    src: '/images/home/services/hydra.jpg',
    title: 'Facial Treatments',
    category: 'Restore your glow',
  },
  {
    src: '/images/home/services/algae.jpg',
    title: 'Luxury Facials',
    category: 'A moment for yourself',
  },
  {
    src: '/images/home/services/ipl.jpeg',
    title: 'Laser & IPL',
    category: 'Modern skin solutions',
  },
  {
    src: '/images/home/services/microneedling.jpg',
    title: 'Microneedling',
    category: 'Renew your skin',
  },
  {
    src: '/images/home/services/drainage.jpg',
    title: 'Massage Therapies',
    category: 'Relax and unwind',
  },
  {
    src: '/images/home/services/dermabrasion.jpeg',
    title: 'Skincare & Wellness',
    category: 'Care beyond the surface',
  },
]

export function TreatmentGallery() {
  const [activeIndex, setActiveIndex] = useState(0)

  const next = () => {
    setActiveIndex((current) => (current + 1) % galleryImages.length)
  }

  const previous = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + galleryImages.length) % galleryImages.length,
    )
  }

  // Automatically advance the gallery every 3.5 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % galleryImages.length)
    }, 3500)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="overflow-hidden bg-[#f7eeeb] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* CENTERED HEADING */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-5 inline-flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
            <Sparkles className="size-4" />
            Inside Go with the Glow
          </p>

          <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
            A glimpse of
            <span className="block italic text-primary">
              the glow.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Explore the treatments and experiences that make
            every visit a moment to relax, refresh and reconnect
            with yourself.
          </p>
        </div>

        {/* GALLERY */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => {
            const position =
              (index - activeIndex + galleryImages.length) %
              galleryImages.length

            return (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl ${
                  position < 3 ? 'block' : 'hidden'
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#f0c1c5]">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            )
          })}
        </div>

        {/* CENTERED SLIDER CONTROLS */}
        <div className="mt-9 flex flex-col items-center gap-5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous treatment images"
              className="flex size-11 items-center justify-center rounded-full border border-[#d9b9b5] text-foreground transition-all hover:bg-primary hover:text-white"
            >
              <ArrowLeft className="size-5" />
            </button>

            <div className="flex items-center gap-2">
              {galleryImages.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${item.title}`}
                  aria-current={activeIndex === index ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-[#d9b9b5]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next treatment images"
              className="flex size-11 items-center justify-center rounded-full border border-[#d9b9b5] text-foreground transition-all hover:bg-primary hover:text-white"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
