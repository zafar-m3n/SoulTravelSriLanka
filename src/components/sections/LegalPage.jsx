import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import Seo from '@/components/ui/Seo'
import { legalLinks, site } from '@/data/site'

/**
 * Shared layout for the legal pages.
 * A dark title band with a switch between the two documents, then numbered sections with a contents list that
 * follows your place on the page, and a way to ask us a question at the end.
 *
 * - `sections`: [{ id, title, content }]
 */
export default function LegalPage({ title, description, updated, intro, sections }) {
  const active = useActiveSection(sections.map((s) => s.id))

  return (
    <>
      <Seo title={title} description={description} />

      <header className="bg-night pt-14 pb-16 text-paper sm:pt-20 sm:pb-20">
        <div className="wrap">
          <nav aria-label="Legal pages" className="inline-flex rounded-full bg-paper/8 p-1 font-sans text-[0.95rem] font-semibold">
            {legalLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 transition-colors ${isActive ? 'bg-saffron text-ink' : 'text-paper/75 hover:text-paper'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <h1 className="mt-10 text-[clamp(3rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.04em]">{title}</h1>
          <p className="mt-6 max-w-[52ch] text-lede text-haze">{intro}</p>
          <p className="mt-6 font-sans text-[0.95rem] text-paper/60">Last updated {updated}</p>
        </div>
      </header>

      <div className="wrap">

        <div className="grid grid-cols-1 gap-12 pt-16 pb-28 sm:pt-24 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4 xl:col-span-3">
            <Contents sections={sections} active={active} />
          </aside>

          <div className="lg:col-span-8 xl:col-span-8 xl:col-start-5">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28 border-t border-ink/10 py-12 first:border-t-0 first:pt-0">
                <div className="grid gap-x-8 gap-y-4 sm:grid-cols-[4.5rem_1fr]">
                  <span aria-hidden="true" className="font-display text-[2.6rem] leading-none font-semibold tracking-[-0.04em] text-lacquer/80 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 id={`${s.id}-title`} className="text-title text-ink">
                      {s.title}
                    </h2>
                    <div className="prose-legal mt-5 max-w-[64ch]">{s.content}</div>
                  </div>
                </div>
              </section>
            ))}

            <aside className="mt-8 rounded-[1.75rem] bg-night p-7 text-paper sm:p-10">
              <h2 className="text-title">Questions about this page?</h2>
              <p className="mt-3 max-w-[48ch] text-haze">Ask us in plain words and we’ll answer the same way, usually the same day.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="btn-primary">
                  <Icon name="whatsapp-logo" className="size-5" />
                  Message us on WhatsApp
                </a>
                <a href={`mailto:${site.email}`} className="btn-ghost-light">
                  <Icon name="envelope-simple-light" className="size-5" />
                  <span className="sm:hidden">Email us</span>
                  <span className="hidden sm:inline">{site.email}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}

/* The contents list: a fold-out on small screens, a sticky list beside the text on large ones. */
function Contents({ sections, active }) {
  const list = (
    <ol className="space-y-1 font-sans text-[0.95rem]">
      {sections.map((s, i) => {
        const on = s.id === active
        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={on ? 'location' : undefined}
              className={`flex gap-3 rounded-xl px-3 py-2 transition-colors ${on ? 'bg-mist font-semibold text-ink' : 'text-ink-soft hover:bg-mist/60 hover:text-ink'}`}
            >
              <span className={`w-6 shrink-0 tabular-nums ${on ? 'text-lacquer' : 'text-ink-soft/70'}`}>{i + 1}</span>
              {s.title}
            </a>
          </li>
        )
      })}
    </ol>
  )

  return (
    <>
      <details className="group rounded-2xl bg-mist/70 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-sans font-semibold text-ink [&::-webkit-details-marker]:hidden">
          On this page
          <Icon name="caret-down-light" className="size-5 transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-2 pb-3">{list}</div>
      </details>
      <nav aria-label="On this page" className="sticky top-24 hidden lg:block">
        <p className="mb-4 px-3 font-sans text-[0.95rem] font-semibold text-ink">On this page</p>
        {list}
      </nav>
    </>
  )
}

/* Which section the reader is in: the last one whose heading has passed the upper third of the screen. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join(',')

  useEffect(() => {
    const els = key.split(',').map((id) => document.getElementById(id)).filter(Boolean)
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.33
      let current = els[0]?.id
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [key])

  return active
}
