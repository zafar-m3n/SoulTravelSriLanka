import { useRef } from 'react'
import Photo from '@/components/ui/Photo'
import Icon from '@/components/ui/Icon'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap'

/**
 * Full-bleed opening shot.
 * On load the screen opens like a cinema letterbox and the title rises;
 * as you scroll, the bars slide away and the image drifts slower than the page.
 *
 * - `lines`: the h1, one string per line (each line is revealed separately).
 * - `image`: { src, label, tint }: the photo file, its description and loading colour.
 * - `caption`: where the photo was taken, shown bottom-right like a film credit.
 * - `size`: 'full' (home) or 'tall' (inner pages).
 */
export default function CinemaHero({ lines, image, caption, size = 'tall', children }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set('[data-bar]', { scaleY: 0 })
        return
      }
      const tl = gsap.timeline({ defaults: { ease: 'expo.inOut' } })
      tl.fromTo('[data-bar]', { scaleY: 4.6 }, { scaleY: 1, duration: 1.6 })
        .fromTo('[data-media]', { scale: 1.18 }, { scale: 1.06, duration: 2.4, ease: 'expo.out' }, 0)
        .fromTo('[data-line]', { yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.1, ease: 'expo.out' }, 0.75)
        .fromTo('[data-fade]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }, 1.15)

      // Scroll: bars retract, image drifts
      // fromTo + immediateRender:false so scrolling back up returns to the open
      // letterbox, not the closed state the load tween started from
      gsap.fromTo('[data-bar]', { scaleY: 1 }, {
        scaleY: 0,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: root.current, start: 'top top', end: '30% top', scrub: true },
      })
      gsap.to('[data-media-wrap]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  const height = size === 'full' ? 'h-svh min-h-[40rem]' : 'h-[88svh] min-h-[36rem]'

  return (
    <section ref={root} className={`relative isolate overflow-hidden bg-night text-paper ${height}`}>
      <div data-media-wrap className="absolute inset-0">
        <div data-media className="absolute inset-0 will-change-transform">
          <Photo fill src={image.src} alt={image.label} tint={image.tint} max={2400} priority />
        </div>
      </div>

      {/* legibility: darker at the foot where the title sits */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(14_42_43/0.92)_0%,rgb(14_42_43/0.35)_45%,rgb(14_42_43/0.15)_70%,rgb(14_42_43/0.55)_100%)]" />

      {/* letterbox bars */}
      <div aria-hidden="true" data-bar className="absolute inset-x-0 top-0 z-10 h-24 origin-top bg-night" />
      <div aria-hidden="true" data-bar className="absolute inset-x-0 bottom-0 z-10 h-24 origin-bottom bg-night" />

      <div className="wrap relative z-20 flex h-full flex-col justify-end pb-34">
        <h1 className={size === 'full' ? 'text-display' : 'text-headline sm:text-[clamp(2.75rem,1.5rem+5vw,6.5rem)] sm:leading-[0.95]'}>
          {lines.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <span data-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h1>
        {children && (
          <div data-fade className="mt-8">
            {children}
          </div>
        )}
      </div>

      {caption && (
        <p data-fade className="absolute right-5 bottom-28 z-20 hidden items-center gap-1.5 text-[0.85rem] text-paper/70 sm:right-8 md:flex lg:right-14">
          <Icon name="map-pin-light" className="size-4" />
          {caption}
        </p>
      )}
    </section>
  )
}
