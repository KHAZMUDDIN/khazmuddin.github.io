import { profile } from '../data/profile'
import Section, { Reveal } from './Section'

export default function About() {
  const [lead, ...rest] = profile.about
  return (
    <Section id="about" title="A Little About Me">
      <Reveal className="max-w-3xl">
        <p className="text-xl font-bold leading-8">{lead}</p>
        <div className="mt-8 space-y-5 text-lg leading-8 text-muted">
          {rest.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
    </Section>
  )
}
