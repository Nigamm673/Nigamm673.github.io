import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skillCategories, statusInfo } from '../content/skills'
import type { SkillStatus } from '../content/types'
import { SectionHeader } from '../components/SectionHeader'
import { StatusTag } from '../components/StatusTag'
import { Reveal } from '../components/Reveal'

/** Clickable skill explorer: pick a category on the left, see honest details on the right. */
export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id)
  const active = skillCategories.find((c) => c.id === activeId)!

  const onKey = (e: React.KeyboardEvent, index: number) => {
    // Arrow keys move between tabs (standard accessible tab behaviour)
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = skillCategories[(index + dir + skillCategories.length) % skillCategories.length]
    setActiveId(next.id)
    document.getElementById(`skill-tab-${next.id}`)?.focus()
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="band border-y border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeader id="skills" number="02" kicker="Skills" title="What I can use, and what I’m still learning.">
          No percentages or star ratings. Each skill carries a tag that says plainly where I stand with it.
        </SectionHeader>

        {/* Legend */}
        <Reveal>
          <ul className="mb-10 flex flex-wrap gap-x-6 gap-y-3" aria-label="Skill status legend">
            {(Object.keys(statusInfo) as SkillStatus[]).map((s) => (
              <li key={s} className="flex items-center gap-3 text-sm text-ink-muted">
                <StatusTag status={s} />
                <span className="hidden sm:inline">{statusInfo[s].description}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div role="tablist" aria-label="Skill categories" aria-orientation="vertical"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {skillCategories.map((c, i) => {
              const selected = c.id === activeId
              return (
                <button
                  key={c.id}
                  id={`skill-tab-${c.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="skill-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(c.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`group relative flex shrink-0 items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition-colors lg:px-5 lg:py-4 ${selected ? 'text-bg' : 'text-ink-muted hover:bg-surface hover:text-ink'}`}
                >
                  {selected && <motion.span layoutId="skill-tab-bg" className="absolute inset-0 -z-0 rounded-2xl bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative z-10 whitespace-nowrap font-medium">{c.label}</span>
                  <span className={`relative z-10 hidden font-mono text-xs lg:inline ${selected ? 'text-bg/80' : 'text-ink-faint'}`}>{String(c.skills.length).padStart(2, '0')}</span>
                </button>
              )
            })}
          </div>

          <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active.id}`} className="min-h-[360px] rounded-3xl border border-line bg-bg p-6 shadow-soft md:p-10 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                <h3 className="text-3xl font-medium">{active.label}</h3>
                <p className="mt-2 max-w-xl text-ink-muted">{active.description}</p>
                <ul className="mt-8 divide-y divide-line">
                  {active.skills.map((s, i) => (
                    <motion.li key={s.name} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}
                      className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6">
                      <div>
                        <p className="font-display text-xl">{s.name}</p>
                        <p className="mt-1 text-[15px] text-ink-muted">{s.note}</p>
                      </div>
                      <StatusTag status={s.status} className="justify-self-start sm:mt-1" />
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
