import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import Photo from '@/components/ui/Photo'
import Icon from '@/components/ui/Icon'
import TitleHero from '@/components/sections/TitleHero'
import Inclusions from '@/components/sections/Inclusions'
import PlanSection from '@/components/sections/PlanSection'
import { formatPrice, packagesIn, seasons, totalNights } from '@/data/packages'
import { places } from '@/data/places'

/* Each journey is printed like an old Ceylon Government Railway ticket. */
function Ticket({ p }) {
  const stops = p.route.filter((s) => s.nights > 0)
  return (
    <article aria-labelledby={`${p.slug}-title`} className="grid overflow-hidden rounded-[1.75rem] bg-paper text-ink [--notch:var(--color-night)] lg:grid-cols-[12rem_1.5rem_minmax(0,1fr)_minmax(0,24rem)]">
      {/* Stub */}
      <div className="flex items-end justify-between gap-6 px-7 pt-7 pb-5 lg:flex-col lg:items-start lg:justify-between lg:py-9">
        <p>
          <span className="block font-display text-[5.5rem] leading-[0.8] text-lacquer tabular-nums">{p.days}</span>
          <span className="mt-2 block text-ink-soft">days, {totalNights(p)} nights</span>
        </p>
        <p className="text-right lg:text-left">
          <span className="block text-[0.9rem] text-ink-soft">From</span>
          <span className="text-[1.35rem] tabular-nums">{formatPrice(p.priceFrom)}</span>
          <span className="block text-[0.9rem] text-ink-soft">per person{p.priceBasis && `, ${p.priceBasis}`}</span>
        </p>
      </div>

      <div aria-hidden="true" className="perforation hidden text-ink/25 lg:block" />
      <div aria-hidden="true" className="mx-7 border-t border-dashed border-ink/25 lg:hidden" />

      {/* Body */}
      <div className="px-7 py-7 lg:py-9 lg:pr-10 lg:pl-8">
        <h2 id={`${p.slug}-title`} className="text-title">
          {p.name}
        </h2>
        <p className="mt-3 max-w-2xl text-ink-soft">{p.intro}</p>

        <ol aria-label="Where you’ll stay" className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[0.98rem]">
          {stops.map((s, idx) => (
            <Fragment key={s.place}>
              <li>{places[s.place].label}</li>
              {idx < stops.length - 1 && (
                <li aria-hidden="true" className="text-lacquer">
                  <Icon name="arrow-right-light" className="size-3.5" />
                </li>
              )}
            </Fragment>
          ))}
        </ol>

        <p className="mt-5 text-[0.95rem] text-ink-soft">
          <span className="font-medium text-ink">Good for</span> {p.bestFor.toLowerCase()}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={`/packages/${p.slug}`} className="btn-solid">
            See the full route
          </Link>
          <Link to={`/packages/${p.slug}#plan`} className="btn-ghost-dark">
            Get a quote
          </Link>
        </div>
      </div>

      {/* Photo */}
      <Link to={`/packages/${p.slug}`} tabIndex={-1} aria-hidden="true" className="group relative block min-h-64 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]">
          <Photo fill src={p.image.src} alt="" tint={p.image.tint} sizes="(min-width: 1024px) 24rem, 100vw" />
        </div>
      </Link>
    </article>
  )
}

export default function Packages() {
  return (
    <>
      <Seo
        title="Journeys"
        description="Six private Sri Lanka journeys of 10, 12 and 14 days, for October to April or May to September, with your own driver, boutique hotels and experiences included."
      />

      <TitleHero
        lines={['Two seasons,', 'six journeys']}
        image={{ src: 'packages-hero', label: 'A tea plucker at work on a green hillside near Nuwara Eliya', tint: '#3d6544' }}
      >
        <p className="mx-auto max-w-xl text-lede text-paper/85">Each one follows the sun. Take it as it is, or make it your own.</p>
      </TitleHero>

      <nav aria-label="Seasons" className="sticky top-16 z-30 bg-night-2/95 py-3 backdrop-blur-md">
        <ul className="wrap flex justify-center gap-2 font-sans text-[0.95rem]">
          {seasons.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block rounded-full px-5 py-2 text-paper ring-1 ring-paper/25 ring-inset transition-colors hover:bg-paper hover:text-night">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {seasons.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={`scroll-mt-28 bg-night text-paper ${i === 0 ? 'pt-20 pb-16 sm:pt-28' : 'pt-16 pb-24 sm:pb-32'}`}>
          <div className="wrap">
            <div className="mb-12 grid gap-6 border-t border-paper/15 pt-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="font-sans text-[0.95rem] font-semibold text-saffron">{s.name}</p>
                <h2 id={`${s.id}-title`} className="mt-3 text-headline">
                  {s.title}
                </h2>
              </div>
              <p className="max-w-lg text-lede text-haze lg:col-span-5 lg:col-start-8">{s.text}</p>
            </div>
            <div className="space-y-10">
              {packagesIn(s.id).map((p) => (
                <Ticket key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <Inclusions />

      <section aria-labelledby="own-title" className="relative overflow-hidden bg-night-2 py-28 text-paper sm:py-40">
        <Photo fill src="packages-road" alt="" tint="#294f3a" max={2400} className="opacity-40" />
        <div className="wrap relative text-center">
          <h2 id="own-title" className="mx-auto max-w-[20ch] text-headline">
            None quite right? We’ll plan one from scratch.
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lede text-paper/85">
            Surf, yoga, the far north, or two slow weeks in one place. Tell us, and we’ll plan around it.
          </p>
          <a href="#plan" className="btn-primary mt-10">
            Start planning
          </a>
        </div>
      </section>

      <PlanSection />
    </>
  )
}
