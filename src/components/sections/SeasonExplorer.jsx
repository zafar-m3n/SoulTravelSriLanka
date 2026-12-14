import { useState } from 'react'
import SriLankaMap from '@/components/map/SriLankaMap'
import Icon from '@/components/ui/Icon'
import { conditions, monthNotes, months, regions } from '@/data/seasons'

const look = {
  good: { fill: '#b9d36a', icon: 'sun-light', text: 'Dry and sunny' },
  mixed: { fill: '#c9b08a', icon: 'cloud-sun-light', text: 'Some showers' },
  wet: { fill: '#5e2a1a', icon: 'cloud-rain-light', text: 'Monsoon rain' },
}

/* Pick a month, see which side of the island is dry. */
export default function SeasonExplorer() {
  const [month, setMonth] = useState(() => new Date().getMonth())
  const now = conditions(month)
  const mapRegions = regions.map((r) => ({ ...r, fill: look[now[r.id]].fill }))

  return (
    <section aria-labelledby="seasons-title" className="overflow-hidden bg-mist py-24 sm:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6 xl:col-span-5">
          <h2 id="seasons-title" className="text-headline">
            There’s always a dry side of the island
          </h2>
          <p className="mt-6 max-w-xl text-lede text-ink-soft">
            Two monsoons reach Sri Lanka at different times of year, from opposite directions. So we don’t sell one fixed route: we send you wherever the weather is good when you arrive.
          </p>

          <fieldset className="mt-12">
            <legend className="text-[0.95rem] text-ink-soft">Choose a month</legend>
            <div className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-12 lg:grid-cols-6 xl:grid-cols-12">
              {months.map((m, i) => (
                <label key={m} className="relative">
                  <input
                    type="radio"
                    name="season-month"
                    value={i}
                    checked={month === i}
                    onChange={() => setMonth(i)}
                    className="peer sr-only"
                  />
                  <span className="block cursor-pointer rounded-full py-2 text-center text-[0.95rem] text-ink-soft transition-colors peer-checked:bg-night peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-night hover:bg-ink/5">
                    <span aria-hidden="true">{m.slice(0, 3)}</span>
                    <span className="sr-only">{m}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div aria-live="polite" className="mt-10">
            <p className="text-title">{months[month]}</p>
            <p className="mt-2 max-w-lg text-ink-soft">{monthNotes[month]}</p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {regions.map((r) => {
                const c = look[now[r.id]]
                return (
                  <li key={r.id} className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500" style={{ backgroundColor: c.fill }}>
                      <Icon name={c.icon} className={`size-5 ${now[r.id] === 'wet' ? 'text-paper' : 'text-night'}`} />
                    </span>
                    <span>
                      <span className="block leading-tight">{r.name}</span>
                      <span className="block text-[0.9rem] text-ink-soft">{c.text}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-6 xl:col-start-7">
          <SriLankaMap
            regions={mapRegions}
            variant="light"
            regionLabels
            className="mx-auto h-[min(80svh,46rem)] w-auto max-w-full"
            title={`Map of Sri Lanka showing weather by region in ${months[month]}`}
          />
        </div>
      </div>
    </section>
  )
}
