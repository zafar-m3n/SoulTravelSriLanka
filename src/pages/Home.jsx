import Seo from '@/components/ui/Seo'
import Placeholder from '@/components/ui/Placeholder'

export default function Home() {
  return (
    <>
      <Seo />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="font-display text-4xl">Home</h1>
        <p className="mt-2 text-ink-600">Homepage design comes next.</p>
        <Placeholder label="Hero: train through the tea hills, Ella" ratio="16 / 9" className="mt-8 rounded-lg" />
      </section>
    </>
  )
}
