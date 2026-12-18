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
 * Turns the trip form's answers into a readable WhatsApp message.
 * Empty answers are left out.
 */
export function quoteMessage(trip = {}) {
  const lines = [
    ['Name', trip.name],
    ['Email', trip.email],
    ['Phone', trip.phone],
    ['Booking through an agent', trip.agent],
    ['Journey', trip.journey],
    ['Length of stay', trip.nights],
    ['Travellers', trip.travellers],
    ['Beds', trip.rooms],
    ['When', trip.months],
    ['Interests', trip.interests],
    ['Places', trip.places],
    ['Stays', trip.stay],
    ['Budget per person', trip.budget],
    ['Notes', trip.notes],
  ]
  return [`Hi Soul Travel! I'd like a personalised Sri Lanka itinerary.`, ...lines.filter(([, answer]) => answer).map(([label, answer]) => `${label}: ${answer}`)].join('\n')
}
