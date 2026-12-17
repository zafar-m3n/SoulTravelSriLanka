import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from '@/components/ui/Photo'
import Icon from '@/components/ui/Icon'
import { formatPrice, packagesIn, seasons } from '@/data/packages'
import { places } from '@/data/places'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

const stopsOf = (p) => p.route.filter((s) => s.nights > 0).map((s) => places[s.place].label)

function Details({ p, headingLevel: H = 'h3' }) {
  return (
    <>
      <p className="font-display text-[clamp(5rem,3rem+6vw,9rem)] leading-[0.8] text-saffron tabular-nums">
        {p.days}
        <span className="ml-3 align-top font-sans text-[1rem] leading-none text-haze">days</span>
      </p>
      <H className="mt-6 text-title">{p.name}</H>
      <p className="mt-3 max-w-md text-haze">{p.tagline}</p>
      <p className="mt-5 max-w-md text-[0.95rem] text-paper/80">{stopsOf(p).join(', ')}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link to={`/packages/${p.slug}`} className="btn-primary">
          Explore this journey
        </Link>
        <p className="text-paper/80">
          From <span className="text-[1.25rem] text-paper tabular-nums">{formatPrice(p.priceFrom)}</span> per person{p.priceBasis && `, ${p.priceBasis}`}
        </p>
      </div>
    </>
  )
}

/**
 * The journeys of one season. On large screens with motion allowed, the
 * block pins and scrolling turns a 3D coverflow of the journey photos, with
 * the details of the front journey beside it. Elsewhere it is a plain list.
 */
function Coverflow({ packages }) {
  const root = useRef(null)
  const stage = useRef(null)
  const trigger = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('[data-card]', root.current)
        const last = cards.length - 1
        let current = 0
        const place = (progress) => {
          const pos = progress * last
          cards.forEach((card, i) => {
            const d = i - pos
            const ad = Math.abs(d)
            const turn = gsap.utils.clamp(-1.4, 1.4, d)
            card.style.transform = `translateX(${d * 58}%) translateZ(${-ad * 280}px) rotateY(${-turn * 36}deg)`
            card.style.opacity = String(Math.max(0, 1 - ad * 0.38))
            card.style.zIndex = String(100 - Math.round(ad * 10))
          })
          const next = Math.round(pos)
          if (next !== current) {
            current = next
            setActive(next)
          }
        }
        place(0)
        trigger.current = ScrollTrigger.create({
          trigger: stage.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.2}`,
          pin: true,
          scrub: 0.6,
          snap: { snapTo: 1 / last, duration: { min: 0.2, max: 0.6 }, ease: 'power2.inOut' },
          onUpdate: (self) => place(self.progress),
        })
        return () => {
          trigger.current = null
        }
      })
    },
    { scope: root },
  )

  // Keyboard and pointer: jump the scroll to a journey
  const goTo = (i) => {
    const st = trigger.current
    if (!st) return
    const y = st.start + ((st.end - st.start) * i) / (packages.length - 1)
    window.scrollTo({ top: y + 2, behavior: 'smooth' })
  }

  return (
    <div ref={root}>

      {/* 3D coverflow: large screens with motion */}
      <div ref={stage} className="hidden h-svh items-center lg:motion-safe:flex">
        <div className="wrap grid w-full grid-cols-12 items-center gap-10">
          <div className="relative col-span-5 min-h-[30rem]">
            {packages.map((p, i) => (
              <div
                key={p.slug}
                aria-hidden={i !== active}
                inert={i !== active}
                className={`absolute inset-0 flex flex-col justify-center transition-[opacity,translate] duration-500 ease-[var(--ease-out-soft)] ${
                  i === active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
                }`}
              >
                <Details p={p} />
              </div>
            ))}
          </div>

          <div className="col-span-7">
            <div aria-hidden="true" className="relative mx-auto aspect-[4/5] w-[min(28vw,26rem)] [perspective:1600px]">
              <div className="absolute inset-0 [transform-style:preserve-3d]">
                {packages.map((p) => (
                  <div key={p.slug} data-card className="absolute inset-0 overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgb(20_6_3/0.8)] will-change-transform [backface-visibility:hidden]">
                    <Photo fill src={p.image.src} alt="" tint={p.image.tint} sizes="28vw" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgb(31_12_8/0.85),transparent)]" />
                    <p className="absolute bottom-4 left-5 font-display text-[3.5rem] leading-none text-paper">{p.days}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 flex justify-center gap-2" role="group" aria-label="Choose a journey">
              {packages.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? 'true' : undefined}
                  className={`min-w-24 rounded-full px-4 py-2 text-[0.95rem] transition-colors ${
                    i === active ? 'bg-paper text-night' : 'text-haze ring-1 ring-paper/20 ring-inset hover:text-paper'
                  }`}
                >
                  {p.days} days
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Plain list: small screens, or reduced motion */}
      <ul className="wrap mt-16 space-y-20 pb-24 sm:pb-32 lg:motion-safe:hidden">
        {packages.map((p) => (
          <li key={p.slug} className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
            <Link to={`/packages/${p.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-[1.5rem]">
              <Photo src={p.image.src} alt="" tint={p.image.tint} ratio="4 / 3" sizes="(min-width: 768px) 50vw, 100vw" />
            </Link>
            <div>
              <Details p={p} />
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden pb-24 text-center lg:motion-safe:block">
        <Link to="/packages" className="link inline-flex items-center gap-2 text-haze hover:text-paper">
          Compare all six journeys
          <Icon name="arrow-right-light" className="size-4" />
        </Link>
      </div>
    </div>
  )
}

/* The journeys section on the home page: a season switch over the coverflow. */
export default function JourneyCoverflow() {
  const [season, setSeason] = useState(seasons[0].id)

  return (
    <section aria-labelledby="journeys-title" className="bg-night text-paper">
      <div className="wrap pt-24 text-center sm:pt-32">
        <h2 id="journeys-title" className="text-headline">
          Six ways to explore the island
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lede text-haze">
          Pick your season. Each journey is a starting point we shape to your dates, pace and interests.
        </p>
        <div className="mt-10 inline-flex rounded-full p-1 ring-1 ring-paper/20 ring-inset" role="group" aria-label="Choose a season">
          {seasons.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSeason(s.id)}
              aria-pressed={season === s.id}
              className={`rounded-full px-5 py-2 font-sans text-[0.95rem] transition-colors ${season === s.id ? 'bg-paper text-night' : 'text-haze hover:text-paper'}`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <Coverflow key={season} packages={packagesIn(season)} />
    </section>
  )
}
