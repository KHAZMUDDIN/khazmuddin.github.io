import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile'

const nav = [['About', 'about'], ['Education', 'education'], ['Expertise', 'expertise'], ['Experience', 'experience'], ['Works', 'works']]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
    }
  }, [])


  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-4 border-rule bg-white">
      <div className="flex h-20 items-center justify-between px-6 sm:px-10">
        <a href="#top" className="text-2xl font-extrabold" aria-label="Back to top">{profile.initials}</a>
        <nav aria-label="Main" className={`hidden items-center gap-4 text-[13px] lg:flex xl:gap-9 xl:text-sm`}>
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-muted transition hover:text-ink">{label}</a>
          ))}
          <a href="#contact" className="rounded-full border-2 border-ink px-4 py-2.5 text-xs xl:px-6 font-semibold tracking-widest transition hover:bg-ink hover:text-white">CONTACT ME</a>
        </nav>
        <button type="button" className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col gap-1 border-t border-line px-6 pb-8 pt-4 lg:hidden">
          {[...nav, ['Contact Me', 'contact']].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-3 text-lg">{label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
