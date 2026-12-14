/**
 * Image placeholder used until real images arrive (via Magnific).
 * `label` says what the final image should show; `ratio` matches its shape,
 * so swapping in the real <img> won't shift the layout.
 */
export default function Placeholder({ label, ratio = '16 / 9', className = '' }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      style={{ aspectRatio: ratio }}
      className={`relative grid place-items-center overflow-hidden bg-sand-100 text-ink-600 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(135deg,transparent_0_12px,rgb(0_0_0/0.04)_12px_13px)]"
      />
      <p className="relative max-w-[80%] text-center text-xs tracking-wide uppercase">
        {label}
        <span className="mt-1 block normal-case opacity-60">{ratio.replace(/\s/g, '')}</span>
      </p>
    </div>
  )
}
