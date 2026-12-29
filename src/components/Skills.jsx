import { skills } from '../data/skills'
import Section, { Reveal } from './Section'

export default function Skills() {
  return (
    <Section id="expertise" title="What I Work With">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={(i % 2) * 0.1}>
            <article className="group h-full rounded-2xl border border-ink/15 p-8 transition duration-300 hover:-translate-y-1 hover:bg-ink hover:text-white sm:p-10">
              <h3 className="mb-6 font-serif text-3xl leading-tight">{group.title}</h3>
              <ul className="space-y-3 text-slate transition-colors group-hover:text-mist">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
