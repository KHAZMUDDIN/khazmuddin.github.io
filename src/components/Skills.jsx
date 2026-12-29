import { skills } from '../data/skills'
import Section, { Reveal } from './Section'

export default function Skills() {
  return (
    <Section id="expertise" title="What I Work With">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={(i % 2) * 0.1}>
            <article className="h-full border border-line p-8 transition duration-300 hover:-translate-y-1 hover:border-ink">
              <h3 className="mb-6 text-xl font-bold leading-tight">{group.title}</h3>
              <ul className="space-y-3 text-muted">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
