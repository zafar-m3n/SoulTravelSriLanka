import { useId, useMemo, useState } from 'react'
import Select from '@/components/form/Select'
import Icon from '@/components/ui/Icon'
import { packages, getSeason } from '@/data/packages'
import { quoteMessage, whatsappLink } from '@/lib/whatsapp'

function upcomingMonths(count = 18) {
  const now = new Date()
  const list = []
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    const label = d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    list.push({ value: label, label })
  }
  return [...list, { value: 'Not sure yet', label: 'Not sure yet' }]
}

const journeyOptions = [
  ...packages.map((p) => ({ value: p.slug, label: `${p.name} (${p.days} days, ${getSeason(p.season).short})` })),
  { value: 'custom', label: 'A route of my own' },
]

function Stepper({ label, value, onChange, min = 0, max = 20 }) {
  const id = useId()
  return (
    <div>
      <span id={id} className="block text-[0.95rem] text-haze">
        {label}
      </span>
      <div role="group" aria-labelledby={id} className="mt-2 flex items-center gap-4 border-b border-paper/25 pb-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Fewer ${label.toLowerCase()}`}
          className="grid size-10 place-items-center rounded-full ring-1 ring-paper/30 transition-colors ring-inset hover:bg-paper/10 disabled:opacity-30"
        >
          <span aria-hidden="true" className="text-xl leading-none">−</span>
        </button>
        <output aria-live="polite" className="w-8 text-center text-[1.4rem] tabular-nums">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`More ${label.toLowerCase()}`}
          className="grid size-10 place-items-center rounded-full ring-1 ring-paper/30 transition-colors ring-inset hover:bg-paper/10 disabled:opacity-30"
        >
          <span aria-hidden="true" className="text-xl leading-none">+</span>
        </button>
      </div>
    </div>
  )
}

/**
 * Quote request. For now it opens WhatsApp with the details filled in;
 * a proper form backend will be connected later.
 */
export default function QuoteForm({ defaultPackage }) {
  const uid = useId()
  const months = useMemo(() => upcomingMonths(), [])
  const [name, setName] = useState('')
  const [when, setWhen] = useState(null)
  const [journey, setJourney] = useState(() => journeyOptions.find((o) => o.value === defaultPackage) || null)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!when) {
      setError('Choose roughly when you’re travelling, or pick “Not sure yet”.')
      document.getElementById(`${uid}-when`)?.focus()
      return
    }
    setError('')
    const travellers = `${adults} adult${adults === 1 ? '' : 's'}${children ? `, ${children} child${children === 1 ? '' : 'ren'}` : ''}`
    const message = quoteMessage({
      name: name.trim(),
      travelDates: when.label,
      packageName: journey?.label,
      travellers,
      notes: notes.trim(),
    })
    window.open(whatsappLink(message), '_blank', 'noopener')
  }

  const field = 'block w-full border-b border-paper/25 bg-transparent py-3 text-[1.15rem] text-paper placeholder:text-paper/55 transition-colors hover:border-paper/50 focus:border-saffron focus:outline-none'

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-name`} className="block text-[0.95rem] text-haze">
          Your name
        </label>
        <input id={`${uid}-name`} className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="So we know who we're talking to" />
      </div>

      <div>
        <label htmlFor={`${uid}-when`} className="block text-[0.95rem] text-haze">
          When are you travelling?
        </label>
        <Select
          inputId={`${uid}-when`}
          options={months}
          value={when}
          onChange={(v) => {
            setWhen(v)
            setError('')
          }}
          placeholder="Choose a month"
          aria-invalid={!!error}
          aria-describedby={error ? `${uid}-error` : undefined}
        />
      </div>

      <div>
        <label htmlFor={`${uid}-journey`} className="block text-[0.95rem] text-haze">
          Which journey interests you?
        </label>
        <Select inputId={`${uid}-journey`} options={journeyOptions} value={journey} onChange={setJourney} placeholder="Optional" isClearable />
      </div>

      <Stepper label="Adults" value={adults} onChange={setAdults} min={1} />
      <Stepper label="Children" value={children} onChange={setChildren} />

      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-notes`} className="block text-[0.95rem] text-haze">
          Anything we should know?
        </label>
        <textarea
          id={`${uid}-notes`}
          rows={3}
          className={`${field} resize-none`}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Places you'd love to see, a birthday or honeymoon, the pace you like"
        />
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-h-6 text-[0.95rem]">
          {error ? (
            <p id={`${uid}-error`} role="alert" className="text-saffron">
              {error}
            </p>
          ) : (
            <p className="max-w-md text-haze">Opens WhatsApp with your answers. Nothing is sent until you press send.</p>
          )}
        </div>
        <button type="submit" className="btn-primary shrink-0 px-8! py-4! text-[1.05rem]!">
          <Icon name="whatsapp-logo" className="size-5" />
          Send on WhatsApp
        </button>
      </div>
    </form>
  )
}
