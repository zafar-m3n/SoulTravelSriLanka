import { Link } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import Photo from '@/components/ui/Photo'
import SriLankaMap from '@/components/map/SriLankaMap'
import CinemaHero from '@/components/sections/CinemaHero'
import Inclusions from '@/components/sections/Inclusions'
import PlanSection from '@/components/sections/PlanSection'
import { formatPrice, packages } from '@/data/packages'
import { places } from '@/data/places'

export default function Packages() {
  return (
    <>
      <Seo
        title="Journeys"
        description="Four tailor-made Sri Lanka journeys of 7, 10, 12 and 14 days, with a private driver and handpicked hotels. Every route is adjusted to your dates."
      />

      <CinemaHero
        lines={['Four journeys,', 'each one yours']}
        image={{ src: 'packages-hero', label: 'A tea plucker at work on a green hillside near Nuwara Eliya', tint: '#3d6544' }}
        caption="Tea country, Nuwara Eliya"
      >
        <p className="max-w-xl text-lede text-paper/85">
          Tested routes through the island. Take one as it is, or use it as the start of your own.
        </p>
      </CinemaHero>

      <section aria-label="Journeys" className="py-24 sm:py-32">
        <div className="wrap space-y-28 sm:space-y-40">
          {packages.map((p, i) => {
            const flip = i % 2 === 1
            const stops = p.route.filter((s) => s.nights > 0)
            return (
              <article key={p.slug} aria-labelledby={`${p.slug}-title`} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Link
                  to={`/packages/${p.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`group relative block overflow-hidden lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}
                >
                  <div className="transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]">
                    <Photo src={p.image.src} alt={p.image.label} tint={p.image.tint} ratio="5 / 4" sizes="(min-width: 1024px) 55vw, 100vw" />
                  </div>
                  <div className="absolute top-4 right-4 rounded-2xl bg-night/70 p-3 backdrop-blur-sm">
                    <SriLankaMap route={p.route.map((s) => s.place)} labels={false} compact className="h-32 w-auto sm:h-40" title={`Route sketch for ${p.name}`} />
                  </div>
                </Link>

                <div className={`lg:col-span-5 ${flip ? 'lg:order-1 lg:col-start-1' : ''}`}>
                  <dl className="flex gap-10">
                    <div>
                      <dt className="text-[0.95rem] text-ink-soft">Length</dt>
                      <dd className="text-[1.4rem]">{p.days} days</dd>
                    </div>
                    <div>
                      <dt className="text-[0.95rem] text-ink-soft">From</dt>
                      <dd className="text-[1.4rem] tabular-nums">
                        {formatPrice(p.priceFrom)} <span className="text-[0.95rem] text-ink-soft">per person</span>
                      </dd>
                    </div>
                  </dl>
                  <h2 id={`${p.slug}-title`} className="mt-8 text-headline">
                    {p.name}
                  </h2>
                  <p className="mt-6 text-[1.1rem] text-ink-soft">{p.intro}</p>

                  <ol aria-label="Where you'll stay" className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.98rem]">
                    {stops.map((s, idx) => (
                      <li key={s.place} className="flex items-center gap-2">
                        <span>{places[s.place].label}</span>
                        {idx < stops.length - 1 && <span aria-hidden="true" className="h-px w-5 bg-brand/50" />}
                      </li>
                    ))}
                  </ol>

                  <p className="mt-6 text-[0.98rem] text-ink-soft">
                    <span className="text-ink">Good for:</span> {p.bestFor.toLowerCase()}
                  </p>

                  <div className="mt-10 flex flex-wrap gap-3">
                    <Link to={`/packages/${p.slug}`} className="btn-primary bg-night! text-paper! hover:bg-canopy!">
                      See the full route
                    </Link>
                    <Link to={`/packages/${p.slug}#plan`} className="btn-ghost-dark">
                      Get a quote
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <Inclusions />

      <section aria-labelledby="own-title" className="relative overflow-hidden bg-canopy py-28 text-paper sm:py-36">
        <Photo fill src="packages-road" alt="" tint="#294f3a" max={2400} className="opacity-45" />
        <div className="wrap relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 id="own-title" className="text-headline lg:col-span-7">
            None of these quite right? We’ll draw you a route from scratch.
          </h2>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lede text-paper/80">
              Surf in Arugam Bay, a week of yoga, the far north and Jaffna, or two weeks in one place. Tell us what you want and we’ll plan around it.
            </p>
            <a href="#plan" className="btn-primary mt-8">
              Start planning
            </a>
          </div>
        </div>
      </section>

      <PlanSection />
    </>
  )
}
