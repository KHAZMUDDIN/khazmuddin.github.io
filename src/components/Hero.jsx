import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { asset } from '../utils'
import SocialLinks from './SocialLinks'

export default function Hero() {
  return (
    <section id="top" className="relative flex flex-col bg-mist lg:block lg:h-svh lg:min-h-[640px]">
      <div className="relative z-10 flex flex-col justify-center px-6 pb-16 pt-32 sm:px-10 lg:h-full lg:w-[42%] lg:pb-10 lg:pr-4 xl:w-[46%]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-4 text-lg text-slate">{profile.greeting}</p>
          <h1 className="font-serif text-[clamp(3.75rem,7.6vw,8rem)] leading-[0.9] tracking-tight">{profile.name}</h1>
          <p className="mt-8 max-w-md text-sm font-semibold uppercase leading-6 tracking-[0.16em]">{profile.subtitle}</p>
          <p className="mt-5 max-w-md leading-7 text-slate">{profile.intro}</p>
          <SocialLinks className="mt-10" />
        </motion.div>
      </div>
      <div className="diagonal relative flex h-[75svh] min-h-[420px] items-end justify-center overflow-hidden bg-ink lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]">
        <motion.img src={asset(profile.portrait)} alt={`Portrait of ${profile.name}`}
          className="h-[86%] w-full object-contain object-bottom lg:pl-[12%]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }} />
      </div>
    </section>
  )
}
