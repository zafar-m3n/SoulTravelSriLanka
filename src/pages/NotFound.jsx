import { Link } from 'react-router-dom'
import Seo from '@/components/ui/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex />
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl">This path isn't on the map</h1>
        <Link to="/" className="mt-6 inline-block underline hover:text-clay-600">
          Back to home
        </Link>
      </section>
    </>
  )
}
