import Icon from '@/components/ui/Icon'
import { inclusions } from '@/data/packages'

/* What every journey includes. Plain columns, not cards. */
export default function Inclusions({ title = 'In every journey', tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <section aria-labelledby="incl-title" className={`py-24 sm:py-28 ${dark ? 'bg-night text-paper' : 'bg-mist'}`}>
      <div className="wrap">
        <h2 id="incl-title" className="text-headline">
          {title}
        </h2>
        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {inclusions.map((item) => (
            <li key={item.title} className={`border-t pt-6 ${dark ? 'border-paper/20' : 'border-ink/15'}`}>
              <Icon name={item.icon} className={`size-9 ${dark ? 'text-saffron' : 'text-brand'}`} />
              <h3 className="mt-5 text-[1.35rem] font-normal">{item.title}</h3>
              <p className={`mt-2 ${dark ? 'text-haze' : 'text-ink-soft'}`}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
