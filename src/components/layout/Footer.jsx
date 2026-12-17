import { Link } from 'react-router-dom'
import { legalLinks, site } from '@/data/site'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-night-2 text-haze">
      <div className="wrap pt-24 pb-20 text-center">
        <p className="font-display text-[clamp(4rem,2rem+9vw,11rem)] leading-[0.85] tracking-[-0.02em] text-paper">Ayubowan</p>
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
