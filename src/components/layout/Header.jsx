import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from '@/components/ui/Logo'
import Icon from '@/components/ui/Icon'
import { navLinks, site } from '@/data/site'
import { whatsappLink } from '@/lib/whatsapp'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

export default function Header({ overlay }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu on navigation (adjusting state during render, not in an effect)
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }

  // Menu open/close: the panel wipes down, links rise in after it
  useEffect(() => {
    const el = menuRef.current
    if (!el) return
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const reduce = prefersReducedMotion()
    if (open) {
      gsap.set(el, { display: 'flex' })
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: reduce ? 0 : 0.6, ease: 'power3.inOut' })
      gsap.fromTo(
        el.querySelectorAll('[data-menu-item]'),
        { yPercent: 110 },
        { yPercent: 0, duration: reduce ? 0 : 0.7, ease: 'power3.out', stagger: 0.06, delay: reduce ? 0 : 0.25 },
      )
      el.querySelector('a')?.focus()
    } else if (getComputedStyle(el).display !== 'none') {
      gsap.to(el, {
        clipPath: 'inset(0 0 100% 0)',
        duration: reduce ? 0 : 0.45,
        ease: 'power3.inOut',
        onComplete: () => gsap.set(el, { display: 'none' }),
      })
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Pages with a dark hero also end in the plan section; others link home to it.
  const planHref = overlay ? '#plan' : '/#plan'
  const solid = scrolled || !overlay
  
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 font-sans transition-[background-color,box-shadow,color] duration-500 ${
        solid && !open ? 'bg-night/92 text-paper shadow-[0_1px_0_rgb(242_235_219/0.1)] backdrop-blur-md' : 'text-paper'
      }`}
    >
      <div className={`wrap grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ${solid ? 'h-16' : 'h-24'}`}>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-4 text-[0.9rem] whitespace-nowrap lg:text-[0.95rem] lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative py-2 transition-opacity hover:opacity-100 ${isActive ? 'opacity-100' : 'opacity-70'} after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 ${isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Logo className={`relative z-10 col-start-1 justify-self-start text-paper transition-[height] duration-500 md:col-start-2 md:justify-self-center ${solid ? 'h-9' : 'h-11'}`} />

        <div className="col-start-3 flex items-center justify-end gap-6">
          <Link to={planHref} className="btn-ghost-light hidden px-5! py-2.5! md:inline-flex">
            Plan my trip
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="relative z-10 -mr-2 grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'x-light' : 'list-light'} className="size-7" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className="fixed inset-0 hidden flex-col justify-between gap-8 overflow-y-auto bg-night-2 px-5 pt-[min(8rem,14svh)] pb-[min(2.5rem,4svh)] text-paper sm:px-8 md:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {[...navLinks, { label: 'Plan my trip', to: planHref, plan: true }].map((link) => (
              <li key={link.to} className="overflow-hidden">
                <div data-menu-item>
                  {link.plan ? (
                    <Link to={link.to} onClick={() => setOpen(false)} className="block py-1 font-display text-[min(2.9rem,5.6svh)] leading-tight text-saffron">
                      {link.label}
                    </Link>
                  ) : (
                    <NavLink to={link.to} end={link.to === '/'} className={({ isActive }) => `block py-1 font-display text-[min(2.9rem,5.6svh)] leading-tight ${isActive ? 'text-paper' : 'text-paper/60'}`}>
                      {link.label}
                    </NavLink>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2 text-haze">
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-3">
            <Icon name="whatsapp-logo-light" className="size-5" /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3">
            <Icon name="envelope-simple-light" className="size-5" /> {site.email}
          </a>
          <a href={`tel:${site.phone2Tel}`} className="flex items-center gap-3">
            <Icon name="phone-light" className="size-5" /> {site.phone2}
          </a>
          <a href={`mailto:${site.email2}`} className="flex items-center gap-3">
            <Icon name="envelope-simple-light" className="size-5 shrink-0" />
            {/* long address: let it wrap at the @ on narrow phones */}
            <span>
              {site.email2.split('@')[0]}
              <wbr />@{site.email2.split('@')[1]}
            </span>
          </a>
          <p className="flex items-start gap-3">
            <Icon name="map-pin-light" className="mt-0.5 size-5 shrink-0" />
            <span>{site.address.join(', ')}</span>
          </p>
        </div>
      </div>
    </header>
  )
}
