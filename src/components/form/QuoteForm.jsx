import { useEffect, useId, useRef, useState } from 'react'
import ChoiceGroup from '@/components/form/ChoiceGroup'
import Select from '@/components/form/Select'
import Icon from '@/components/ui/Icon'
import { packages, getSeason } from '@/data/packages'
import {
  agentOptions,
  budgetOptions,
  flexibleDates,
  interestOptions,
  monthOptions,
  nightPresets,
  placeOptions,
  roomOptions,
  stayOptions,
  surpriseRoute,
} from '@/data/tripForm'
import { quoteMessage, whatsappLink } from '@/lib/whatsapp'

const journeyOptions = packages.map((p) => ({
  value: p.slug,
  label: `${p.name} (${p.days} days, ${getSeason(p.season).short})`,
  nights: p.days - 1,
}))

const steps = [
  { title: 'How many nights?', hint: 'A rough idea is fine.' },
  { title: 'Who’s coming?' },
  { title: 'When would you like to travel?', hint: 'Pick one or more months.' },
  { title: 'What do you love?', hint: 'Choose as many as you like.' },
  { title: 'Where would you like to go?', hint: 'Pick your wish list, or leave the route to us.' },
  { title: 'Where would you like to stay?' },
  { title: 'What’s your budget?', hint: 'Roughly, per person, without international flights.' },
  { title: 'Where should we send your itinerary?' },
]
const lastStep = steps.length - 1

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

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

function TextField({ id, label, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.95rem] text-haze">
        {label}
      </label>
      <input id={id} className={fieldClass} required aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.95rem] text-saffron">
          {error}
        </p>
      )}
    </div>
  )
}

const fieldClass =
  'block w-full border-b border-paper/25 bg-transparent py-3 text-[1.15rem] text-paper placeholder:text-paper/55 transition-colors hover:border-paper/50 focus:border-saffron focus:outline-none'

/**
 * Trip request, one question at a time. Only the contact details at the end
 * are required. For now it opens WhatsApp with the answers filled in;
 * a proper form backend will be connected later.
 */
