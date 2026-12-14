import { Link } from 'react-router-dom'
import SriLankaMap from '@/components/map/SriLankaMap'
import Icon from '@/components/ui/Icon'
import { formatPrice, packages } from '@/data/packages'

/* The four journeys as wide rows: length, name, route sketch, price. */
export default function JourneyList() {
  return (
    <ul className="border-t border-paper/15">
      {packages.map((p) => (
        <li key={p.slug} className="border-b border-paper/15">
          <Link
            to={`/packages/${p.slug}`}
            className="group grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-4 py-8 sm:gap-x-10 md:grid-cols-[7rem_1fr_6rem_12rem] md:py-10 lg:grid-cols-[9rem_1fr_7rem_14rem]"
          >
            <p className="row-span-2 self-start md:row-span-1 md:self-center" aria-label={`${p.days} days`}>
              <span className="block text-[4.5rem] leading-[0.8] font-extralight tracking-[-0.05em] text-saffron tabular-nums sm:text-[5.5rem] lg:text-[7rem]">
                {p.days}
              </span>
              <span className="mt-2 block text-[0.95rem] text-haze">days</span>
            </p>

            <div>
              <h3 className="text-title transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-2">{p.name}</h3>
              <p className="mt-2 max-w-xl text-haze">{p.tagline}</p>
            </div>

            <SriLankaMap
              route={p.route.map((s) => s.place)}
              labels={false}
              compact
              className="hidden h-28 w-auto opacity-70 transition-opacity duration-500 group-hover:opacity-100 md:block lg:h-32"
              title={`Route sketch for ${p.name}`}
            />

            <div className="col-start-2 flex items-center justify-between gap-4 md:col-start-auto md:flex-col md:items-end md:justify-center md:text-right">
              <p>
                <span className="block text-[0.9rem] text-haze">From</span>
                <span className="text-[1.5rem] tabular-nums">{formatPrice(p.priceFrom)}</span>
              </p>
              <span className="grid size-12 shrink-0 place-items-center rounded-full ring-1 ring-paper/30 transition-colors duration-300 ring-inset group-hover:bg-saffron group-hover:text-night group-hover:ring-saffron">
                <Icon name="arrow-up-right-light" className="size-5" />
                <span className="sr-only">View {p.name}</span>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
