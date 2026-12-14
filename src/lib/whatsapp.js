import { site } from '@/data/site'

/**
 * Builds a wa.me link with a prefilled message.
 * The quote form uses this for now; a real form backend comes later.
 */
export function whatsappLink(message = '') {
  const base = `https://wa.me/${site.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/**
 * Turns quote-form fields into a readable WhatsApp message.
 * Empty fields are left out.
 */
export function quoteMessage({ name, packageName, travelDates, days, travellers, notes } = {}) {
  const lines = [
    `Hi Soul Travel! I'd like a personalised Sri Lanka itinerary.`,
    name && `Name: ${name}`,
    packageName && `Package: ${packageName}`,
    travelDates && `Travel dates: ${travelDates}`,
    days && `Length of stay: ${days}`,
    travellers && `Travellers: ${travellers}`,
    notes && `Notes: ${notes}`,
  ]
  return lines.filter(Boolean).join('\n')
}
