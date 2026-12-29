import { experience } from '../data/experience'
import Section, { Reveal } from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <Reveal key={job.role + job.organisation} className="grid gap-6 border-t border-line py-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="text-xl font-bold">{job.role} – {job.organisation}</h3>
            <p className="mt-2 text-sm text-muted">{job.period}</p>
          </div>
          <ul className="list-disc space-y-3 pl-5 leading-7 text-muted marker:text-muted">
            {job.responsibilities.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </Reveal>
      ))}
    </Section>
  )
}
