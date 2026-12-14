import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import Photo from '@/components/ui/Photo'
import PostcardStack from '@/components/sections/PostcardStack'
import JourneyCoverflow from '@/components/sections/JourneyCoverflow'
import SeasonExplorer from '@/components/sections/SeasonExplorer'
import Reviews from '@/components/sections/Reviews'
import PlanSection from '@/components/sections/PlanSection'
import { places } from '@/data/places'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap'

const steps = [
  { title: 'Tell us your dates', text: 'Send a few details through the form below or on WhatsApp. It takes two minutes.' },
  { title: 'Get a route and a price', text: 'We send a day-by-day itinerary with hotels and a clear quote. Free, with no obligation.' },
  { title: 'Shape it together', text: 'Swap a hotel, add a safari, slow the pace down. We adjust until it feels right.' },
  { title: 'Travel with us on call', text: 'Your driver meets you at the airport, and we check in every day until you fly home.' },
]

const postcards = [
  { key: 'sigiriya', note: 'up by six' },
  { key: 'kandy', note: 'evening puja' },
  { key: 'yala', note: 'day 8, at last' },
  { key: 'galle', note: 'sunset on the walls' },
].map(({ key, note }) => ({ ...places[key].photo, label: places[key].label, note, tint: '#4a5a3a' }))

export default function Home() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('[data-line]', { yPercent: 105 }, { yPercent: 0, duration: 1.5, stagger: 0.18 }, 0.2)
        .fromTo('[data-fade]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' }, 0.9)

      gsap.fromTo('[data-hero-media]', { scale: 1.12 }, { scale: 1, duration: 2.6, ease: 'expo.out' })
      gsap.to('[data-hero-media]', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <Seo />

      {/* Opening: the Nine Arch Bridge, with postcards from the road */}
      <section data-hero className="relative flex min-h-svh flex-col overflow-hidden bg-[#141611] text-paper">
        <div data-hero-media className="absolute inset-0 will-change-transform">
          <Photo fill src="home-hero" alt="A blue train crossing the Nine Arch Bridge through the forest near Ella" tint="#2e5247" max={2400} priority />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(100deg,rgb(16_18_12/0.82)_0%,rgb(16_18_12/0.45)_45%,rgb(16_18_12/0.05)_75%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgb(16_18_12/0.6),transparent)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgb(16_18_12/0.55),transparent)]" />

        <div className="wrap relative grid flex-1 content-end items-end gap-14 pt-28 pb-16 lg:grid-cols-12 lg:content-center lg:items-center lg:py-28">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(3.1rem,min(7.4vw,12.5svh),9rem)] leading-[0.88] tracking-[-0.045em]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-line className="block">
                  Sri Lanka,
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-line className="block">
                  from the inside
                </span>
              </span>
            </h1>
            <p data-fade className="mt-6 max-w-lg text-lede text-paper/85 lg:mt-8">
              Private journeys with your own driver, small hotels we know well, and a team on WhatsApp every day you’re here.
            </p>
            <div data-fade className="mt-8 flex flex-wrap gap-3 lg:mt-10">
              <a href="#plan" className="btn-primary">
                Plan my trip
              </a>
              <Link to="/packages" className="btn-ghost-light">
                See the journeys
              </Link>
            </div>
          </div>

          <PostcardStack cards={postcards} className="w-[min(15rem,62vw)] justify-self-center lg:col-span-4 lg:col-start-8 lg:w-[min(18rem,20vw,34svh)]" />
        </div>

        <p data-fade className="absolute right-5 bottom-5 text-[0.85rem] text-paper/70 sm:right-8 lg:right-12">
          Nine Arch Bridge, Ella
        </p>
      </section>

      <section aria-labelledby="intro-title" className="bg-paper py-24 sm:py-36">
        <div className="wrap">
          <h2 id="intro-title" className="mx-auto max-w-[18ch] text-center text-headline">
            Every trip starts with a conversation, not a brochure
          </h2>
          <div className="mx-auto mt-16 grid max-w-6xl items-start gap-12 md:grid-cols-12">
            <div className="space-y-6 text-[1.1rem] text-ink-soft md:col-span-5">
              <p>
                We’re a small team based in Sri Lanka. We plan each journey around the person taking it: how fast you like to move, what you want to feel, who you’re travelling with, and when you’re coming.
              </p>
              <p>
                Then we stay close. Your driver becomes your guide to roadside food and quiet viewpoints, and we’re a message away for every day of your trip.
              </p>
              <Link to="/about" className="link inline-block text-brand">
                How Soul Travel started
              </Link>
            </div>
            <div className="grid grid-cols-5 gap-4 md:col-span-6 md:col-start-7">
              <div className="col-span-3">
                <Photo src="home-tea-stall" alt="Tea being brewed at a roadside stall" tint="#6b5a3e" ratio="3 / 4" sizes="(min-width: 768px) 28vw, 60vw" className="overflow-hidden rounded-[1.5rem]" />
              </div>
              <div className="col-span-2 mt-24">
                <Photo src="home-tea-hands" alt="" tint="#4b6b3c" ratio="3 / 4" sizes="(min-width: 768px) 18vw, 40vw" className="overflow-hidden rounded-[1.5rem]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <JourneyCoverflow />

      {/* How planning works: a real sequence, so it's numbered */}
      <section aria-labelledby="how-title" className="bg-paper py-24 sm:py-32">
        <div className="wrap">
          <h2 id="how-title" className="text-center text-headline">
            How planning works
          </h2>
          <ol className="mt-20 grid border-ink/15 md:grid-cols-4 md:border-l">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-ink/15 py-8 md:border-t-0 md:border-r md:px-8 md:py-2">
                <span className="font-display text-[4.5rem] leading-none text-lacquer tabular-nums">{i + 1}</span>
                <h3 className="mt-6 font-sans text-[1.2rem] font-semibold">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SeasonExplorer />

      <Reviews />

      <PlanSection />
    </div>
  )
}
