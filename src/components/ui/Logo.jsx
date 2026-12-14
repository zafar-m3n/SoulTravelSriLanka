import { Link } from 'react-router-dom'
import { site } from '@/data/site'
import logoSvg from '@/assets/images/logo.svg?raw'

// Traced from the original logo. Inline so its colour follows `currentColor`.
const svgMarkup = logoSvg
  .replace(/fill="#[0-9a-f]{6}"/i, 'fill="currentColor"')
  .replace('<svg ', '<svg aria-hidden="true" focusable="false" class="h-full w-auto" ')
  .replace(/ role="img" aria-label="[^"]*"/, '')

/**
 * Soul Travel logo, transparent and recolourable.
 * Brand colour by default; pass e.g. className="h-12 text-white" on dark backgrounds.
 */
export default function Logo({ className = 'h-10 text-brand', to = '/' }) {
  return (
    <Link to={to} aria-label={`${site.name}, home`} className={`inline-block ${className}`}>
      <span className="block h-full" dangerouslySetInnerHTML={{ __html: svgMarkup }} />
    </Link>
  )
}
