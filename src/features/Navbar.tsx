import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { sections } from '../lib/sections'
import { profile } from '../content/profile'
import { useSectionNav } from '../hooks/useSectionNav'
import { ThemeToggle } from './ThemeToggle'

const navItems = sections.filter((s) => s.id !== 'contact')

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')
  const goTo = useSectionNav()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently on screen.
  useEffect(() => {
    if (pathname !== '/') { setActive(''); return }
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  // Close the mobile menu with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const handle = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    goTo(id)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'border-b border-line bg-bg/92 backdrop-blur-md' : 'border-b border-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Main">
        <Link to="/" onClick={handle('top')} className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-bg transition-colors group-hover:bg-clay group-hover:text-on-clay">
            {profile.initials}
          </span>
          <span className="hidden font-display text-lg font-medium sm:inline">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((s) => (
            <li key={s.id}>
              <a
                href={`#/`}
                onClick={handle(s.id)}
                aria-current={active === s.id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${active === s.id ? 'text-ink' : 'text-ink-muted hover:text-ink'}`}
              >
                {active === s.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-surface" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#/" onClick={handle('contact')} className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-clay hover:text-on-clay md:inline-flex">
            Get in touch
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto bg-bg lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 pt-4 pb-10">
              {sections.map((s, i) => (
                <motion.li key={s.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <a href="#/" onClick={handle(s.id)} className="flex items-baseline gap-4 border-b border-line py-4">
                    <span className="font-mono text-xs text-clay-ink">§{s.number}</span>
                    <span className="font-display text-3xl">{s.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