export default function QuoteForm({ defaultPackage }) {
  const uid = useId()
  const heading = useRef(null)
  const moved = useRef(false)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [trip, setTrip] = useState(() => {
    const journey = journeyOptions.find((o) => o.value === defaultPackage) || null
    return {
      journey,
      nights: journey?.nights ?? 10,
      adults: 2,
      children: 0,
      rooms: '',
      months: [],
      interests: [],
      places: [],
      stay: '',
      budget: '',
      name: '',
      email: '',
      phone: '',
      agent: agentOptions[0],
      notes: '',
    }
  })

  const set = (key) => (value) => setTrip((t) => ({ ...t, [key]: value }))

  // "Flexible" and "Surprise me" stand alone: picking one clears the rest, and the other way round.
  const setExclusive = (key, alone) => (next) => {
    const justPicked = next.find((v) => !trip[key].includes(v))
    set(key)(justPicked === alone ? [alone] : next.filter((v) => v !== alone))
  }

  const setContact = (key) => (e) => {
    set(key)(e.target.value)
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const goTo = (next) => {
    moved.current = true
    setStep(next)
  }

  // Move focus to the new question, so keyboard and screen reader users follow along.
  useEffect(() => {
    if (!moved.current || !heading.current) return
    heading.current.focus({ preventScroll: true })
    // On phones the new question can land under the fixed header.
    if (heading.current.getBoundingClientRect().top < 96) heading.current.scrollIntoView()
  }, [step])

  const onSubmit = (e) => {
    e.preventDefault()
    if (step < lastStep) {
      goTo(step + 1)
      return
    }

    const found = {}
    if (!trip.name.trim()) found.name = 'Please tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(trip.email.trim())) found.email = 'Please enter a valid email address.'
    if (trip.phone.replace(/\D/g, '').length < 7) found.phone = 'Please enter a phone or WhatsApp number.'
    setErrors(found)
    const firstError = Object.keys(found)[0]
    if (firstError) {
      document.getElementById(`${uid}-${firstError}`)?.focus()
      return
    }

    const message = quoteMessage({
      name: trip.name.trim(),
      email: trip.email.trim(),
      phone: trip.phone.trim(),
      agent: trip.agent.value,
      journey: trip.journey?.label,
      nights: plural(trip.nights, 'night', 'nights'),
      travellers: [plural(trip.adults, 'adult', 'adults'), trip.children > 0 && plural(trip.children, 'child', 'children')].filter(Boolean).join(', '),
      rooms: trip.rooms,
      months: trip.months.join(', '),
      interests: trip.interests.join(', '),
      places: trip.places.join(', '),
      stay: trip.stay,
      budget: trip.budget,
      notes: trip.notes.trim(),
    })
    window.open(whatsappLink(message), '_blank', 'noopener')
  }

  const { title, hint } = steps[step]

  return (
    <form onSubmit={onSubmit} noValidate>
      <div aria-hidden="true" className="h-px bg-paper/25">
        <div className="h-full origin-left bg-saffron transition-transform duration-500 ease-out-soft" style={{ transform: `scaleX(${(step + 1) / steps.length})` }} />
      </div>

      <div className="pt-8 sm:min-h-[25rem]">
        <h3 ref={heading} tabIndex={-1} className="scroll-mt-32 text-title outline-none">
          <span className="mb-3 block font-serif text-[0.95rem] font-normal tracking-normal text-haze">
            Step {step + 1} of {steps.length}
          </span>
          {title}
        </h3>
        {hint && <p className="mt-2 text-haze">{hint}</p>}

        <div className="mt-8">
          {step === 0 && (
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              <Stepper label="Nights" value={trip.nights} onChange={set('nights')} min={1} max={60} />
              <div>
                <label htmlFor={`${uid}-journey`} className="block text-[0.95rem] text-haze">
                  Based on one of our journeys?
                </label>
                <Select
                  inputId={`${uid}-journey`}
                  options={journeyOptions}
                  value={trip.journey}
                  onChange={(journey) => setTrip((t) => ({ ...t, journey, nights: journey?.nights ?? t.nights }))}
                  placeholder="Optional"
                  isClearable
                />
              </div>
              <ChoiceGroup
                name={`${uid}-nights`}
                label="Common trip lengths"
                options={nightPresets.map((n) => `${n} nights`)}
                value={`${trip.nights} nights`}
                onChange={(v) => set('nights')(parseInt(v, 10))}
                className="flex flex-wrap gap-3 sm:col-span-2"
              />
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              <Stepper label="Adults and teens (12+)" value={trip.adults} onChange={set('adults')} min={1} />
              <Stepper label="Children (under 12)" value={trip.children} onChange={set('children')} />
              <div className="sm:col-span-2">
                <p className="mb-3 text-[0.95rem] text-haze">How would you like to sleep?</p>
                <ChoiceGroup name={`${uid}-rooms`} label="How would you like to sleep?" options={roomOptions} value={trip.rooms} onChange={set('rooms')} className="grid gap-3 sm:grid-cols-2" />
              </div>
            </div>
          )}

          {step === 2 && (
            <>
              <ChoiceGroup multiple name={`${uid}-months`} label={title} options={monthOptions} value={trip.months} onChange={setExclusive('months', flexibleDates)} className="grid grid-cols-3 gap-3 sm:grid-cols-6" />
              <ChoiceGroup multiple name={`${uid}-months`} label="Flexible dates" options={[flexibleDates]} value={trip.months} onChange={setExclusive('months', flexibleDates)} className="mt-3 flex" />
            </>
          )}

          {step === 3 && <ChoiceGroup multiple name={`${uid}-interests`} label={title} options={interestOptions} value={trip.interests} onChange={set('interests')} />}

          {step === 4 && <ChoiceGroup multiple name={`${uid}-places`} label={title} options={[...placeOptions, surpriseRoute]} value={trip.places} onChange={setExclusive('places', surpriseRoute)} />}

          {step === 5 && <ChoiceGroup name={`${uid}-stay`} label={title} options={stayOptions} value={trip.stay} onChange={set('stay')} className="grid gap-3 sm:grid-cols-2" />}

          {step === 6 && <ChoiceGroup name={`${uid}-budget`} label={title} options={budgetOptions} value={trip.budget} onChange={set('budget')} className="grid gap-3 sm:grid-cols-2" />}

          {step === 7 && (
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              <TextField id={`${uid}-name`} label="Your name" value={trip.name} onChange={setContact('name')} error={errors.name} autoComplete="name" />
              <TextField id={`${uid}-email`} label="Email" type="email" value={trip.email} onChange={setContact('email')} error={errors.email} autoComplete="email" />
              <TextField id={`${uid}-phone`} label="Phone or WhatsApp" type="tel" value={trip.phone} onChange={setContact('phone')} error={errors.phone} autoComplete="tel" />
              <div>
                <label htmlFor={`${uid}-agent`} className="block text-[0.95rem] text-haze">
                  Booking through an agent?
                </label>
                <Select inputId={`${uid}-agent`} options={agentOptions} value={trip.agent} onChange={set('agent')} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-notes`} className="block text-[0.95rem] text-haze">
                  Anything else? (optional)
                </label>
                <textarea
                  id={`${uid}-notes`}
                  rows={2}
                  className={`${fieldClass} resize-none`}
                  value={trip.notes}
                  onChange={(e) => set('notes')(e.target.value)}
                  placeholder="A birthday or honeymoon, food you can’t eat, a dream you have"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button type="button" onClick={() => goTo(step - 1)} className="btn-ghost-light">
            Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="btn-primary">
          {step === lastStep ? (
            <>
              <Icon name="whatsapp-logo" className="size-5" />
              Send on WhatsApp
            </>
          ) : (
            <>
              Next
              <Icon name="arrow-right-light" className="size-5" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
