import { motion } from 'framer-motion'

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  )
}

export default function Section({ id, title, tone = 'bg-mist', children }) {
  return (
    <section id={id} className={`${tone} px-6 py-24 sm:px-10 lg:py-36`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="mb-14 max-w-3xl font-serif text-5xl leading-none tracking-tight sm:text-6xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
