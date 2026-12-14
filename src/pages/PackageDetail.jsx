import { Link, useParams } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import CinemaHero from '@/components/sections/CinemaHero'
import RouteStory from '@/components/sections/RouteStory'
import Inclusions from '@/components/sections/Inclusions'
import PlanSection from '@/components/sections/PlanSection'
import { formatPrice, getPackage, packages, totalNights } from '@/data/packages'
import NotFound from '@/pages/NotFound'

export default function PackageDetail() {
  const { slug } = useParams()
  const pkg = getPackage(slug)
  if (!pkg) return <NotFound />

  const others = packages.filter((p) => p.slug !== pkg.slug)
  const facts = [
    { term: 'Length', value: `${pkg.days} days, ${totalNights(pkg)} nights` },
    { term: 'Price', value: `From ${formatPrice(pkg.priceFrom)} per person, based on two travellers sharing` },
    { term: 'Good for', value: pkg.bestFor },
    { term: 'Travel', value: 'Private car and driver throughout' },
  ]

  return (
    <>
      <Seo title={`${pkg.name}: ${pkg.days}-day Sri Lanka journey`} description={`${pkg.tagline} A ${pkg.days}-day private journey with your own driver, from ${formatPrice(pkg.priceFrom)} per person.`} />

      <CinemaHero key={pkg.slug} lines={[pkg.name]} image={pkg.image}>
        <dl className="flex flex-wrap gap-x-12 gap-y-4">
          <div>
            <dt className="text-[0.95rem] text-paper/65">Length</dt>
            <dd className="text-[1.5rem]">{pkg.days} days</dd>
          </div>
          <div>
            <dt className="text-[0.95rem] text-paper/65">From</dt>
            <dd className="text-[1.5rem] tabular-nums">
              {formatPrice(pkg.priceFrom)} <span className="text-[1rem] text-paper/65">per person</span>
            </dd>
          </div>
        </dl>
      </CinemaHero>

      <section aria-label="Overview" className="py-24 sm:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[clamp(1.5rem,1.1rem+1.6vw,2.4rem)] leading-[1.25] font-light tracking-[-0.015em]">{pkg.intro}</p>
            <a href="#plan" className="btn-primary mt-12 bg-night! text-paper! hover:bg-canopy!">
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

      <section aria-labelledby="others-title" className="py-24 sm:py-28">
        <div className="wrap">
          <h2 id="others-title" className="text-title">
            Other journeys
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden border-y border-ink/10 md:grid-cols-3 md:border-y-0">
            {others.map((p) => (
              <li key={p.slug} className="border-b border-ink/10 md:border-b-0 md:border-l md:first:border-l-0">
                <Link to={`/packages/${p.slug}`} className="group flex h-full items-end justify-between gap-6 py-6 md:px-8 md:py-4 md:first:pl-0">
                  <span>
                    <span className="block text-[3rem] leading-none font-extralight tracking-[-0.04em] text-brand tabular-nums">{p.days}</span>
                    <span className="mt-3 block text-[1.2rem]">{p.name}</span>
                    <span className="block text-ink-soft">From {formatPrice(p.priceFrom)}</span>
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
