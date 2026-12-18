import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import Photo from '@/components/ui/Photo'
import PlanSection from '@/components/sections/PlanSection'
import { site } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'

const linkClass = 'link inline text-brand'

function Detail({ icon, label, children }) {
  return (
    <div className="grid grid-cols-[1.5rem_1fr] gap-x-4 border-t border-ink/15 py-7">
      <dt className="contents">
        <Icon name={icon} className="mt-1 size-6 text-lacquer" />
        <span className="font-display text-[1.3rem] font-semibold">{label}</span>
      </dt>
      <dd className="col-start-2 mt-2 space-y-1.5 text-[1.15rem] text-ink-soft">{children}</dd>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <Seo title="Contact us" description="Message, call or email Soul Travel Sri Lanka. Phone numbers, email addresses and our office in Kalubowila, Colombo." />

      <section className="bg-night pt-36 pb-16 text-paper sm:pt-44 sm:pb-20">
        <div className="wrap">
          <h1 className="text-display">Say hello</h1>
          <p className="mt-6 max-w-xl text-lede text-haze">Ask us anything about Sri Lanka, or about a trip you’ve already booked.</p>
        </div>
      </section>

      <section aria-label="Contact details" className="py-16 sm:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
          <dl className="border-b border-ink/15 lg:col-span-6">
            <Detail icon="whatsapp-logo-light" label="WhatsApp">
              <p>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className={linkClass}>
                  {site.phone}
                </a>
              </p>
            </Detail>
            <Detail icon="phone-light" label="Phone">
              <p>
                <a href={`tel:${site.phone2Tel}`} className={linkClass}>
                  {site.phone2}
                </a>
              </p>
            </Detail>
            <Detail icon="envelope-simple-light" label="Email">
              {[site.email, site.email2].map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`} className={linkClass}>
                    {/* a long address wraps at the @ on narrow phones */}
                    {email.split('@')[0]}
                    <wbr />@{email.split('@')[1]}
                  </a>
                </p>
              ))}
            </Detail>
            <Detail icon="map-pin-light" label="Office">
              <address className="not-italic">
                {[site.legalName, ...site.address].map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </Detail>
          </dl>
          <div className="lg:col-span-5 lg:col-start-8">
            <Photo src="home-tea-hands" alt="Hands holding freshly picked tea leaves" tint="#4a5a3a" ratio="4 / 5" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <PlanSection title="Make this journey yours" showContact={false} />
    </>
  )
}
