import { useLocation } from 'react-router-dom'
import { site } from '@/data/site'

/**
 * Per-page title and meta. React 19 hoists these tags into <head>.
 */
export default function Seo({ title, description = site.defaultDescription, image = '/og-image.jpg', noindex = false }) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Tailor-made Sri Lanka journeys`
  const url = `${site.url}${pathname === '/' ? '' : pathname}`

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${site.url}${image}`} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}
