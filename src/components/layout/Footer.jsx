import { Link } from 'react-router-dom'
import Logo from '@/components/ui/Logo'
import { legalLinks, navLinks, site } from '@/data/site'
import { packages } from '@/data/packages'
import { whatsappLink } from '@/lib/whatsapp'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-night-2 text-haze">
      <div className="wrap border-b border-paper/10 pt-24 pb-16 text-center">
        <p className="font-display text-[clamp(4rem,2rem+9vw,11rem)] leading-[0.85] tracking-[-0.02em] text-paper">Ayubowan</p>
        <p className="mx-auto mt-6 max-w-md">
          It means “may you live long”. It’s how Sri Lankans say hello, and how we’ll see you off at the airport.
        </p>
      </div>
      <div className="wrap grid gap-14 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="h-14 text-paper" />
          <p className="mt-8 max-w-sm text-[1.05rem]">
            Private, tailor-made journeys around Sri Lanka, planned by a small team who live here.
          </p>
        </div>

        <nav aria-label="Journeys" className="md:col-span-3">
          <h2 className="text-[0.95rem] font-sans font-semibold text-paper">Journeys</h2>
          <ul className="mt-4 space-y-2.5">
            {packages.map((p) => (
              <li key={p.slug}>
                <Link to={`/packages/${p.slug}`} className="transition-colors hover:text-paper">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="text-[0.95rem] font-sans font-semibold text-paper">Soul Travel</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="text-[0.95rem] font-sans font-semibold text-paper">Contact</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="transition-colors hover:text-paper">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-paper">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-paper">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.9rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}
          </p>
          <ul className="flex gap-6">
            {legalLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
