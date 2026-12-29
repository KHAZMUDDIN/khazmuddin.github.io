import { profile } from '../data/profile'
import { asset } from '../utils'
import SocialLinks from './SocialLinks'

export default function Hero() {
  return (
    <section id="top" className="px-6 pb-16 pt-32 sm:px-10 lg:pb-20 lg:pt-40">
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-muted">{profile.greeting}</p>
          <h1 className="mt-2 text-4xl font-extrabold uppercase leading-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-4 max-w-xl text-lg font-bold text-accent">{profile.subtitle}</p>
          <p className="mt-4 max-w-xl leading-7 text-muted">{profile.intro}</p>
          <SocialLinks className="mt-8 justify-center md:justify-start" />
        </div>
        <div className="w-52 shrink-0 border-2 border-ink p-1.5 lg:w-64">
          <img src={asset(profile.portrait)} alt={`Portrait of ${profile.name}`} className="aspect-[3/4] w-full object-cover object-top" />
        </div>
      </div>
    </section>
  )
}
