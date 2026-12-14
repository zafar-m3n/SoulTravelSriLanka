import { Icon as IconifyIcon, addCollection } from '@iconify/react'
import iconData from '@/lib/icon-data.json'

// Icons are bundled (see scripts/build-icons.mjs), so nothing loads from the network.
addCollection(iconData)

export default function Icon({ name, className = 'size-6', ...props }) {
  return <IconifyIcon icon={`ph:${name}`} className={className} aria-hidden="true" {...props} />
}
