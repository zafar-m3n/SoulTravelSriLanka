import { useRef } from 'react'
import Photo from '@/components/ui/Photo'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap'

/**
 * Opening shot for inner pages, composed like a film title card.
 * On load the photo opens out from a framed plate to full bleed and the
 * centred title rises line by line. On scroll the photo drifts and dims.
 *
 * - `lines`: the h1, one string per line
 * - `image`: { src, label, tint }
 * - `caption`: where the photo was taken
 */
export default function TitleHero({ lines, image, caption, children }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo('[data-plate]', { clipPath: 'inset(16% 24% 16% 24%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut' })
        .fromTo('[data-media]', { scale: 1.25 }, { scale: 1.05, duration: 2.6 }, 0)
        .fromTo('[data-line]', { yPercent: 105 }, { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.9)
        .fromTo('[data-fade]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, stagger: 0.1, ease: 'power2.out' }, 1.4)

      gsap.to('[data-media]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-shade]', {
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-[92svh] min-h-[36rem] overflow-hidden bg-night-2 text-paper">
      <div data-plate className="absolute inset-0">
        <div data-media className="absolute inset-0 will-change-transform">
          <Photo fill src={image.src} alt={image.label} tint={image.tint} max={2400} priority />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(31_12_8/0.3)_0%,rgb(31_12_8/0.72)_100%)]" />
        <div data-shade aria-hidden="true" className="absolute inset-0 bg-night-2 opacity-0" />
      </div>

      <div className="wrap relative flex h-full flex-col items-center justify-center pt-16 text-center">
        <h1 className="text-display">
          {lines.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <span data-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h1>
        {children && (
          <div data-fade className="mt-10">
            {children}
          </div>
        )}
      </div>

      {caption && (
        <p data-fade className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[0.85rem] text-paper/70">
          {caption}
        </p>
      )}
    </section>
  )
}
