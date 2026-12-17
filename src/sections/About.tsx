import { Compass, Sparkles } from 'lucide-react'
import { profile } from '../content/profile'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeader id="about" number="01" kicker="About" title={<>Learning how machines learn, <em className="font-light text-clay-ink">one layer at a time.</em></>} />

      <div className="grid gap-12 lg:grid-cols-12">
        {/* Margin notes */}
        <Reveal className="lg:col-span-4">
          <dl className="space-y-5 border-l-2 border-clay/60 pl-6 lg:sticky lg:top-28">
            {profile.facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">{f.label}</dt>
                <dd className="mt-1 font-display text-lg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="space-y-6 text-lg leading-relaxed text-ink-muted lg:col-span-8">
          {profile.about.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={i === 0 ? 'text-xl leading-relaxed text-ink md:text-2xl md:leading-snug' : ''}>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Currently exploring + philosophy */}
      <div className="mt-24 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h3 className="mb-6 flex items-center gap-3 text-2xl font-medium">
            <Compass size={20} className="text-clay" aria-hidden="true" /> Currently exploring
          </h3>
          <ol className="divide-y divide-line border-y border-line">
            {profile.currentlyExploring.map((c, i) => (
              <li key={c.title} className="group grid grid-cols-[2.5rem_1fr] gap-x-4 py-5 transition-colors">
                <span className="font-mono text-xs text-ink-faint transition-colors group-hover:text-clay-ink">0{i + 1}</span>
                <div>
                  <p className="font-display text-xl transition-transform duration-300 group-hover:translate-x-1">{c.title}</p>
                  <p className="mt-1 text-ink-muted">{c.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <figure className="paper-grain relative h-full rounded-3xl bg-panel p-8 text-on-panel md:p-10">
            <Sparkles size={20} className="text-clay" aria-hidden="true" />
            <h3 className="mt-6 text-2xl font-medium">Learning philosophy</h3>
            <blockquote className="mt-5 space-y-4 text-[17px] leading-relaxed text-on-panel/80">
              {profile.philosophy.map((p, i) => <p key={i}>{p}</p>)}
            </blockquote>
            <figcaption className="mt-8 font-mono text-xs text-on-panel/50">Understand → experiment → build → learn from mistakes</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
