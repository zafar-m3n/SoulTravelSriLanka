import Icon from '@/components/ui/Icon'
import { googleReviewsUrl, reviews } from '@/data/reviews'

/* One review at full voice, then a handful more in a loose two-column rhythm. */
export default function Reviews() {
  const [lead, ...rest] = reviews
  const others = rest.slice(1) // the second Nupur excerpt is skipped here to avoid repeating a name

  return (
    <section aria-labelledby="reviews-title" className="bg-paper py-24 sm:py-32">
      <div className="wrap">
        <h2 id="reviews-title" className="sr-only">
          What travellers say
        </h2>

        <figure className="mx-auto max-w-5xl text-center">
          <Icon name="quotes-fill" className="mx-auto size-12 text-brand" />
          <blockquote className="mt-6 font-serif text-[clamp(2rem,1.2rem+3vw,4rem)] leading-[1.12] tracking-[-0.01em] italic">
            {lead.quote}
          </blockquote>
          <figcaption className="mt-8 text-ink-soft">
            <span className="text-ink">{lead.name}</span>
            {lead.trip && `, ${lead.trip.toLowerCase()}`}
          </figcaption>
        </figure>

        <div className="mt-24 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {others.map((r, i) => (
            <figure key={r.quote} className={i % 2 === 1 ? 'md:mt-20' : ''}>
              <blockquote className="max-w-xl font-serif text-[1.5rem] leading-[1.35] italic">“{r.quote}”</blockquote>
              <figcaption className="mt-4 text-[0.95rem] text-ink-soft">
                <span className="text-ink">{r.name}</span>
                {r.trip && `, ${r.trip.toLowerCase()}`}
                {r.translated && <span>. Translated from {r.translated}</span>}
              </figcaption>
            </figure>
          ))}
        </div>

        <a href={googleReviewsUrl} target="_blank" rel="noreferrer" className="link mt-20 inline-flex items-center gap-2 text-[1.05rem] text-brand">
          Read all our reviews on Google
          <Icon name="arrow-up-right-light" className="size-4" />
        </a>
      </div>
    </section>
  )
}
