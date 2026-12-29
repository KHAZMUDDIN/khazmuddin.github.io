import { profile } from '../data/profile'
import { icons } from './Icons'
import SocialLinks, { configured, linkProps } from './SocialLinks'
import { Reveal } from './Section'

const buttons = [['email', 'Email'], ['linkedin', 'LinkedIn'], ['github', 'GitHub']]

export default function Contact() {
  const shown = buttons.filter(([key]) => configured.includes(key))
  return (
    <section id="contact" className="px-6 sm:px-10">
      <Reveal className="mx-auto max-w-5xl border-t-4 border-rule py-20 text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{profile.contact.heading}</h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted">{profile.contact.description}</p>
        {shown.length > 0 && (
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {shown.map(([key, label]) => {
              const Icon = icons[key]
              return (
                <a key={key} {...linkProps(key)} className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1">
                  <Icon /> {label}
                </a>
              )
            })}
          </div>
        )}
        {configured.length > 0 && (
          <div className="mt-20">
            <h3 className="mb-6 text-xs uppercase tracking-[0.3em]">Connect With Me</h3>
            <SocialLinks className="justify-center" />
          </div>
        )}
      </Reveal>
    </section>
  )
}
