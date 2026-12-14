/*
  Package data. Facts (length, price) come from the current site;
  names and copy are working titles until the copy rewrite.
  Prices are "from", per person, minimum 2 travellers, in EUR.
*/
export const packages = [
  {
    slug: '7-day-journey',
    days: 7,
    name: 'Soulful Week Escape',
    priceFrom: 1320,
    summary: '',
  },
  {
    slug: '10-day-journey',
    days: 10,
    name: 'Heritage Discovery',
    priceFrom: 1610,
    summary: '',
  },
  {
    slug: '12-day-journey',
    days: 12,
    name: 'Island Diversity Tour',
    priceFrom: 1770,
    summary: '',
  },
  {
    slug: '14-day-journey',
    days: 14,
    name: 'Slow Living Escape',
    priceFrom: 2060,
    summary: '',
  },
]

export const getPackage = (slug) => packages.find((p) => p.slug === slug)

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount)
