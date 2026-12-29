import { profile } from '../data/profile'
import Section, { Reveal } from './Section'

export default function About() {
  const [lead, ...rest] = profile.about
  return (
    <Section id="about" title="A Little About Me">
      <Reveal className="ml-auto max-w-3xl">
        <p className="font-serif text-3xl leading-snug sm:text-4xl">{lead}</p>
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate">
          {rest.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
    </Section>
  )
}
