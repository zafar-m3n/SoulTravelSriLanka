import { Link } from 'react-router-dom'
import { legalLinks, site } from '@/data/site'

const year = new Date().getFullYear()

/* Structural footer only; styled during the homepage design pass. */
export default function Footer() {
  return (
    <footer className="border-t border-ink-900/10 text-sm text-ink-600">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8">
        <p>
          © {year} {site.legalName}
        </p>
        <ul className="flex gap-6">
          {legalLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="hover:text-clay-600">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
