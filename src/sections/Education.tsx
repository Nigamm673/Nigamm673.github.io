import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { university, timeline, courses } from '../content/education'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'

export function Education() {
  const ref = useRef<HTMLOListElement>(null)
  // The timeline line "draws" itself as you scroll through it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="education" aria-labelledby="education-title" className="band border-y border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeader id="education" number="04" kicker="Education" title="Studying Computer Science at MAJU." />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal className="mb-10 flex items-start gap-4 rounded-2xl border border-line bg-bg p-6 shadow-soft">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sage-wash text-sage-ink"><GraduationCap size={20} aria-hidden="true" /></span>
              <div>
                <p className="font-display text-xl">{university.name}</p>
                <p className="text-ink-muted">{university.degree}</p>
                <p className="mt-1 font-mono text-xs text-ink-faint">{university.start} – {university.end} · {university.city} · currently in {university.semester}</p>
              </div>
            </Reveal>

            <ol ref={ref} className="relative ml-3 space-y-10 pl-9" aria-label="Academic timeline">
              <span className="absolute top-2 bottom-2 left-0 w-px bg-line" aria-hidden="true" />
              <motion.span style={{ scaleY }} className="absolute top-2 bottom-2 left-0 w-px origin-top bg-clay" aria-hidden="true" />
              {timeline.map((t, i) => (
                <Reveal as="li" key={t.title} delay={i * 0.05} className="relative">
                  <span
                    className={`absolute top-1.5 -left-9 grid h-[14px] w-[14px] -translate-x-1/2 place-items-center rounded-full border-2 ${
                      t.state === 'current' ? 'border-clay bg-clay' : t.state === 'done' ? 'border-sage-ink bg-bg' : 'border-dashed border-ink-faint bg-bg'
                    }`}
                    aria-hidden="true"
                  >
                    {t.state === 'current' && <span className="absolute h-full w-full animate-ping rounded-full bg-clay/50" />}
                  </span>
                  <p className="font-mono text-xs text-ink-faint">{t.period}{t.state === 'current' && <span className="ml-2 text-clay-ink">● now</span>}{t.state === 'upcoming' && <span className="ml-2">(expected)</span>}</p>
                  <p className={`mt-1 font-display text-2xl ${t.state === 'upcoming' ? 'text-ink-muted' : ''}`}>{t.title}</p>
                  <p className="mt-1 text-ink-muted">{t.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">Course index</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {courses.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-4 py-3.5">
                    <span className="text-ink">
                      {c.name}
                      {'current' in c && c.current && <span className="ml-2 rounded-full bg-clay-wash px-2 py-0.5 font-mono text-[10px] text-clay-ink">this semester</span>}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-ink-faint">{c.area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
