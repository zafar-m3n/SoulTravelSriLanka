import Seo from '@/components/ui/Seo'
import Photo from '@/components/ui/Photo'
import TitleHero from '@/components/sections/TitleHero'
import PlanSection from '@/components/sections/PlanSection'

const beliefs = [
  {
    title: 'Real over staged',
    text: 'We send you to the places we go ourselves: family-run kitchens, village temples, viewpoints with no ticket booth. Not shows put on for tourists.',
  },
  {
    title: 'Slow beats more',
    text: 'Fewer stops, longer stays. A route that leaves room for an extra swim or a long conversation is a better route.',
  },
  {
    title: 'Respect for the island',
    text: 'We choose operators who treat wildlife properly, hotels that employ locally, and drivers who are paid fairly.',
  },
  {
    title: 'Honest advice',
    text: 'If a safari is out of season or a beach is rough that month, we tell you, and suggest something better.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About us"
        description="Soul Travel began on a misty climb up Adam’s Peak. Meet the small Sri Lankan team behind our private, tailor-made journeys."
      />

      <TitleHero
        lines={['It started on', 'Adam’s Peak']}
        image={{ src: 'about-hero', label: 'Dawn over the ridges seen from Adam’s Peak', tint: '#3b4a6b' }}
        caption="Sri Pada, Adam’s Peak"
      />

      <section aria-label="Our story" className="py-24 sm:py-36">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:col-start-2">
            <p className="font-serif text-[clamp(1.8rem,1.2rem+2vw,2.8rem)] leading-[1.18] italic">
              Two strangers, from two different corners of the world, climbing the same mountain in the dark.
            </p>
            <div className="mt-10 space-y-6 text-[1.1rem] text-ink-soft">
              <p>
                Our founders met halfway up Adam’s Peak, on the pilgrims’ path, a few hours before sunrise. By the time the light came up over the hills they had been talking for an hour, mostly about why this island felt so much like home.
              </p>
              <p>
                It wasn’t any one sight. It was temple bells at dawn, tea with people they had only just met, the slow train through the hills, and how time seemed to move differently here.
              </p>
              <p>
                Soul Travel came out of that morning. The idea was simple: plan trips the way we’d want to travel ourselves, slowly and with real people, and help visitors feel Sri Lanka rather than just pass through it.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Photo src="about-trail" alt="Prayer flags along the trail up Adam’s Peak at first light" tint="#4a4b5c" ratio="3 / 4" sizes="(min-width: 1024px) 33vw, 100vw" />
          </div>
        </div>
      </section>

      <section aria-labelledby="beliefs-title" className="bg-night py-24 text-paper sm:py-32">
        <div className="wrap">
          <h2 id="beliefs-title" className="mx-auto max-w-[18ch] text-center text-headline">
            What we care about when we plan
          </h2>
          <dl className="mt-16 grid gap-x-16 md:grid-cols-2">
            {beliefs.map((b) => (
              <div key={b.title} className="border-t border-paper/15 py-10">
                <dt className="font-display text-title">{b.title}</dt>
                <dd className="mt-3 max-w-lg text-haze">{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="team-title" className="py-24 sm:py-32">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 id="team-title" className="text-headline lg:col-span-6">
              The people you’ll travel with
            </h2>
            <p className="text-lede text-ink-soft lg:col-span-5 lg:col-start-8">
              A small team in Sri Lanka plans your trip and stays on WhatsApp throughout. On the road, your driver is your guide, your translator and very often your favourite part of the trip.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <Photo src="about-map" alt="Planning a route over a paper map" tint="#5a4a36" ratio="4 / 3" sizes="(min-width: 640px) 58vw, 100vw" />
            </div>
            <div className="sm:col-span-5 sm:mt-24">
              <Photo src="about-road" alt="A car on a winding road through the tea estates" tint="#2f5c55" ratio="4 / 5" sizes="(min-width: 640px) 42vw, 100vw" />
            </div>
          </div>

          <figure className="mx-auto mt-24 max-w-3xl text-center">
            <blockquote className="font-serif text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-[1.32] italic">
              “I had Dileep (Dilee) as my driver, and boy was I lucky! Dilee is incredibly wise, has the best local knowledge and somehow always knows the perfect roadside stop to try something delicious.”
            </blockquote>
            <figcaption className="mt-4 text-[0.95rem] text-ink-soft">
              <span className="text-ink">Nupur S.</span>, solo trip
            </figcaption>
          </figure>
        </div>
      </section>

      <PlanSection title="Come and see it for yourself" />
    </>
  )
}
