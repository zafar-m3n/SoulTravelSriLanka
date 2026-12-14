import { Link } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import Photo from '@/components/ui/Photo'
import CinemaHero from '@/components/sections/CinemaHero'
import JourneyList from '@/components/sections/JourneyList'
import SeasonExplorer from '@/components/sections/SeasonExplorer'
import Reviews from '@/components/sections/Reviews'
import PlanSection from '@/components/sections/PlanSection'

const steps = [
  { title: 'Tell us your dates', text: 'Send a few details through the form below or on WhatsApp. It takes two minutes.' },
  { title: 'Get a route and a price', text: 'We send a day-by-day itinerary with hotels and a clear quote. Free, with no obligation.' },
  { title: 'Shape it together', text: 'Swap a hotel, add a safari, slow the pace down. We adjust until it feels right.' },
  { title: 'Travel with us on call', text: 'Your driver meets you at the airport, and we check in every day until you fly home.' },
]

export default function Home() {
  return (
    <>
      <Seo />

      <CinemaHero
        size="full"
        lines={['Sri Lanka,', 'from the inside']}
        image={{ src: 'home-hero', label: 'A blue train crossing the Nine Arch Bridge through the forest near Ella', tint: '#2e5247' }}
        caption="Nine Arch Bridge, Ella"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-lede text-paper/85">
            Private journeys with your own driver, small hotels we know well, and a team on WhatsApp every day you’re here.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#plan" className="btn-primary">
              Plan my trip
            </a>
            <Link to="/packages" className="btn-ghost-light">
              See the journeys
            </Link>
          </div>
        </div>
      </CinemaHero>

      {/* Who we are, briefly */}
      <section aria-labelledby="intro-title" className="py-24 sm:py-36">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="intro-title" className="text-headline max-w-[16ch]">
              Every trip starts with a conversation, not a brochure
            </h2>
            <div className="mt-10 grid max-w-3xl gap-6 text-[1.1rem] text-ink-soft sm:grid-cols-2">
              <p>
                We’re a small team based in Sri Lanka. We plan each journey around the person taking it: how fast you like to move, what you want to feel, who you’re travelling with, and when you’re coming.
              </p>
              <p>
                Then we stay close. Your driver becomes your guide to roadside food and quiet viewpoints, and we’re a message away for every day of your trip.
              </p>
            </div>
            <Link to="/about" className="link mt-10 inline-block text-[1.05rem] text-brand">
              How Soul Travel started
            </Link>
          </div>

          <div className="relative lg:col-span-5">
            <Photo src="home-tea-stall" alt="Tea being brewed at a roadside stall" tint="#6b5a3e" ratio="4 / 5" sizes="(min-width: 1024px) 40vw, 100vw" className="rounded-[2px]" />
            <div className="absolute -bottom-10 -left-6 hidden w-1/2 border-8 border-paper sm:block lg:-left-16">
              <Photo src="home-tea-hands" alt="" tint="#4b6b3c" ratio="1 / 1" sizes="(min-width: 640px) 20vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Journeys */}
      <section aria-labelledby="journeys-title" className="bg-night py-24 text-paper sm:py-32">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="journeys-title" className="text-headline max-w-[14ch]">
              Four ways to see the island
            </h2>
            <p className="max-w-md text-haze">
              Think of these as starting points. We reshape every route around your dates, your pace and what you love.
            </p>
          </div>
          <div className="mt-16">
            <JourneyList />
          </div>
        </div>
      </section>

      {/* How planning works: a real sequence, so it's numbered */}
      <section aria-labelledby="how-title" className="py-24 sm:py-32">
        <div className="wrap">
          <h2 id="how-title" className="text-headline">
            How planning works
          </h2>
          <ol className="mt-16 grid gap-y-12 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative md:pr-10">
                <div className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-night text-[1.05rem] text-paper tabular-nums">{i + 1}</span>
                  {i < steps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/15 md:block" />}
                </div>
                <h3 className="mt-6 text-[1.35rem] font-normal">{s.title}</h3>
                <p className="mt-2 max-w-xs text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SeasonExplorer />

      <Reviews />

      <PlanSection />
    </>
  )
}
