import { Link, Navigate, useParams } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import TitleHero from '@/components/sections/TitleHero'
import RouteStory from '@/components/sections/RouteStory'
import Inclusions from '@/components/sections/Inclusions'
import PlanSection from '@/components/sections/PlanSection'
import { bookingTerms, formatPrice, getPackage, getSeason, legacySlugs, packages, totalNights } from '@/data/packages'
import NotFound from '@/pages/NotFound'

export default function PackageDetail() {
  const { slug } = useParams()
  const pkg = getPackage(slug)
  if (!pkg) {
    if (slug in legacySlugs) return <Navigate to={legacySlugs[slug] ? `/packages/${legacySlugs[slug]}` : '/packages'} replace />
    return <NotFound />
  }

  const season = getSeason(pkg.season)
  const basis = pkg.priceBasis ?? 'based on two travellers sharing'
  // The other lengths in this season, then the same length in the other season
  const others = [
    ...packages.filter((p) => p.season === pkg.season && p.slug !== pkg.slug),
    packages.find((p) => p.season !== pkg.season && p.days === pkg.days),
  ].filter(Boolean)
  const included = [...new Set(pkg.route.flatMap((s) => s.included ?? []))]

  const facts = [
    { term: 'Length', value: `${pkg.days} days, ${totalNights(pkg)} nights` },
    { term: 'Season', value: season.name },
    { term: 'Price', value: `From ${formatPrice(pkg.priceFrom)} per person, ${basis}` },
    { term: 'Good for', value: pkg.bestFor },
  ]

  return (
    <>
      <Seo
        title={`${pkg.name}: ${pkg.days}-day Sri Lanka journey, ${season.name}`}
        description={`${pkg.tagline} A ${pkg.days}-day private journey with your own driver, from ${formatPrice(pkg.priceFrom)} per person.`}
      />

      <TitleHero key={pkg.slug} lines={[pkg.name]} image={pkg.image}>
        <dl className="flex flex-wrap justify-center gap-x-14 gap-y-4">
          <div>
            <dt className="text-[0.95rem] text-paper/65">Length</dt>
            <dd className="font-display text-[2rem]">{pkg.days} days</dd>
          </div>
          <div>
            <dt className="text-[0.95rem] text-paper/65">Season</dt>
            <dd className="font-display text-[2rem]">{season.short}</dd>
          </div>
          <div>
            <dt className="text-[0.95rem] text-paper/65">From</dt>
            <dd className="font-display text-[2rem] tabular-nums">
              {formatPrice(pkg.priceFrom)} <span className="text-[1rem] text-paper/65">per person</span>
            </dd>
          </div>
        </dl>
      </TitleHero>

      <section aria-label="Overview" className="py-24 sm:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-serif text-[clamp(1.6rem,1.15rem+1.6vw,2.5rem)] leading-[1.25]">{pkg.intro}</p>
            <a href="#plan" className="btn-solid mt-12">
              Ask about this journey
            </a>
          </div>
          <dl className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-4 lg:col-start-9 lg:self-start">
            {facts.map((f) => (
              <div key={f.term} className="grid grid-cols-[6rem_1fr] gap-4 py-5">
                <dt className="text-ink-soft">{f.term}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RouteStory key={`route-${pkg.slug}`} pkg={pkg} />

      <Inclusions title="Included in this journey" />

      <section aria-labelledby="details-title" className="py-24 sm:py-28">
        <div className="wrap">
          <h2 id="details-title" className="text-headline">
            The details
          </h2>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            <div className="border-t border-ink/15 pt-6">
              <h3 className="text-[1.35rem] font-normal">Experiences included</h3>
              <ul className="mt-4 space-y-2 text-ink-soft">
                {included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon name="check-light" className="mt-1.5 size-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-ink/15 pt-6">
              <h3 className="text-[1.35rem] font-normal">Not included</h3>
              <ul className="mt-4 space-y-2 text-ink-soft">
                {bookingTerms.notIncluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-ink/15 pt-6">
              <h3 className="text-[1.35rem] font-normal">Booking and payment</h3>
              <ul className="mt-4 space-y-2 text-ink-soft">
                {bookingTerms.payment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to="/terms" className="link mt-5 inline-block text-brand">
                Full terms
              </Link>
            </div>
          </div>
          <p className="mt-12 max-w-2xl text-[0.95rem] text-ink-soft">
            Hotels are subject to availability. If one is full, we’ll send you the details and photos of a similar one before you confirm.
          </p>
        </div>
      </section>

      <section aria-labelledby="others-title" className="bg-mist py-24 sm:py-28">
        <div className="wrap">
          <h2 id="others-title" className="text-title">
            Other journeys
          </h2>
          <ul className="mt-10 grid divide-y divide-ink/15 border-y border-ink/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {others.map((p) => (
              <li key={p.slug} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <Link to={`/packages/${p.slug}`} className="group flex h-full items-end justify-between gap-6 py-8">
                  <span>
                    <span className="block font-display text-[3.5rem] leading-none text-lacquer tabular-nums">{p.days}</span>
                    <span className="mt-3 block text-[1.2rem]">{p.name}</span>
                    <span className="block text-ink-soft">
                      {getSeason(p.season).name}, from {formatPrice(p.priceFrom)}
                    </span>
                  </span>
                  <Icon name="arrow-up-right-light" className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PlanSection key={`plan-${pkg.slug}`} defaultPackage={pkg.slug} title="Make this journey yours" />
    </>
  )
}
