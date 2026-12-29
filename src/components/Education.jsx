import { ArrowUpRight } from 'lucide-react'
import { education } from '../data/education'
import { asset } from '../utils'
import Section, { Reveal } from './Section'

export default function Education() {
  return (
    <Section id="education" title="Education & Academic Journey" tone="bg-white">
      <ol className="ml-7 border-l border-ink/20">
        {education.map((e) => (
          <li key={e.institution} className="relative pb-14 pl-14 last:pb-0 sm:pl-20">
            <div className="absolute -left-7 top-0 grid size-14 place-items-center overflow-hidden rounded-full bg-ink text-xs font-semibold text-white ring-8 ring-white">
              {e.logo ? <img src={asset(e.logo)} alt="" className="size-full bg-white object-contain p-1.5" /> : e.short}
            </div>
            <Reveal className="grid gap-3 lg:grid-cols-[14rem_1fr]">
              <p className="pt-1 text-sm text-slate">{e.period}</p>
              <div>
                <h3 className="font-serif text-3xl leading-tight">{e.institution}</h3>
                {e.degree && <p className="mt-2 font-semibold">{e.degree}</p>}
                {e.description && <p className="mt-3 max-w-2xl leading-7 text-slate">{e.description}</p>}
                {e.website && (
                  <a href={e.website} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 border-b border-ink text-sm">
                    Visit website <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
