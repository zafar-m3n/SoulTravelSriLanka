import { useRef, useState } from 'react'
import SriLankaMap from '@/components/map/SriLankaMap'
import Photo from '@/components/ui/Photo'
import { places } from '@/data/places'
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
 * The route as a story: the map stays pinned while you read the stops,
 * the line draws itself as you scroll and the current stop lights up.
 */
export default function RouteStory({ pkg }) {
  const root = useRef(null)
  const routeRef = useRef(null)
  const [active, setActive] = useState(0)
  const stops = withDays(pkg.route, pkg.days)

  useGSAP(
    () => {
      // Draw the line as you read, only where the map stays pinned beside the list
      const path = routeRef.current
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (!path) return
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: '[data-stops]', start: 'top 60%', end: 'bottom 60%', scrub: 0.6 },
        })
        return () => gsap.set(path, { clearProps: 'strokeDasharray,strokeDashoffset' })
      })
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

  return (
    <section ref={root} aria-labelledby="route-title" className="bg-night py-24 text-paper sm:py-32">
      <div className="wrap">
        <div className="max-w-3xl">
          <h2 id="route-title" className="text-headline">
            The route, day by day
          </h2>
          <p className="mt-6 text-lede text-haze">
            A typical version for travel between December and April. Coming at another time of year? We move the route to wherever the weather is best.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 lg:flex lg:h-[calc(100svh-8rem)] lg:items-center lg:justify-center">
              <SriLankaMap
                route={pkg.route.map((s) => s.place)}
                active={activeOnMap}
                routeRef={routeRef}
                className="mx-auto h-[26rem] w-auto max-w-full lg:h-full lg:max-h-[44rem]"
                title={`Map of the ${pkg.name} route`}
              />
            </div>
          </div>

          <ol data-stops className="lg:col-span-7">
            {stops.map((s, i) => (
              <li
                key={`${s.place}-${i}`}
                data-stop-item
                className={`border-t border-paper/15 py-10 transition-opacity duration-500 lg:py-14 ${i === active ? 'opacity-100' : 'lg:opacity-45'}`}
              >
                <div className="grid gap-6 sm:grid-cols-[1fr_14rem] sm:gap-10">
                  <div>
                    <p className="text-[0.98rem] text-saffron">{s.days}</p>
                    <h3 className="mt-2 text-title">{s.title}</h3>
                    <p className="mt-3 max-w-lg text-haze">{s.text}</p>
                    {s.nights > 0 && (
                      <p className="mt-4 text-[0.95rem] text-paper/70">
                        {s.nights} {s.nights === 1 ? 'night' : 'nights'} in {places[s.place].label}
                      </p>
                    )}
                  </div>
                  {s.nights > 0 && places[s.place].photo && (
                    <Photo src={places[s.place].photo.src} alt={places[s.place].photo.alt} tint="#143536" ratio="4 / 3" sizes="(min-width: 640px) 14rem, 100vw" />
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
