import { useState } from 'react'
import { Send } from 'lucide-react'
import { site } from '@/lib/site'

type Props = {
  options: { value: string; label: string }[]
  defaultTreatment: string
}

const fieldClass =
  'h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30'

export function BookingForm({ options, defaultTreatment }: Props) {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const data = new FormData(e.currentTarget)

    const treatmentSlug = String(data.get('treatment') ?? '')
    const treatment =
      options.find((o) => o.value === treatmentSlug)?.label ?? 'Not sure yet'

    const subject = `Appointment request — ${treatment}`

    const body = [
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email')}`,
      `Treatment: ${treatment}`,
      `Preferred date: ${data.get('date') || 'Flexible'}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n')

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setSent(true)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-[2rem] bg-card p-6 ring-1 ring-border md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Full name
          <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Phone
          <input name="phone" type="tel" required maxLength={30} autoComplete="tel" className={fieldClass} />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Email
        <input name="email" type="email" required maxLength={150} autoComplete="email" className={fieldClass} />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Treatment
          <select name="treatment" defaultValue={defaultTreatment} className={fieldClass}>
            <option value="">Not sure yet</option>
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Preferred date
          <input name="date" type="date" className={fieldClass} />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Message
        <textarea
          name="message"
          rows={4}
          maxLength={1000}
          className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
        />
      </label>

      <button
        type="submit"
        className="mt-2 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-medium uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-primary/90"
      >
        <Send className="size-4" aria-hidden="true" />
        Request Appointment
      </button>

      <p role="status" className="text-sm text-muted-foreground">
        {sent
          ? 'Your email app should open with your request. If it didn’t, please email or call us directly.'
          : `Submitting opens your email app with a pre-filled request to ${site.email}.`}
      </p>
    </form>
  )
}