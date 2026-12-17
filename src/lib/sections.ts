/** The homepage sections, in order. Used by the navbar and the terminal. */
export const sections = [
  { id: 'about', label: 'About', number: '01' },
  { id: 'skills', label: 'Skills', number: '02' },
  { id: 'projects', label: 'Projects', number: '03' },
  { id: 'education', label: 'Education', number: '04' },
  { id: 'journey', label: 'Journey', number: '05' },
  { id: 'community', label: 'Community', number: '06' },
  { id: 'terminal', label: 'Terminal', number: '07' },
  { id: 'contact', label: 'Contact', number: '08' },
] as const

export type SectionId = (typeof sections)[number]['id'] | 'top'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Smoothly scroll to a section on the homepage. */
export function scrollToSection(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  // Move keyboard focus to the section for screen-reader and keyboard users.
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

/** Turns a path in /public into a URL that works with the configured base path. */
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
