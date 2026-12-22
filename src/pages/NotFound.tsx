
import { Link } from 'react-router-dom'
import { ArrowLeft, Home, Sparkles } from 'lucide-react'
import { BookLink } from '@/components/book-link'

export default function NotFoundPage() {
  return (
    <section className="relative isolate flex min-h-[75vh] items-center justify-center overflow-hidden bg-background px-5 py-24">
      <div
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-secondary/60 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-rose/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-2xl text-center">
        <Sparkles className="mx-auto size-10 text-primary" aria-hidden="true" />

        <p className="mt-8 text-xs uppercase tracking-[0.35em] text-primary">
          Page Not Found
        </p>

        <h1 className="mt-4 font-serif text-7xl leading-none text-foreground md:text-9xl">
          404
        </h1>

        <h2 className="mt-6 font-serif text-3xl text-foreground md:text-4xl">
          Looks like you've taken a little detour.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
          The page you're looking for may have moved or no longer exists.
          Let's get you back to a place where you can relax, refresh, and glow.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Home className="size-4" aria-hidden="true" />
            Back to Home
          </Link>

          <Link
            to="/services"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-border px-8 text-sm uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-secondary"
          >
            Explore Treatments
            <ArrowLeft className="size-4 rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8">
          <BookLink size="lg" />
        </div>
      </div>
    </section>
  )
}
