import { motion } from 'framer-motion'

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  )
}

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="px-6 sm:px-10">
      <div className="mx-auto max-w-5xl border-t-4 border-rule py-16 lg:py-20">
        <h2 className="mb-10 text-2xl font-extrabold sm:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  )
}
