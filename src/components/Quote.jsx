import { profile } from '../data/profile'

export default function Quote() {
  return (
    <section aria-label="Quote" className="px-6 sm:px-10">
      <figure className="mx-auto max-w-5xl border-t-4 border-rule py-16 text-center">
        <blockquote className="mx-auto max-w-3xl text-2xl font-bold leading-snug text-accent sm:text-3xl">“{profile.quote.text}”</blockquote>
        <figcaption className="mt-6 text-sm text-muted">{profile.quote.author}</figcaption>
      </figure>
    </section>
  )
}
