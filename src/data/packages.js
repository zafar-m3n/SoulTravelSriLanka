/*
  Signature journeys.
  Prices are "from", per person, based on two travellers sharing, in EUR.
  Every route is a typical example for the dry season on the west and south
  (December to April); the real route is planned around the traveller's dates.
*/
export const packages = [
  {
    slug: '7-day-journey',
    days: 7,
    name: 'A week on the island',
    priceFrom: 1320,
    tagline: 'Rock fortresses, the hill-country train and a slow last day by the sea.',
    intro:
      "Seven days is enough to fall for Sri Lanka. Sigiriya at sunrise, Kandy's temples, the train through the tea hills, and a beach to finish.",
    bestFor: 'First visits, couples, anyone short on leave',
    image: { src: 'pkg-7', label: 'Sigiriya’s Lion Rock rising above the jungle', tint: '#3d5a3a' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you at the airport and you head inland, away from the traffic of Colombo.' },
      { place: 'sigiriya', nights: 2, title: 'Sigiriya and Dambulla', text: 'Climb the Lion Rock before the heat, explore the cave temples of Dambulla, and spend an evening in a village kitchen.' },
      { place: 'kandy', nights: 1, title: 'Kandy', text: "The last royal capital. Botanical gardens, the Temple of the Tooth at evening puja, and the lake at dusk." },
      { place: 'ella', nights: 2, title: 'Ella by train', text: 'The slow blue train winds through tea estates to Ella. Walk to Little Adam\'s Peak and the Nine Arch Bridge.' },
      { place: 'mirissa', nights: 1, title: 'The south coast', text: 'Down through the hills to the sea. Swim, eat fresh fish on the sand, and rest before your flight.' },
    ],
  },
  {
    slug: '10-day-journey',
    days: 10,
    name: 'Kingdoms and tea country',
    priceFrom: 1610,
    tagline: 'Two ancient capitals, a night in the hills and a safari on the way to the coast.',
    intro:
      'The ancient kingdoms of the north, a night in tea country, leopards in Yala, and the south coast to close.',
    bestFor: 'History lovers, families, a first proper look at the island',
    image: { src: 'pkg-10', label: 'The white dome of Ruwanwelisaya in Anuradhapura at dusk', tint: '#5b6a8a' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Met at the airport by your driver, who stays with you for the whole journey.' },
      { place: 'anuradhapura', nights: 1, title: 'Anuradhapura', text: 'Cycle between giant stupas and the sacred Bodhi tree, in a city that was a capital for over a thousand years.' },
      { place: 'sigiriya', nights: 2, title: 'Sigiriya', text: 'Lion Rock, the Dambulla caves, and a jeep into Minneriya or Kaudulla to see elephants gather.' },
      { place: 'kandy', nights: 1, title: 'Kandy', text: 'Spice gardens on the way, then the Temple of the Tooth and a Kandyan dance performance.' },
      { place: 'nuwaraEliya', nights: 1, title: 'Nuwara Eliya', text: 'Cool air and tea estates. Visit a working tea factory and taste the leaf where it grows.' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'Take the train into Ella, then walk ridges, waterfalls and the Nine Arch Bridge.' },
      { place: 'yala', nights: 1, title: 'Yala', text: 'Early safari in Yala, home to one of the densest leopard populations in the world.' },
      { place: 'mirissa', nights: 1, title: 'The south coast', text: 'A last night by the sea, with time for Galle Fort before the airport.' },
    ],
  },
  {
    slug: '12-day-journey',
    days: 12,
    name: 'Hills to the southern coast',
    priceFrom: 1770,
    tagline: 'Temples, waterfalls and wildlife, then real time on the beaches of the south.',
    intro:
      "Twelve days gives the island room to breathe. Temples and hills first, then elephants and real beach days in the south.",
    bestFor: 'Couples, friends, travellers who want both adventure and rest',
    image: { src: 'pkg-12', label: 'A waterfall tumbling through forest in the hill country', tint: '#2f5c55' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you and you begin the drive north into the dry zone.' },
      { place: 'sigiriya', nights: 2, title: 'Sigiriya', text: 'The rock fortress at first light, village life by bullock cart and a lakeside dinner.' },
      { place: 'polonnaruwa', nights: 1, title: 'Polonnaruwa', text: "Ruins of the medieval capital, best by bicycle, including the great reclining Buddha of Gal Vihara." },
      { place: 'kandy', nights: 1, title: 'Kandy', text: 'The hill capital and its temple, with time to wander the market and the lake.' },
      { place: 'nuwaraEliya', nights: 1, title: 'Nuwara Eliya', text: 'Tea country at its greenest, with a sunrise walk in Horton Plains if you want one.' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'The famous train ride in, then waterfalls, ridge walks and slow mornings.' },
      { place: 'udawalawe', nights: 1, title: 'Udawalawe', text: 'Safari among herds of wild elephants, and a visit to the elephant transit home.' },
      { place: 'mirissa', nights: 2, title: 'Mirissa', text: 'Whale watching in season, palm-lined coves and long lunches by the water.' },
      { place: 'galle', nights: 1, title: 'Galle', text: 'Walk the ramparts of the Dutch fort at sunset before the drive to the airport.' },
    ],
  },
  {
    slug: '14-day-journey',
    days: 14,
    name: 'The slow way round',
    priceFrom: 2060,
    tagline: 'Two weeks at an easy pace, with time to stay put and let the island come to you.',
    intro:
      'The trip we would plan for ourselves. Every region, longer stays, and whole days with nothing planned at all.',
    bestFor: 'Slow travellers, honeymoons, anyone who hates rushing',
    image: { src: 'pkg-14', label: 'Fishing boats pulled up under the palms on a southern beach', tint: '#2c6b8b' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Met at the airport, with an easy first drive and a quiet first night.' },
      { place: 'anuradhapura', nights: 1, title: 'Anuradhapura', text: 'The first great capital, its stupas and the sacred Bodhi tree.' },
      { place: 'sigiriya', nights: 3, title: 'Sigiriya', text: 'Three nights to see Lion Rock, Polonnaruwa and the elephants of Minneriya without rushing.' },
      { place: 'kandy', nights: 2, title: 'Kandy', text: 'Temples, gardens and a cookery class with a local family.' },
      { place: 'nuwaraEliya', nights: 1, title: 'Nuwara Eliya', text: 'Tea estates, cool evenings and a fireside dinner.' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'The hill-country train, then days of walking or doing very little.' },
      { place: 'yala', nights: 1, title: 'Yala', text: 'Leopards, sloth bears and crocodiles on a dawn safari.' },
      { place: 'tangalle', nights: 2, title: 'Tangalle', text: 'Wide, empty beaches and turtles nesting at night in season.' },
      { place: 'galle', nights: 1, title: 'Galle', text: 'The old fort, its cafes and lanes, before your last drive to the airport.' },
    ],
  },
]

/* Included in every journey */
export const inclusions = [
  {
    icon: 'steering-wheel-light',
    title: 'Your own driver',
    text: 'A private car and an English-speaking driver who knows every roadside stop worth making.',
  },
  {
    icon: 'bed-light',
    title: 'Handpicked stays',
    text: 'Boutique hotels we know personally, chosen for their setting and their people.',
  },
  {
    icon: 'compass-light',
    title: 'Experiences that fit you',
    text: 'Safaris, cooking classes, temples or long walks, chosen around you.',
  },
  {
    icon: 'chat-circle-dots-light',
    title: 'Daily check-ins',
    text: 'We’re on WhatsApp every day of your trip, for anything you need.',
  },
]

export const getPackage = (slug) => packages.find((p) => p.slug === slug)

export const totalNights = (pkg) => pkg.route.reduce((n, stop) => n + stop.nights, 0)

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount)
