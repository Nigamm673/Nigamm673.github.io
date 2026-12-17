import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, CircleDashed } from 'lucide-react'
import { learningTracks } from '../content/learning'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'

/** Interactive learning journey: each track expands to show reached and next milestones. */
export function Journey() {
  const [open, setOpen] = useState<string | null>(learningTracks[0].id)

  return (
    <section id="journey" aria-labelledby="journey-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader id="journey" number="05" kicker="Learning journey" title={<>A map of where I am, <em className="font-light text-clay-ink">and where I’m going.</em></>}>
            Each track shows the milestones I’ve reached and the next ones I’m working towards. I update it as I go.
          </SectionHeader>
          <Reveal>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li className="flex items-center gap-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-sage-ink text-bg"><Check size={12} aria-hidden="true" /></span> Reached</li>
              <li className="flex items-center gap-3"><CircleDashed size={20} className="text-clay" aria-hidden="true" /> Next step</li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <ul className="divide-y divide-line border-y border-line">
            {learningTracks.map((t) => {
              const done = t.milestones.filter((m) => m.done).length
              const isOpen = open === t.id
              return (
                <li key={t.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : t.id)}
                      aria-expanded={isOpen}
                      aria-controls={`track-${t.id}`}
                      className="group flex w-full items-center gap-5 py-5 text-left"
                    >
                      <span className="flex-1">
                        <span className="block font-display text-2xl transition-colors group-hover:text-clay-ink">{t.title}</span>
                        <span className="block font-sans text-sm text-ink-muted">{t.summary}</span>
                      </span>
                      {/* One dot per milestone: filled = reached */}
                      <span className="hidden items-center gap-1.5 sm:flex" aria-label={`${done} of ${t.milestones.length} milestones reached`}>
                        {t.milestones.map((m, i) => (
                          <span key={i} className={`h-2 w-2 rounded-full ${m.done ? 'bg-sage-ink' : 'border border-clay'}`} />
                        ))}
                      </span>
                      <ChevronDown size={18} className={`shrink-0 text-ink-faint transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`track-${t.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ol className="relative mb-6 ml-2.5 space-y-4 border-l border-line pl-7">
                          {t.milestones.map((m) => (
                            <li key={m.label} className="relative">
                              <span className="absolute top-0.5 -left-[38px] grid h-5 w-5 place-items-center rounded-full bg-bg">
                                {m.done
                                  ? <span className="grid h-5 w-5 place-items-center rounded-full bg-sage-ink text-bg"><Check size={12} aria-hidden="true" /></span>
                                  : <CircleDashed size={20} className="text-clay" aria-hidden="true" />}
                              </span>
                              <span className={m.done ? 'text-ink' : 'text-ink-muted'}>{m.label}</span>
                              <span className="sr-only">{m.done ? ' (reached)' : ' (next step)'}</span>
                              {!m.done && <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-clay-ink">next</span>}
                            </li>
                          ))}
                        </ol>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
