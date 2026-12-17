import { useRef, useState } from 'react'
import SriLankaMap from '@/components/map/SriLankaMap'
import Photo from '@/components/ui/Photo'
import { places } from '@/data/places'
import { getSeason } from '@/data/packages'
import { ScrollTrigger, gsap, useGSAP } from '@/lib/gsap'

/* Day ranges for each stop: arrival is day 1, each stop covers its nights. */
function withDays(route, totalDays) {
  let day = 1
  const out = route.map((stop, i) => {
    if (i === 0) return { ...stop, days: 'On arrival' }
    const start = day
    const end = day + stop.nights - 1
    day = end + 1
    return { ...stop, days: start === end ? `Day ${start}` : `Days ${start} to ${end}` }
  })
  return [...out, { place: 'airport', nights: 0, title: 'Fly home', text: 'Your driver takes you back to the airport, with stops on the way if your flight allows.', days: `Day ${totalDays}` }]
}

/**
 * The route as a story. On large screens a deck of postcards, one per stay,
 * stays pinned beside the stops: as you read past a stop its card flips away
 * and the next one comes forward.
 */
export default function RouteStory({ pkg }) {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const stops = withDays(pkg.route, pkg.days)

  useGSAP(
    () => {
      gsap.utils.toArray('[data-stop-item]').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    },
    { scope: root },
  )

  // The last item (fly home) points back at the airport: highlight the first dot.
  const activeOnMap = active === stops.length - 1 ? 0 : active

  // One postcard per stay; the front card is the latest stay at or before the active stop
  const cards = stops
    .map((s, i) => ({ ...s, index: i }))
    .filter((s) => s.nights > 0 && places[s.place].photo)
  const front = active === stops.length - 1 ? cards.length - 1 : Math.max(0, cards.findLastIndex((c) => c.index <= active))

  const cardStyle = (d) => {
    if (d < 0) return { transform: 'translate3d(0,-115%,80px) rotateX(38deg) rotateZ(-8deg)', opacity: 0 }
    const tilt = d === 0 ? 0 : (d % 2 ? 1 : -1) * (2 + d)
    return {
      transform: `translate3d(${d * 3}%, ${d * -4}%, ${d * -70}px) rotateZ(${tilt}deg)`,
      opacity: d > 3 ? 0 : 1 - d * 0.12,
      zIndex: 50 - d,
    }
  }

  return (
    <section ref={root} aria-labelledby="route-title" className="bg-night py-24 text-paper sm:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="route-title" className="text-headline">
            The route, day by day
          </h2>
          <p className="mt-6 text-lede text-haze">
            Planned for {getSeason(pkg.season).name}, when this side of the island is at its best.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SriLankaMap
              route={pkg.route.map((s) => s.place)}
              active={activeOnMap}
              compact
              labels={false}
              className="mx-auto h-56 w-auto lg:hidden"
              title={`Map of the ${pkg.name} route`}
            />

            <div aria-hidden="true" className="sticky top-16 hidden h-[calc(100svh-4rem)] flex-col items-center justify-center gap-8 lg:flex">
              <div className="relative aspect-[4/4.7] w-[min(24rem,90%)] [perspective:1400px]">
                <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(6deg)_rotateY(-8deg)]">
                  {cards.map((c, i) => (
                    <figure
                      key={`${c.place}-${c.index}`}
                      style={cardStyle(i - front)}
                      className="absolute inset-0 rounded-[1.25rem] bg-paper p-2.5 pb-12 shadow-[0_40px_80px_-30px_rgb(10_8_4/0.8)] transition-[transform,opacity] duration-700 ease-[var(--ease-out-soft)]"
                    >
                      <Photo src={places[c.place].photo.src} alt="" tint="#3d1b13" ratio="4 / 3.9" sizes="24rem" className="overflow-hidden rounded-[0.8rem]" />
                      <figcaption className="absolute right-4 bottom-3.5 left-4 flex items-baseline justify-between font-sans text-[0.95rem] font-semibold text-ink">
                        {places[c.place].label}
                        <span className="font-serif font-normal text-ink-soft italic">{c.days}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <ol data-stops className="lg:col-span-7">
            {stops.map((s, i) => (
              <li
                key={`${s.place}-${i}`}
                data-stop-item
                className={`border-t border-paper/15 py-10 transition-opacity duration-500 lg:py-14 ${i === active ? 'opacity-100' : 'lg:opacity-45'}`}
              >
                <div className="grid gap-6 sm:grid-cols-[1fr_14rem] sm:gap-10 lg:grid-cols-1">
                  <div>
                    <p className="text-[0.98rem] text-saffron">{s.days}</p>
                    <h3 className="mt-2 text-title">{s.title}</h3>
                    <p className="mt-3 max-w-lg text-haze">{s.text}</p>
                    {s.included?.length > 0 && (
                      <ul aria-label="Included" className="mt-5 flex flex-wrap gap-2">
                        {s.included.map((item) => (
                          <li key={item} className="rounded-full px-3 py-1 font-sans text-[0.85rem] text-paper ring-1 ring-paper/20 ring-inset">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    {s.nights > 0 && (
                      <p className="mt-4 text-[0.95rem] text-paper/70">
                        {s.nights} {s.nights === 1 ? 'night' : 'nights'} in {places[s.place].label}
                        {s.stay && <span className="block">{s.stay}</span>}
                      </p>
                    )}
                  </div>
                  {s.nights > 0 && places[s.place].photo && (
                    <Photo src={places[s.place].photo.src} alt={places[s.place].photo.alt} tint="#3d1b13" className="overflow-hidden rounded-2xl lg:hidden" ratio="4 / 3" sizes="(min-width: 640px) 14rem, 100vw" />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
