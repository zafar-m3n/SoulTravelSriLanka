/*
  Places used on the map, as [latitude, longitude].
  `label` is what travellers see; keep it short.
  `side` forces the label left or right of the dot where names would collide.
*/
export const places = {
  airport: { label: 'Airport', at: [7.18, 79.88] },
  negombo: { label: 'Negombo', at: [7.21, 79.84], photo: { src: 'place-negombo', alt: 'Fishermen sorting their nets beside the boats on Negombo beach' } },
  colombo: { label: 'Colombo', at: [6.93, 79.85], photo: { src: 'place-colombo', alt: 'Waves along Galle Face Green with the Colombo skyline behind' } },
  anuradhapura: { label: 'Anuradhapura', at: [8.31, 80.4], photo: { src: 'place-anuradhapura', alt: 'The brick dome of Jetavanaramaya in Anuradhapura' } },
  sigiriya: { label: 'Sigiriya', at: [7.957, 80.76], side: 'left', photo: { src: 'place-sigiriya', alt: 'The path to Sigiriya rock between old brick walls' } },
  dambulla: { label: 'Dambulla', at: [7.86, 80.65], photo: { src: 'place-dambulla', alt: 'The white entrance of the Dambulla cave temple under its great rock' } },
  wilpattu: { label: 'Wilpattu', at: [8.45, 80.05], photo: { src: 'place-wilpattu', alt: 'A Sri Lankan leopard walking through the long grass' } },
  mahiyangana: { label: 'Mahiyanganaya', at: [7.32, 81.0], side: 'right', photo: { src: 'place-mahiyangana', alt: 'Sunset over a quiet lake in the dry zone' } },
  polonnaruwa: { label: 'Polonnaruwa', at: [7.94, 81.0], side: 'right', photo: { src: 'place-polonnaruwa', alt: 'A white stupa among the ruins of Polonnaruwa' } },
  kandy: { label: 'Kandy', at: [7.29, 80.63], photo: { src: 'place-kandy', alt: 'The Temple of the Tooth across Kandy Lake' } },
  nuwaraEliya: { label: 'Nuwara Eliya', at: [6.97, 80.78], side: 'left', photo: { src: 'place-nuwara-eliya', alt: 'Tea estates on the hills around Nuwara Eliya' } },
  ella: { label: 'Ella', at: [6.87, 81.05], side: 'right', photo: { src: 'place-ella', alt: 'The Nine Arch Bridge in the forest near Ella' } },
  udawalawe: { label: 'Udawalawe', at: [6.47, 80.89], side: 'right', photo: { src: 'place-udawalawe', alt: 'Wild elephants grazing in Udawalawe National Park' } },
  yala: { label: 'Yala', at: [6.37, 81.52], photo: { src: 'place-yala', alt: 'A leopard resting on a rock in Yala National Park' } },
  tangalle: { label: 'Tangalle', at: [6.02, 80.8], side: 'right', photo: { src: 'place-tangalle', alt: 'Waves on a quiet beach near Tangalle' } },
  mirissa: { label: 'Mirissa', at: [5.95, 80.45], photo: { src: 'place-mirissa', alt: 'Palms and fishing boats on Mirissa beach' } },
  galle: { label: 'Galle', at: [6.03, 80.22], photo: { src: 'place-galle', alt: 'Galle Fort lighthouse among the palms' } },
  trincomalee: { label: 'Trincomalee', at: [8.57, 81.23], photo: { src: 'place-trincomalee', alt: 'Calm turquoise water off Nilaveli beach, north of Trincomalee' } },
  arugam: { label: 'Arugam Bay', at: [6.84, 81.83], photo: { src: 'place-arugam', alt: 'Palms and rocks on a quiet east coast beach' } },
  jaffna: { label: 'Jaffna', at: [9.66, 80.02] },
}

/* Coastline, clockwise from Point Pedro. Simplified, not survey-accurate. */
export const coastline = [
  [9.83, 80.25], [9.6, 80.55], [9.27, 80.82], [8.85, 81.05], [8.57, 81.24],
  [8.3, 81.4], [8.0, 81.5], [7.72, 81.7], [7.3, 81.86], [6.84, 81.84],
  [6.55, 81.7], [6.25, 81.35], [6.12, 81.12], [6.02, 80.8], [5.92, 80.59],
  [5.95, 80.45], [6.03, 80.22], [6.25, 80.05], [6.55, 79.97], [6.93, 79.84],
  [7.2, 79.83], [7.55, 79.8], [8.05, 79.82], [8.2, 79.72], [8.4, 79.85],
  [8.75, 79.92], [8.97, 79.92], [9.04, 79.75], [9.1, 79.72], [9.08, 79.9],
  [9.3, 80.05], [9.52, 80.1], [9.62, 80.04], [9.75, 79.9], [9.8, 79.98],
  [9.82, 80.08],
]

/* Map projection: simple equirectangular, 100 units per degree. */
export const MAP = { west: 79.35, north: 9.95, k: 100, width: 270, height: 420 }

export const project = ([lat, lon]) => [
  +((lon - MAP.west) * MAP.k).toFixed(1),
  +((MAP.north - lat) * MAP.k).toFixed(1),
]
