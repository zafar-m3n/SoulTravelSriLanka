import LegalPage from '@/components/sections/LegalPage'
import { site } from '@/data/site'

// TODO before launch: have this reviewed, and add the registered business address.
const mail = <a href={`mailto:${site.email}`}>{site.email}</a>

const sections = [
  {
    id: 'who-we-are',
    title: 'Who is responsible for your data',
    content: (
      <p>
        {site.legalName} (“Soul Travel”, “we”, “us”), registered in Sri Lanka, runs soultravelsrilanka.com and is the controller of your personal data. We follow the Sri Lanka Personal Data Protection Act, No. 9 of 2022, and, where it applies to you, the EU General Data Protection Regulation (GDPR). You can reach us at {mail} or <a href={`mailto:${site.email2}`}>{site.email2}</a>, on WhatsApp at {site.phone}, or by phone on <a href={`tel:${site.phone2Tel}`}>{site.phone2}</a>.
      </p>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'What we collect',
    content: (
      <ul>
        <li>
          <strong>Details you send us</strong>, such as your name, phone number, email address, travel dates, the number of people travelling and anything you tell us about your plans.
        </li>
        <li>
          <strong>Booking details</strong> we need to arrange your trip, such as passport names, arrival and departure flights, dietary needs or accessibility requirements.
        </li>
        <li>
          <strong>Messages</strong> you exchange with us by WhatsApp, email or phone.
        </li>
        <li>
          <strong>Basic technical data</strong> your browser sends when you visit the site, such as your IP address and browser type, which our hosting provider may log for security.
        </li>
      </ul>
    ),
  },
  {
    id: 'planning-form',
    title: 'How the planning form works',
    content: (
      <p>
        The “Send on WhatsApp” form on this site does not store anything on our servers. It opens WhatsApp on your device with your answers filled in, and nothing is sent until you press send in WhatsApp. Messages sent through WhatsApp are also covered by WhatsApp’s own privacy policy.
      </p>
    ),
  },
  {
    id: 'why-we-use-it',
    title: 'Why we use it',
    content: (
      <>
        <ul>
          <li>To reply to your enquiry and prepare an itinerary and quote (with your consent, or to take steps you have asked for before a contract).</li>
          <li>To book and run your trip, including sharing the necessary details with hotels, drivers and activity providers (to perform our contract with you).</li>
          <li>To support you during your trip and deal with any problems (to perform our contract, and to protect your vital interests in an emergency).</li>
          <li>To keep records we are required to keep by law, such as accounting records (legal obligation).</li>
        </ul>
        <p>We do not sell your personal data, and we do not use it for advertising.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    content: (
      <p>
        We only share what is needed to arrange your trip: with hotels, drivers, guides and activity providers in Sri Lanka, and with service providers who help us run our business, such as our website host and messaging tools. They may only use your data to provide their service to us or to you.
      </p>
    ),
  },
  {
    id: 'transfers',
    title: 'International transfers',
    content: (
      <p>
        We are based in Sri Lanka, so if you contact us from abroad your data will be handled in Sri Lanka. Some of the tools we use, such as WhatsApp and email providers, may process data in other countries. Where the law requires it, we rely on appropriate safeguards for these transfers.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    content: (
      <p>
        We keep enquiry details for as long as we are discussing a trip with you, and booking records for as long as we need them to deliver your trip and meet legal and accounting requirements. After that we delete or anonymise them.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: (
      <p>
        This site does not use advertising or analytics cookies. If that changes, we will update this policy and ask for your consent where the law requires it.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    content: (
      <>
        <p>You can ask us at any time to:</p>
        <ul>
          <li>see the personal data we hold about you;</li>
          <li>correct anything that is wrong;</li>
          <li>delete your data, where we no longer need to keep it;</li>
          <li>stop or limit how we use it, or withdraw your consent;</li>
          <li>give you a copy of your data in a portable format.</li>
        </ul>
        <p>
          Email {mail} and we will reply within one month. You also have the right to complain to the Data Protection Authority of Sri Lanka or, if you are in the EU or UK, to your local data protection authority.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: <p>If we change this policy, we will update the date at the top of this page.</p>,
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      description="How Soul Travel Sri Lanka collects, uses and protects your personal information."
      intro="What we collect when you use this site or plan a trip with us, why we need it, and what you can ask us to do with it."
      sections={sections}
    />
  )
}
