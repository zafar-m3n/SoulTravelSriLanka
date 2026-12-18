import QuoteForm from '@/components/form/QuoteForm'
import Icon from '@/components/ui/Icon'
import { site } from '@/data/site'

const contactLink = 'break-all text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper'

/* The quote request, used at the end of every main page: a heading, the form
   and our contact details (off on the Contact page, which already lists them). */
export default function PlanSection({ defaultPackage, title = 'Tell us when you’re coming', showContact = true }) {
  return (
    <section id="plan" aria-labelledby="plan-title" className="relative scroll-mt-0 bg-night py-24 text-paper sm:py-32">
      <div className="wrap max-w-3xl!">
        <h2 id="plan-title" className="text-center text-headline">
          {title}
        </h2>
        <div className="mt-14">
          <QuoteForm defaultPackage={defaultPackage} />
        </div>
        {showContact && (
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
            <p className="mx-auto mt-6! flex w-fit items-start gap-2">
              <Icon name="map-pin-light" className="mt-0.5 size-5 shrink-0 text-saffron" />
              <span>{site.address.join(', ')}</span>
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
