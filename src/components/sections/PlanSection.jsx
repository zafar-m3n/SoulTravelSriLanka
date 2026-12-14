import QuoteForm from '@/components/form/QuoteForm'
import Icon from '@/components/ui/Icon'
import { site } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'

/* The quote request, used at the end of every main page. */
export default function PlanSection({ defaultPackage, title = 'Tell us when you’re coming' }) {
  return (
    <section id="plan" aria-labelledby="plan-title" className="relative scroll-mt-0 bg-night py-24 text-paper sm:py-32">
      <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="plan-title" className="text-headline">
            {title}
          </h2>
          <p className="mt-6 max-w-md text-lede text-haze">
            We’ll send you a day-by-day itinerary and a clear price on WhatsApp. It’s free, and you’re under no obligation.
          </p>
          <dl className="mt-12 space-y-5 text-[1rem]">
            <div>
              <dt className="text-haze">Rather just talk?</dt>
              <dd className="mt-1">
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-2 text-[1.15rem]">
                  <Icon name="whatsapp-logo-light" className="size-5" />
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-haze">Prefer email?</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="link text-[1.15rem]">
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <QuoteForm defaultPackage={defaultPackage} />
      </div>
    </section>
  )
}
