/**
 * A photo from /public/images, served as WebP at two widths.
 *
 * - `src`:   base file name, e.g. 'place-kandy' (files are `${src}-800.webp` and `${src}-${max}.webp`).
 * - `alt`:   what the photo shows. Pass '' for purely decorative backgrounds.
 * - `ratio`: the photo's shape. Ignored when `fill` is set.
 * - `fill`:  stretch to cover the parent (heroes and backgrounds).
 * - `max`:   width of the large file: 2400 for full-bleed shots, 1600 otherwise.
 * - `sizes`: how wide the photo shows on screen, so the browser picks the right file.
 * - `priority`: load straight away (the first screen); everything else loads lazily.
 * - `tint`:  colour shown while the photo loads.
 */
export default function Photo({ src, alt, ratio = '4 / 5', fill = false, max = 1600, sizes = '100vw', priority = false, tint = '#1f4a3f', className = '' }) {
  return (
    <div
      style={{ aspectRatio: fill ? undefined : ratio, backgroundColor: tint }}
      className={`overflow-hidden ${fill ? 'absolute inset-0 size-full' : 'relative w-full'} ${className}`}
    >
      <img
        src={`/images/${src}-${max}.webp`}
        srcSet={`/images/${src}-800.webp 800w, /images/${src}-${max}.webp ${max}w`}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  )
}
