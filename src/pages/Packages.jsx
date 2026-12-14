import { Link } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import { formatPrice, packages } from '@/data/packages'

export default function Packages() {
  return (
    <>
      <Seo title="Packages" description="Tailor-made Sri Lanka journeys of 7, 10, 12 and 14 days." />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="font-display text-4xl">Packages</h1>
        <ul className="mt-6 space-y-2">
          {packages.map((p) => (
            <li key={p.slug}>
              <Link to={`/packages/${p.slug}`} className="underline hover:text-clay-600">
                {p.name}: {p.days} days, from {formatPrice(p.priceFrom)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
