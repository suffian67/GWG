import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p
        className={cn(
          'text-xs uppercase tracking-[0.35em]',
          tone === 'dark' ? 'text-rose' : 'text-primary',
        )}
      >
        {eyebrow}
      </p>

      <h2 className="font-serif text-4xl leading-tight text-balance md:text-5xl">
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            'text-base leading-relaxed text-pretty',
            tone === 'dark' ? 'text-ink-foreground/75' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}