import QuoteForm from '@/components/form/QuoteForm'
import Icon from '@/components/ui/Icon'
import { site } from '@/data/site'

const contactLink = 'break-all text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper'

/* The quote request, used at the end of every main page: a heading and the form. */
export default function PlanSection({ defaultPackage, title = 'Tell us when you’re coming' }) {
  return (
    <section id="plan" aria-labelledby="plan-title" className="relative scroll-mt-0 bg-night py-24 text-paper sm:py-32">
      <div className="wrap max-w-3xl!">
        <h2 id="plan-title" className="text-center text-headline">
          {title}
        </h2>
        <div className="mt-14">
          <QuoteForm defaultPackage={defaultPackage} />
        </div>
        <div className="mt-12 space-y-2 border-t border-paper/10 pt-8 text-center text-haze">
          <p>
            Rather write?{' '}
            <a href={`mailto:${site.email}`} className={contactLink}>
              {site.email}
            </a>{' '}
            or{' '}
            <a href={`mailto:${site.email2}`} className={contactLink}>
              {site.email2}
            </a>
          </p>
          <p>
            Or call us on{' '}
            <a href={`tel:${site.phone2Tel}`} className={`${contactLink} whitespace-nowrap`}>
              {site.phone2}
            </a>
          </p>
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="group mx-auto mt-6! flex w-fit items-start gap-2 text-paper transition-colors"
          >
            <Icon name="map-pin-light" className="mt-0.5 size-5 shrink-0 text-saffron" />
            <span className="underline decoration-paper/30 underline-offset-4 group-hover:decoration-paper">
              {site.address.join(', ')}
            </span>
          </a>
          <div className="mt-6! overflow-hidden rounded-2xl border border-paper/10">
            <iframe
              title={`Map showing ${site.address.join(', ')}`}
              src={site.mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="block aspect-[4/3] w-full border-0 sm:aspect-[21/9]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
