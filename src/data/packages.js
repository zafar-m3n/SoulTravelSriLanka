/*
  Signature journeys, from the client's 2027 proposals.
  Two seasons, because the island has two: October to April the west, hills
  and south are at their best; May to September the east coast is.
  Prices are "from", per person, in GBP, based on two travellers sharing
  unless `priceBasis` says otherwise. Each stop covers its nights; the last
  day (fly home) is added by the route section.
*/

export const seasons = [
  {
    id: 'oct-apr',
    name: 'October to April',
    short: 'Oct to Apr',
    title: 'Hills, wildlife and the southern coast',
    text: 'The west and south are dry and calm. Elephants, villages, the hill-country train, leopards in Yala and whales off Mirissa.',
  },
  {
    id: 'may-sep',
    name: 'May to September',
    short: 'May to Sep',
    title: 'The wild and quiet east',
    text: 'The sun moves east. Trincomalee’s beaches, whales and dolphins, the surf of Arugam Bay and the hills in between.',
  },
]

export const packages = [
  /* October to April */
  {
    slug: '10-days-october-april',
    season: 'oct-apr',
    days: 10,
    name: 'Heart of the island',
    priceFrom: 1680,
    tagline: 'Elephants, a village by the lake, the hill-country train and whales off the south coast.',
    intro: 'Ten days from the Cultural Triangle to the southern sea, with time among the Vedda people and the villages most visitors never see.',
    bestFor: 'First visits, couples, nature lovers',
    image: { src: 'pkg-7', label: 'Sigiriya’s Lion Rock rising above the jungle', tint: '#5a3020' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you at the airport. About 3.5 hours to Dambulla.' },
      { place: 'dambulla', nights: 2, title: 'Dambulla', text: 'Wild elephants at dawn, then a village afternoon of canoes, tractors and home cooking. Sunrise on Sigiriya or Pidurangala if you like.', included: ['Elephant safari', 'Village tour'], stay: '4-star hotel with views of Sigiriya Rock, half board' },
      { place: 'mahiyangana', nights: 2, title: 'Mahiyanganaya', text: 'Meet the indigenous Vedda community. Shape clay with village potters, swim at Rathna Ella falls, share a home-cooked lunch.', included: ['Vedda village visit', 'Pottery, waterfall and village lunch'], stay: 'Luxury boutique hotel, full board' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'Fishing and breakfast at Sorabora Lake on the way. The Nine Arches Bridge, the famous train to Haputale and a swim at Diyaluma Falls.', included: ['Sorabora Lake morning', 'Scenic train journey', 'Diyaluma Falls'], stay: 'Luxury boutique hotel, breakfast' },
      { place: 'yala', nights: 1, title: 'Yala', text: 'A quiet evening by Tissa Lake, then out at dawn to look for leopards.', included: ['Yala safari'], stay: '4-star hotel by Tissa Lake, breakfast' },
      { place: 'mirissa', nights: 2, title: 'Mirissa', text: 'A surf lesson, whales and dolphins at sea, and an afternoon in Galle Fort.', included: ['Surf lesson', 'Whale and dolphin watching', 'Guided Galle Fort visit'], stay: 'Beachfront luxury boutique hotel, breakfast' },
    ],
  },
  {
    slug: '12-days-october-april',
    season: 'oct-apr',
    days: 12,
    name: 'Hills to the southern sea',
    priceFrom: 1890,
    tagline: 'The same heart of the island, with a gentler start and a last night in Colombo.',
    intro: 'Twelve days with room to breathe: villages and elephants, the Vedda people, the hill-country train, leopards in Yala and the southern coast.',
    bestFor: 'Couples, friends, travellers who like time to rest',
    image: { src: 'pkg-12', label: 'A waterfall tumbling through forest in the hill country', tint: '#4a2617' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you at the airport, 30 minutes from Negombo.' },
      { place: 'negombo', nights: 1, title: 'Negombo', text: 'An easy first night by the sea, with a sunset walk on the beach.', stay: 'Beachfront apartment, room only' },
      { place: 'dambulla', nights: 2, title: 'Dambulla', text: 'A village afternoon by canoe and tuk-tuk, then elephants at dawn. Sunset kayaking or Sigiriya at sunrise if you like.', included: ['Village tour', 'Elephant safari'], stay: '4-star hotel with views of Sigiriya Rock, half board' },
      { place: 'mahiyangana', nights: 2, title: 'Mahiyanganaya', text: 'Meet the indigenous Vedda community. Pottery, a waterfall swim and a home-cooked village lunch.', included: ['Vedda village visit', 'Pottery, waterfall and village lunch'], stay: 'Luxury boutique hotel, full board' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'Sunrise on Sorabora Lake, the Nine Arches Bridge, the train to Haputale and a swim at Diyaluma Falls.', included: ['Sorabora Lake morning', 'Scenic train journey', 'Diyaluma Falls'], stay: 'Luxury boutique hotel, breakfast' },
      { place: 'yala', nights: 1, title: 'Yala', text: 'An early night by Tissa Lake, then a dawn safari for leopards and elephants.', included: ['Yala safari'], stay: '4-star hotel by Tissa Lake, breakfast' },
      { place: 'mirissa', nights: 2, title: 'Mirissa', text: 'Whales and dolphins at sea, slow beach days, and snorkelling on the way out.', included: ['Whale and dolphin watching', 'Snorkelling'], stay: 'Beachfront luxury boutique hotel, breakfast' },
      { place: 'colombo', nights: 1, title: 'Galle and Colombo', text: 'A guided walk through Galle Fort, then the coast road to Colombo and sunset from the rooftop.', included: ['Guided Galle Fort visit'], stay: '4-star hotel with an infinity pool and ocean views, breakfast' },
    ],
  },
  {
    slug: '14-days-october-april',
    season: 'oct-apr',
    days: 14,
    name: 'The slow way round',
    priceFrom: 2220,
    tagline: 'Two weeks at an easy pace, with tea country and three nights on the south coast.',
    intro: 'The trip we would plan for ourselves. Every part of the island, longer stays, and days by the sea with nothing to do at all.',
    bestFor: 'Slow travellers, honeymoons, anyone who hates rushing',
    image: { src: 'pkg-14', label: 'Fishing boats pulled up under the palms on a southern beach', tint: '#4a2617' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you at the airport, 30 minutes from Negombo.' },
      { place: 'negombo', nights: 1, title: 'Negombo', text: 'An easy first night by the sea, with a sunset walk on the beach.', stay: 'Beachfront apartment, room only' },
      { place: 'dambulla', nights: 2, title: 'Dambulla', text: 'A village afternoon by canoe and tuk-tuk, then elephants at dawn. Sunset kayaking or Sigiriya at sunrise if you like.', included: ['Village tour', 'Elephant safari'], stay: '4-star hotel with views of Sigiriya Rock, half board' },
      { place: 'mahiyangana', nights: 2, title: 'Mahiyanganaya', text: 'Meet the indigenous Vedda community. Pottery, a waterfall swim and a home-cooked village lunch.', included: ['Vedda village visit', 'Pottery, waterfall and village lunch'], stay: 'Luxury boutique hotel, full board' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'Sunrise on Sorabora Lake, the Nine Arches Bridge, and an afternoon swim at Diyaluma Falls.', included: ['Sorabora Lake morning', 'Diyaluma Falls'], stay: 'Luxury boutique hotel, breakfast' },
      { place: 'nuwaraEliya', nights: 1, title: 'Nuwara Eliya', text: 'The scenic train into the misty hills, a tea factory and Ramboda Falls.', included: ['Scenic train journey', 'Tea factory visit'], stay: '4-star hotel in the hills, full board' },
      { place: 'yala', nights: 1, title: 'Yala', text: 'An early night by Tissa Lake, then a dawn safari for leopards and elephants.', included: ['Yala safari'], stay: '4-star hotel by Tissa Lake, breakfast' },
      { place: 'mirissa', nights: 3, title: 'The south coast', text: 'Whales and dolphins, snorkelling, a guided afternoon in Galle Fort, and slow days on Mirissa, Weligama and Ahangama beaches.', included: ['Whale and dolphin watching', 'Snorkelling', 'Guided Galle Fort visit'], stay: 'Beachfront luxury boutique hotel, breakfast' },
      { place: 'colombo', nights: 1, title: 'Colombo', text: 'A boat safari at Talpe on the way, then sunset from the rooftop in Colombo.', included: ['Talpe boat safari'], stay: '4-star hotel with an infinity pool and ocean views, breakfast' },
    ],
  },

  /* May to September */
  {
    slug: '10-days-may-september',
    season: 'may-sep',
    days: 10,
    name: 'Leopards and the eastern sea',
    priceFrom: 1870,
    tagline: 'A leopard safari in Wilpattu, Trincomalee’s beaches and the villages of the interior.',
    intro: 'Ten days that follow the sun east: leopards and elephants, whales off Trincomalee, the Vedda people and the hill-country train.',
    bestFor: 'Wildlife lovers, couples, first visits in summer',
    image: { src: 'place-wilpattu', label: 'A Sri Lankan leopard walking through the long grass', tint: '#5a3020' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you at the airport. About 3 hours to Wilpattu.' },
      { place: 'wilpattu', nights: 1, title: 'Wilpattu', text: 'A quiet first night in the wild, then out at dawn to look for leopards.', included: ['Wilpattu leopard safari'], stay: 'Luxury boutique resort, half board' },
      { place: 'dambulla', nights: 2, title: 'Dambulla', text: 'Wild elephants at dawn, then a village tour with a home-cooked lunch. Sigiriya or Pidurangala at sunrise if you like.', included: ['Elephant safari', 'Village tour and lunch'], stay: '4-star hotel with views of Sigiriya Rock, half board' },
      { place: 'trincomalee', nights: 2, title: 'Trincomalee', text: 'Whales and dolphins at sea, then snorkelling off Nilaveli Beach. Evenings by the water.', included: ['Whale and dolphin watching', 'Snorkelling at Nilaveli'], stay: 'Beachfront boutique hotel, breakfast' },
      { place: 'mahiyangana', nights: 2, title: 'Mahiyanganaya', text: 'Bow and arrow, wild honey and fire from stone with the Vedda people. Pottery, mat weaving and waterfall hikes the next day.', included: ['Vedda village visit', 'Pottery, weaving and waterfall hikes'], stay: 'Luxury boutique hotel, full board' },
      { place: 'ella', nights: 1, title: 'Ella', text: 'Sunrise and breakfast on Sorabora Lake, then the Nine Arches Bridge and Little Adam’s Peak.', included: ['Sorabora Lake morning'], stay: 'Luxury boutique hotel, breakfast' },
      { place: 'colombo', nights: 1, title: 'Colombo', text: 'The train to Haputale and a guided swim at Diyaluma Falls, then down to Colombo.', included: ['Scenic train journey', 'Guided Diyaluma Falls'], stay: '4-star hotel with an infinity pool and ocean views, breakfast' },
    ],
  },
  {
    slug: '12-days-may-september',
    season: 'may-sep',
    days: 12,
    name: 'The wild east',
    priceFrom: 1150,
    priceBasis: 'based on three travellers sharing',
    tagline: 'Trincomalee, the Vedda people, Arugam Bay’s surf and a safari in Kumana.',
    intro: 'Twelve days on the island’s quiet side: whales off Trincomalee, villages of the interior, surf and wild Kumana, then the hills.',
    bestFor: 'Friends, families, surfers, travellers who like it off the beaten track',
    image: { src: 'place-arugam', label: 'Palms and rocks on a quiet east coast beach', tint: '#4a2617' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you at the airport. About 3 hours to Dambulla.' },
      { place: 'dambulla', nights: 2, title: 'Dambulla', text: 'Wild elephants at dawn, then a village tour with a home-cooked lunch. Sigiriya or Pidurangala at sunrise if you like.', included: ['Elephant safari', 'Village tour and lunch'], stay: '4-star hotel with views of Sigiriya Rock, half board' },
      { place: 'trincomalee', nights: 2, title: 'Trincomalee', text: 'Whales and dolphins at sea, then snorkelling off Nilaveli Beach. Evenings by the water.', included: ['Whale and dolphin watching', 'Snorkelling at Nilaveli'], stay: 'Beachfront boutique hotel, breakfast' },
      { place: 'mahiyangana', nights: 2, title: 'Mahiyanganaya', text: 'Bow and arrow, wild honey and fire from stone with the Vedda people. Pottery, mat weaving and waterfall hikes the next day.', included: ['Vedda village visit', 'Pottery, weaving and waterfall hikes'], stay: 'Luxury boutique hotel, full board' },
      { place: 'arugam', nights: 2, title: 'Arugam Bay', text: 'Sunrise on Sorabora Lake on the way. A dawn safari in wild Kumana, then a surf lesson as the sun goes down.', included: ['Sorabora Lake morning', 'Kumana safari', 'Sunset surf lesson'], stay: 'Beachside boutique hotel, breakfast' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'The Nine Arches Bridge, a guided sunrise hike up Ella Rock and the train to Haputale.', included: ['Guided Ella Rock hike', 'Scenic train journey'], stay: 'Luxury boutique hotel, breakfast' },
      { place: 'colombo', nights: 1, title: 'Colombo', text: 'A guided swim at Diyaluma Falls, then down to Colombo for sunset.', included: ['Guided Diyaluma Falls'], stay: '4-star hotel with an infinity pool and ocean views, breakfast' },
    ],
  },
  {
    slug: '14-days-may-september',
    season: 'may-sep',
    days: 14,
    name: 'East coast to the south',
    priceFrom: 1835,
    tagline: 'The wild east, the hills, and two slow days in Galle to finish.',
    intro: 'Two weeks that cross the island: Trincomalee and Arugam Bay, the Vedda people and the hills, then Galle Fort and the southern beaches.',
    bestFor: 'Slow travellers, couples, anyone who wants both coasts',
    image: { src: 'place-galle', max: 1600, label: 'Galle Fort lighthouse among the palms', tint: '#4a2617' },
    route: [
      { place: 'airport', nights: 0, title: 'Arrive', text: 'Your driver meets you at the airport. About 3 hours to Dambulla.' },
      { place: 'dambulla', nights: 2, title: 'Dambulla', text: 'Wild elephants at dawn, then a village tour with a home-cooked lunch. Sigiriya or Pidurangala at sunrise if you like.', included: ['Elephant safari', 'Village tour and lunch'], stay: '4-star hotel with views of Sigiriya Rock, half board' },
      { place: 'trincomalee', nights: 2, title: 'Trincomalee', text: 'Whales and dolphins at sea, then snorkelling off Nilaveli Beach. Evenings by the water.', included: ['Whale and dolphin watching', 'Snorkelling at Nilaveli'], stay: 'Beachfront boutique hotel, breakfast' },
      { place: 'mahiyangana', nights: 2, title: 'Mahiyanganaya', text: 'Bow and arrow, wild honey and fire from stone with the Vedda people. Pottery, mat weaving and waterfall hikes the next day.', included: ['Vedda village visit', 'Pottery, weaving and waterfall hikes'], stay: 'Luxury boutique hotel, full board' },
      { place: 'arugam', nights: 2, title: 'Arugam Bay', text: 'Sunrise on Sorabora Lake on the way. A dawn safari in wild Kumana, then a surf lesson as the sun goes down.', included: ['Sorabora Lake morning', 'Kumana safari', 'Sunset surf lesson'], stay: 'Beachside boutique hotel, breakfast' },
      { place: 'ella', nights: 2, title: 'Ella', text: 'The Nine Arches Bridge, a guided sunrise hike up Ella Rock and the train through the tea hills.', included: ['Guided Ella Rock hike', 'Scenic train journey'], stay: 'Luxury boutique hotel, breakfast' },
      { place: 'galle', nights: 2, title: 'Galle and the south coast', text: 'A swim at Diyaluma Falls on the way, a guided walk through Galle Fort, then a free day for beaches, turtles, surf or yoga.', included: ['Diyaluma Falls', 'Guided Galle Fort visit'], stay: '5-star hotel with ocean views, breakfast' },
      { place: 'colombo', nights: 1, title: 'Colombo', text: 'A last morning on the coast, then Colombo’s temples and markets and sunset from your hotel.', stay: '4-star hotel with an infinity pool and ocean views, breakfast' },
    ],
  },
]

