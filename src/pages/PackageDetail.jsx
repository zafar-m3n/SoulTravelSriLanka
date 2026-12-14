import { useParams } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import { formatPrice, getPackage } from '@/data/packages'
import NotFound from './NotFound'

export default function PackageDetail() {
  const { slug } = useParams()
  const pkg = getPackage(slug)
  if (!pkg) return <NotFound />

  return (
    <>
      <Seo title={`${pkg.name}: ${pkg.days}-day Sri Lanka journey`} />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="font-display text-4xl">{pkg.name}</h1>
        <p className="mt-2 text-ink-600">
          {pkg.days} days · from {formatPrice(pkg.priceFrom)} per person
        </p>
      </section>
    </>
  )
}
