import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, FileText, Mail, MapPin } from 'lucide-react'
import { profile } from '../content/profile'
import { NeuralBackground } from '../features/NeuralBackground'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { Button } from '../components/Button'
import { asset, scrollToSection } from '../lib/sections'

const ease = [0.22, 1, 0.36, 1] as const
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
})

export function Hero() {
  const socials = [
    { href: profile.links.linkedin, label: 'LinkedIn profile', icon: <LinkedinIcon size={18} /> },
    { href: profile.links.github, label: 'GitHub profile', icon: <GithubIcon size={18} /> },
    { href: `mailto:${profile.email}`, label: `Email ${profile.email}`, icon: <Mail size={18} aria-hidden="true" /> },
  ]

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-20 md:min-h-[100svh] md:pt-36 md:pb-24">
      <div className="graph-paper pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <NeuralBackground className="-z-10 opacity-60 md:opacity-100" />
      {/* Soft fade so the animation never competes with the text */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-bg/85 via-bg/60 to-transparent md:via-bg/30" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p {...fade(0.05)} className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/60 bg-sage-wash px-3 py-1 text-sage-ink normal-case tracking-normal">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage-ink" />
              </span>
              Open to AI/ML internships
            </span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{profile.location}</span>
          </motion.p>

          <motion.h1 {...fade(0.12)} id="hero-title" className="text-[clamp(3.2rem,9vw,6.75rem)] leading-[0.92] font-medium tracking-tight">
            Nigam
            <br />
            <span className="italic font-light text-clay-ink">Siddiqui</span>
            <span className="text-clay">.</span>
          </motion.h1>

          <motion.ul {...fade(0.22)} className="mt-7 flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[13px] text-ink-muted" aria-label="Professional headline">
            {profile.headline.map((h, i) => (
              <li key={h} className="flex items-center gap-2.5">
                {i > 0 && <span className="text-clay" aria-hidden="true">/</span>}
                {h}
              </li>
            ))}
          </motion.ul>

          <motion.p {...fade(0.3)} className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.38)} className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#/" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}>
              View projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
            {profile.resume ? (
              <Button variant="secondary" href={asset(profile.resume)} download="Nigam-Siddiqui-CV.pdf">
                <FileText size={16} aria-hidden="true" /> Download CV
              </Button>
            ) : (
              <Button variant="secondary" disabled ariaLabel="Resume coming soon">
                <FileText size={16} aria-hidden="true" /> Resume coming soon
              </Button>
            )}
          </motion.div>

          <motion.ul {...fade(0.46)} className="mt-10 flex items-center gap-2" aria-label="Contact links">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-muted transition-all hover:-translate-y-0.5 hover:border-ink hover:text-ink"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="relative mx-auto w-full max-w-[340px] lg:col-span-5 lg:mr-0 lg:ml-auto"
        >
          <Portrait />
        </motion.figure>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint transition-colors hover:text-ink md:flex"
      >
        Scroll
        <ArrowDown size={14} className="motion-safe:animate-bounce" aria-hidden="true" />
      </button>
    </section>
  )
}

/** Profile photo, or an elegant placeholder until a real photo is added in content/profile.ts */
function Portrait() {
  return (
    <>
      <div className="relative">
      {/* Offset "paper" plate behind the photo */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-surface md:translate-x-6 md:translate-y-6" aria-hidden="true" />
      <div className="absolute -top-3 -left-3 h-16 w-16 rounded-tl-[2rem] border-t-2 border-l-2 border-clay/70" aria-hidden="true" />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface-2 shadow-soft">
        {profile.photo ? (
          <div className="paper-grain relative h-full w-full bg-gradient-to-b from-surface-2 to-sage-wash/70">
            <div className="rule-dots absolute inset-0 opacity-50" aria-hidden="true" />
            <img src={asset(profile.photo)} alt={profile.photoAlt} className="relative h-full w-full object-cover object-bottom" width={800} height={1000} fetchPriority="high" />
          </div>
        ) : (
          <div className="paper-grain flex h-full w-full flex-col items-center justify-center gap-5 p-8 text-center" role="img" aria-label="Profile photo placeholder">
            <div className="rule-dots absolute inset-0 opacity-60" aria-hidden="true" />
            <span className="relative grid h-28 w-28 place-items-center rounded-full border border-line bg-bg font-display text-4xl text-ink-muted">
              {profile.initials}
            </span>
            <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">Photo coming soon</span>
          </div>
        )}
      </div>
      </div>
      <figcaption className="relative mt-8 flex items-center justify-between font-mono text-[11px] text-ink-faint md:mt-10">
        <span>fig. 1: {profile.name}</span>
        <span>BSCS · MAJU · ’28</span>
      </figcaption>
    </>
  )
}
