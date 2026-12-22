type Props = {
  eyebrow: string
  title: string
  description?: string
  image: string
  children?: React.ReactNode
}

export function PageHero({ eyebrow, title, description, image, children }: Props) {
  return (
    <section className="relative isolate flex min-h-[60svh] items-end overflow-hidden bg-ink text-ink-foreground">
      <img
        src={image}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-ink/65" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/30 to-ink/40" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-20">
        <p className="animate-in fade-in slide-in-from-bottom-4 text-xs uppercase tracking-[0.35em] text-rose duration-700">
          {eyebrow}
        </p>

        <h1 className="mt-4 max-w-4xl animate-in fade-in slide-in-from-bottom-6 font-serif text-5xl leading-[1.05] text-balance delay-100 duration-700 fill-mode-both md:text-7xl">
          {title}
        </h1>

        {description && (
          <p className="mt-6 max-w-2xl animate-in fade-in slide-in-from-bottom-6 text-base leading-relaxed text-ink-foreground/80 text-pretty delay-200 duration-700 fill-mode-both md:text-lg">
            {description}
          </p>
        )}

        {children && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-6 delay-300 duration-700 fill-mode-both">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}