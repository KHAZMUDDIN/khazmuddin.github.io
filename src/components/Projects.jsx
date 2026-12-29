import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { asset } from '../utils'
import Section, { Reveal } from './Section'

function Card({ p, index }) {
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 transition-colors hover:border-white/50 ${p.featured ? '' : 'md:text-sm'}`}>
      <div className="relative aspect-[16/9] overflow-hidden bg-[#111]">
        {p.thumbnail ? (
          <img src={asset(p.thumbnail)} alt="" loading="lazy" className="size-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <span aria-hidden="true" className="absolute bottom-2 right-6 font-serif text-[8rem] leading-none text-white/10">{String(index + 1).padStart(2, '0')}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{p.category}</p>
        <h3 className="mt-4 font-serif text-3xl leading-tight">{p.title}</h3>
        <p className="mt-4 leading-7 text-mist">{p.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2 text-xs">
          {p.tags?.map((t) => <li key={t} className="rounded-full border border-white/20 px-3 py-1">{t}</li>)}
        </ul>
        {(p.github || p.demo) && (
          <div className="mt-auto flex gap-6 pt-8 text-sm">
            {[['GitHub', p.github], ['Live demo', p.demo]].filter(([, url]) => url).map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border-b border-white">
                {label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const sorted = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured))
  return (
    <Section id="works" title="Selected Works" tone="bg-ink text-white">
      <div className="grid gap-6 md:grid-cols-2">
        {sorted.map((p, i) => <Reveal key={p.title} delay={(i % 2) * 0.1}><Card p={p} index={i} /></Reveal>)}
      </div>
    </Section>
  )
}
