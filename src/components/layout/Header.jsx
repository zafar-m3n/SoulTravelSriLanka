import { NavLink } from 'react-router-dom'
import Logo from '@/components/ui/Logo'
import { navLinks } from '@/data/site'

/* Structural header only; styled during the homepage design pass. */
export default function Header() {
  return (
    <header className="border-b border-ink-900/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />
        <nav aria-label="Main">
          <ul className="flex gap-6 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'text-clay-600' : 'hover:text-clay-600')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
