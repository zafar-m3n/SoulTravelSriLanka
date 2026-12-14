/*
  Sri Lanka has two monsoons that hit opposite sides of the island,
  so somewhere is almost always dry. Ratings are general guidance:
  good = mostly dry and sunny, mixed = some showers, wet = monsoon rain.
*/
export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export const regions = [
  { id: 'west', name: 'West and south coast', short: 'South coast', at: [6.35, 80.25], r: 62 },
  { id: 'hills', name: 'Hill country', short: 'Hills', at: [6.95, 80.85], r: 46 },
  { id: 'triangle', name: 'Cultural Triangle', short: 'Cultural Triangle', at: [7.95, 80.7], r: 58 },
  { id: 'east', name: 'East coast', short: 'East coast', at: [7.65, 81.62], r: 54 },
]

// One string per month, Jan → Dec. g = good, m = mixed, w = wet
const table = {
  west: 'gggg wwmm mmmg',
  hills: 'gggg wmmm mwwm',
  triangle: 'gggg gggg gmmm',
  east: 'wmmg gggg gmww',
}

const word = { g: 'good', m: 'mixed', w: 'wet' }

export const conditions = (monthIndex) =>
  Object.fromEntries(
    Object.entries(table).map(([id, s]) => [id, word[s.replace(/\s/g, '')[monthIndex]]]),
  )

export const monthNotes = [
  'Peak season on the west and south. Clear skies in the hills and the old capitals.',
  'Dry almost everywhere except the far east. One of the best months to visit.',
  'Hot and dry in the south and hills. The east coast is starting to clear.',
  'Sinhala and Tamil New Year. Most of the island is good, with afternoon showers in the hills.',
  'The southwest monsoon arrives. Head for the Cultural Triangle and the east coast.',
  'Rain on the west coast. Trincomalee and Arugam Bay are at their best.',
  'East coast season and Kandy Esala Perahera, the great temple procession.',
  'Still great in the east and the north. Showers come and go in the hills.',
  'The last good month for the east, and quiet roads everywhere.',
  'Between monsoons. Rain can fall anywhere, often in short afternoon bursts.',
  'Green and quiet, with the most rain of the year. Good value for flexible travellers.',
  'The west and south clear for the new season. The hills dry out by late month.',
]
