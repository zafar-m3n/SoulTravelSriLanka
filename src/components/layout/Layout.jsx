import { Outlet, useLocation } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/layout/ScrollToTop'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

// Pages that open on a dark section: the header sits over it.
const overlayPaths = [/^\/$/, /^\/packages(\/[^/]+)?$/, /^\/about$/, /^\/contact$/]

export default function Layout() {
  const { pathname } = useLocation()
  const overlay = overlayPaths.some((re) => re.test(pathname))

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-saffron focus:px-5 focus:py-2 focus:text-night"
      >
        Skip to content
      </a>
      <Header overlay={overlay} />
      <main id="main" className={`flex-1 ${overlay ? '' : 'pt-16'}`}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
