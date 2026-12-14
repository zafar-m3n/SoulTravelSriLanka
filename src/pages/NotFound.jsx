import { Link } from 'react-router-dom'
import Seo from '@/components/ui/Seo'
import SriLankaMap from '@/components/map/SriLankaMap'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex />
      <section className="wrap grid items-center gap-12 pt-12 pb-28 md:grid-cols-2">
        <div>
          <h1 className="text-headline">This page isn’t on the map</h1>
          <p className="mt-6 max-w-md text-lede text-ink-soft">The link may be old, or the address mistyped. Try the journeys, or head back to the start.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/packages" className="btn-primary bg-night! text-paper! hover:bg-canopy!">
              See the journeys
            </Link>
            <Link to="/" className="btn-ghost-dark">
              Back to home
            </Link>
          </div>
        </div>
        <SriLankaMap variant="light" className="mx-auto h-[28rem] w-auto opacity-70" title="Map of Sri Lanka" />
      </section>
    </>
  )
}
