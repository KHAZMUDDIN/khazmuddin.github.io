import { experience } from '../data/experience'
import Section, { Reveal } from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" tone="bg-white">
      {experience.map((job) => (
        <Reveal key={job.role + job.organisation} className="grid gap-6 border-t border-ink/20 py-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="font-serif text-3xl">{job.role} – {job.organisation}</h3>
            <p className="mt-2 text-sm text-slate">{job.period}</p>
          </div>
          <ul className="list-disc space-y-3 pl-5 leading-7 text-slate marker:text-muted">
            {job.responsibilities.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </Reveal>
      ))}
    </Section>
  )
}
