import QuoteForm from '@/components/form/QuoteForm'

/* The quote request, used at the end of every main page: a heading and the form. */
export default function PlanSection({ defaultPackage, title = 'Tell us when you’re coming' }) {
  return (
    <section id="plan" aria-labelledby="plan-title" className="relative scroll-mt-0 bg-night py-24 text-paper sm:py-32">
      <div className="wrap max-w-3xl!">
        <h2 id="plan-title" className="text-center text-headline">
          {title}
        </h2>
        <div className="mt-14">
          <QuoteForm defaultPackage={defaultPackage} />
        </div>
      </div>
    </section>
  )
}
