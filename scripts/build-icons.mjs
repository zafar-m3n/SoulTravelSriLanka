/*
  Writes only the icons the site uses into src/lib/icon-data.json,
  so icons ship with the bundle instead of loading from the Iconify API.
  Run after adding an icon:  npm run icons
*/
import { readFileSync, writeFileSync } from 'node:fs'
import { getIcons } from '@iconify/utils'

const used = [
  'whatsapp-logo', 'whatsapp-logo-light', 'arrow-right-light', 'arrow-up-right-light', 'arrow-down-light',
  'list-light', 'x-light', 'steering-wheel-light', 'bed-light', 'compass-light',
  'chat-circle-dots-light', 'envelope-simple-light', 'phone-light', 'instagram-logo-light',
  'sun-light', 'cloud-sun-light', 'cloud-rain-light', 'moon-stars-light', 'check-light',
  'caret-down-light', 'quotes-fill', 'star-fill', 'map-pin-light', 'users-three-light',
  'calendar-blank-light', 'leaf-light', 'paper-plane-tilt-light', 'caret-left-light', 'caret-right-light',
]

const set = JSON.parse(readFileSync(new URL('../node_modules/@iconify-json/ph/icons.json', import.meta.url)))
const subset = getIcons(set, used)
const missing = used.filter((n) => !subset.icons[n])
if (missing.length) throw new Error('Missing icons: ' + missing.join(', '))
writeFileSync(new URL('../src/lib/icon-data.json', import.meta.url), JSON.stringify(subset))
console.log(`Wrote ${used.length} icons`)
