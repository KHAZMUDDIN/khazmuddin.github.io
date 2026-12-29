import { profile } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t-4 border-rule px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-sm md:flex-row">
        <div className="text-center md:text-left">
          <p>Designed &amp; Built by {profile.name}</p>
          <p className="mt-1 text-muted">© {new Date().getFullYear()}</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}