/* Booking details shared by every journey, from the client's proposals */
export const bookingTerms = {
  notIncluded: [
    'International flights',
    'Visa (apply online, ideally when you book your flights)',
    'Travel insurance, which every traveller needs. We can add a recommended policy',
    'Entrance fees for optional visits such as Sigiriya, paid on the day',
    'Meals not listed',
  ],
  payment: [
    '50% to confirm, by bank transfer. This advance is non-refundable',
    'The other 50% on arrival, in GBP if you prefer',
    'Coordination is in English. Full support in your own language costs GBP 100',
  ],
}

/* Included in every journey */
export const inclusions = [
  {
    icon: 'steering-wheel-light',
    title: 'Your own driver',
    text: 'A private car and driver from the airport and back, with no limit on travel.',
  },
  {
    icon: 'bed-light',
    title: 'Handpicked stays',
    text: 'Boutique and 4-star hotels, chosen for their setting and their warmth.',
  },
  {
    icon: 'compass-light',
    title: 'Experiences included',
    text: 'Safaris, village days, waterfalls and the sea, already in the price.',
  },
  {
    icon: 'chat-circle-dots-light',
    title: 'Daily support',
    text: 'We’re on WhatsApp every day of your trip, for anything you need.',
  },
]

export const getPackage = (slug) => packages.find((p) => p.slug === slug)

export const totalNights = (pkg) => pkg.route.reduce((n, stop) => n + stop.nights, 0)

export const getSeason = (id) => seasons.find((s) => s.id === id)

export const packagesIn = (seasonId) => packages.filter((p) => p.season === seasonId)

/* Old addresses from the first version of the site */
export const legacySlugs = {
  '7-day-journey': null,
  '10-day-journey': '10-days-october-april',
  '12-day-journey': '12-days-october-april',
  '14-day-journey': '14-days-october-april',
}

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(amount)
