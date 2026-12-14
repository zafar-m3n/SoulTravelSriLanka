import { Link } from 'react-router-dom'
import LegalPage from '@/components/sections/LegalPage'
import { site } from '@/data/site'

// TODO before launch: have this reviewed, and confirm deposit, payment and cancellation terms with the client.
const sections = [
  {
    id: 'about-us',
    title: 'About us',
    content: (
      <p>
        These terms cover your use of soultravelsrilanka.com and any trip you book with {site.legalName} (“Soul Travel”, “we”, “us”), a travel company registered in Sri Lanka. You can contact us at <a href={`mailto:${site.email}`}>{site.email}</a> or on WhatsApp at {site.phone}. If anything here is unclear, ask us and we’ll explain.
      </p>
    ),
  },
  {
    id: 'website',
    title: 'Using this website',
    content: (
      <>
        <p>
          The journeys, routes and prices on this site are examples to help you plan. Routes change with the seasons, and prices depend on your dates, hotels, group size and the experiences you choose. A trip is only confirmed once we have sent you a written itinerary and quote and you have accepted it as described below.
        </p>
        <p>
          All content on this site, including text, photographs, maps and the Soul Travel name and logo, belongs to us or is used with permission. Please don’t copy it for commercial use without asking.
        </p>
      </>
    ),
  },
  {
    id: 'quotes',
    title: 'Quotes and prices',
    content: (
      <ul>
        <li>Prices shown as “from” are per person, based on two people sharing, and are a starting point only.</li>
        <li>Your quote lists exactly what is included and what is not. Unless your quote says otherwise, international flights, travel insurance, visas, tips, personal expenses and meals not listed are not included.</li>
        <li>Quotes are valid for the period stated on them, because hotel availability and rates change.</li>
      </ul>
    ),
  },
  {
    id: 'booking',
    title: 'Booking and payment',
    content: (
      <p>
        To confirm a booking you accept your final itinerary in writing and pay the deposit set out in your quote. The balance is due by the date in your quote. If payment is not received on time, we may need to release your hotel reservations.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes and cancellations',
    content: (
      <>
        <h3>If you want to make a change</h3>
        <p>
          We’re happy to adjust your trip before and during your journey wherever we can. Some changes may change the price, for example a different hotel or an extra night, and we will always tell you before making them.
        </p>
        <h3>If you cancel</h3>
        <p>
          Please tell us in writing. The cancellation charges that apply to your trip are set out in your quote and depend on how close to departure you cancel, because hotels and providers charge us in the same way.
        </p>
        <h3>If we have to change or cancel</h3>
        <p>
          Occasionally things outside anyone’s control, such as severe weather, natural events, strikes or safety concerns, mean we have to change part of a trip. If that happens we will offer the closest alternative we can. If we have to cancel your trip before it starts for reasons within our control, we will refund what you have paid us.
        </p>
      </>
    ),
  },
  {
    id: 'insurance',
    title: 'Travel insurance',
    content: (
      <p>
        You need travel insurance that covers medical treatment, repatriation, cancellation and the activities you plan to do. Please send us your policy details before you travel.
      </p>
    ),
  },
  {
    id: 'passports',
    title: 'Passports, visas and health',
    content: (
      <p>
        You are responsible for having a valid passport, the right visa or electronic travel authorisation for Sri Lanka, and any vaccinations you need. We are happy to point you to the official sources.
      </p>
    ),
  },
  {
    id: 'during-the-trip',
    title: 'Your responsibilities during the trip',
    content: (
      <p>
        Please follow the advice of your driver and guides, respect local customs, especially at temples and religious sites, and treat wildlife and nature with care. We may end the services of anyone whose behaviour puts others at risk.
      </p>
    ),
  },
  {
    id: 'our-responsibility',
    title: 'Our responsibility',
    content: (
      <p>
        We take care in choosing the hotels, drivers and providers we work with, and we are responsible for arranging the services in your confirmed itinerary. We are not responsible for loss or damage caused by your own actions, by people not connected with your trip, or by events we could not reasonably foresee or avoid. Nothing in these terms limits any rights you have under the law that cannot be limited.
      </p>
    ),
  },
  {
    id: 'complaints',
    title: 'Complaints',
    content: (
      <p>
        If something isn’t right during your trip, tell your driver or message us straight away so we can try to fix it there and then. If you are still unhappy, write to us after you return home and we will look into it and reply.
      </p>
    ),
  },
  {
    id: 'personal-data',
    title: 'Your personal data',
    content: (
      <p>
        We handle your personal information as described in our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    content: <p>These terms are governed by the laws of Sri Lanka, and the courts of Sri Lanka have jurisdiction over any dispute.</p>,
  },
]

export default function Terms() {
  return (
    <LegalPage
      title="Terms"
      updated="December 2026"
      description="The terms for using soultravelsrilanka.com and for booking a journey with Soul Travel Sri Lanka."
      intro="The terms for using this site and for any journey you book with us. Please read them before you confirm a booking."
      sections={sections}
    />
  )
}
