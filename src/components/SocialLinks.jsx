import { socialLinks } from '../data/socialLinks'
import { icons } from './Icons'

const labels = { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email', scholar: 'Google Scholar', orcid: 'ORCID', x: 'X (Twitter)', instagram: 'Instagram' }

export const hrefFor = (key) => (key === 'email' ? `mailto:${socialLinks.email}` : socialLinks[key])
export const configured = Object.keys(labels).filter((k) => socialLinks[k]?.trim())
export const linkProps = (key) => ({
  href: hrefFor(key),
  ...(key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' }),
})

export default function SocialLinks({ tone = 'dark', className = '' }) {
  if (!configured.length) return null
  const colors = tone === 'dark'
    ? 'border-ink/25 text-ink hover:bg-ink hover:text-white'
    : 'border-white/25 text-white hover:bg-white hover:text-ink'
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {configured.map((key) => {
        const Icon = icons[key]
        return (
          <li key={key}>
            <a {...linkProps(key)} aria-label={labels[key]} title={labels[key]}
              className={`grid size-11 place-items-center rounded-full border transition duration-300 hover:-translate-y-1 ${colors}`}>
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
