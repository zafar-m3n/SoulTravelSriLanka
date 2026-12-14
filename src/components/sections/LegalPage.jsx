import Seo from '@/components/ui/Seo'

/* Shared shell for the legal pages: plain, readable, quiet. */
export default function LegalPage({ title, description, updated, children }) {
  return (
    <>
      <Seo title={title} description={description} />
      <article className="pt-16 pb-28 sm:pt-24">
        <div className="wrap">
          <header className="border-b border-ink/10 pb-10">
            <h1 className="text-headline">{title}</h1>
            <p className="mt-4 text-ink-soft">Last updated {updated}</p>
          </header>
          <div className="prose-legal mt-4 max-w-[68ch] text-[1.05rem]">{children}</div>
        </div>
      </article>
    </>
  )
}
