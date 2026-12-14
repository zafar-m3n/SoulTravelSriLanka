import { useId } from 'react'
import { MAP, coastline, places, project } from '@/data/places'

const islandPath = 'M' + coastline.map((pt) => project(pt).join(' ')).join('L') + 'Z'

/* Smooth path through route points (Catmull-Rom → cubic Bézier). */
function routePath(points) {
  if (points.length < 2) return ''
  const p = points.map(project)
  let d = `M${p[0][0]} ${p[0][1]}`
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i]
    const p1 = p[i]
    const p2 = p[i + 1]
    const p3 = p[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`
  }
  return d
}

/**
 * Sri Lanka, drawn from simplified coastline data.
 *
 * - `route`: place keys in order. Draws a line through them with numbered stops.
 * - `active`: index of the highlighted stop.
 * - `regions`: [{ id, at, r, fill }] soft colour fields clipped to the island (seasons).
 * - `labels`: show place names.
 * - `variant`: 'dark' (on night backgrounds) or 'light'.
 * - `compact`: thicker lines and dots, for small thumbnails.
 * - `regionLabels`: print each region's name on the map.
 */
export default function SriLankaMap({
  route = [],
  active = -1,
  regions = [],
  labels = true,
  variant = 'dark',
  routeRef,
  compact = false,
  regionLabels = false,
  className = '',
  title = 'Map of Sri Lanka',
}) {
  const uid = useId().replace(/:/g, '')
  const dark = variant === 'dark'
  const land = dark ? '#4a2219' : '#d8dccb'
  const accent = dark ? '#b9d36a' : '#93300f'
  const coast = dark ? 'rgb(185 211 106 / 0.35)' : 'rgb(36 20 15 / 0.25)'
  const text = dark ? '#eef0e8' : '#24140f'
  const stops = route.map((key) => places[key]).filter(Boolean)
  const lineWidth = compact ? 7 : 2
  const dotR = compact ? 9 : 4.5

  return (
    <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} className={className} role="img" aria-label={title}>
      <defs>
        <clipPath id={`clip-${uid}`}>
          <path d={islandPath} />
        </clipPath>
        <filter id={`blur-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <path d={islandPath} fill={land} stroke={coast} strokeWidth="1" strokeLinejoin="round" />

      {regions.length > 0 && (
        <g clipPath={`url(#clip-${uid})`}>
          {regions.map((r) => {
            const [cx, cy] = project(r.at)
            return (
              <circle
                key={r.id}
                data-region={r.id}
                cx={cx}
                cy={cy}
                r={r.r}
                fill={r.fill}
                filter={`url(#blur-${uid})`}
                style={{ transition: 'fill 600ms cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
            )
          })}
        </g>
      )}

      {regionLabels &&
        regions.map((r) => {
          const [cx, cy] = project(r.at)
          return (
            <text key={r.id} x={cx} y={cy} textAnchor="middle" fontSize="9" fill={text} opacity="0.75">
              {r.short || r.name}
            </text>
          )
        })}

      {stops.length > 1 && (
        <path
          ref={routeRef}
          d={routePath(stops.map((s) => s.at))}
          fill="none"
          stroke={accent}
          strokeWidth={lineWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          data-route
        />
      )}

      {stops.map((s, i) => {
        const [x, y] = project(s.at)
        const on = i === active
        const leftSide = s.side ? s.side === 'left' : x < 110
        return (
          <g key={`${s.label}-${i}`} data-stop={i} style={{ transition: 'opacity 300ms' }}>
            <circle cx={x} cy={y} r={on ? 7 : dotR} fill={on ? accent : dark ? '#2b120d' : '#eef0e8'} stroke={accent} strokeWidth={compact ? 4 : 1.5} style={{ transition: 'r 300ms' }} />
            {labels && (
              <text
                x={leftSide ? x - 10 : x + 10}
                y={y + 3.5}
                textAnchor={leftSide ? 'end' : 'start'}
                fontSize={on ? 11 : 9.5}
                fontWeight={on ? 500 : 400}
                fill={text}
                opacity={active < 0 || on ? 1 : 0.6}
                style={{ transition: 'opacity 300ms' }}
              >
                {s.label}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
