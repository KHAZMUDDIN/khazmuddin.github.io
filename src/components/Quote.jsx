import { profile } from '../data/profile'
import { Reveal } from './Section'

export default function Quote() {
  return (
    <section aria-label="Quote" className="bg-ink px-6 py-32 text-center text-white sm:px-10 lg:py-48">
      <Reveal>
        <figure className="mx-auto max-w-5xl">
          <blockquote className="font-serif text-4xl italic leading-tight sm:text-6xl lg:text-7xl">“{profile.quote.text}”</blockquote>
          <figcaption className="mt-12 text-xs uppercase tracking-[0.3em] text-muted">{profile.quote.author}</figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
