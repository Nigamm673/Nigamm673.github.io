import { Award, Users } from 'lucide-react'
import { community } from '../content/community'
import { certifications } from '../content/certifications'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'

export function Community() {
  return (
    <section id="community" aria-labelledby="community-title" className="band border-y border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeader id="community" number="06" kicker="Community" title="Community and certifications." />

        {community.map((c) => (
          <Reveal key={c.organization}>
            <article className="grid overflow-hidden rounded-[2rem] border border-line bg-bg shadow-soft lg:grid-cols-12">
              <div className="paper-grain relative flex flex-col justify-between gap-10 bg-panel p-8 text-on-panel md:p-10 lg:col-span-5">
                <Users size={26} className="text-sage" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-panel/50">{c.period ?? 'Current'}</p>
                  <h3 className="mt-3 text-4xl leading-tight font-medium">{c.organization}</h3>
                  <p className="mt-2 text-on-panel/70">{c.fullName}</p>
                </div>
              </div>
              <div className="p-8 md:p-10 lg:col-span-7">
                <p className="inline-flex rounded-full bg-sage-wash px-3 py-1 font-mono text-xs text-sage-ink">{c.role}</p>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">{c.description}</p>
                <ul className="mt-6 space-y-3">
                  {c.contributions.map((x) => (
                    <li key={x} className="flex gap-3 text-ink">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}


        {certifications.length > 0 && (
          <div id="certifications" data-anchor className="mt-16 grid gap-8 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-4">
              <h3 className="flex items-center gap-3 text-3xl font-medium">
                <Award size={22} className="text-clay" aria-hidden="true" /> Certifications
              </h3>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <ul className="divide-y divide-line border-y border-line">
                {certifications.map((c) => (
                  <li key={c.title} className="flex flex-col gap-1.5 py-5">
                    {c.url
                      ? <a href={c.url} target="_blank" rel="noopener noreferrer" className="link-underline font-display text-xl">{c.title}</a>
                      : <span className="font-display text-xl">{c.title}</span>}
                    <span className="font-mono text-xs text-ink-faint">
                      {c.issuer} · {c.date}
                      {c.url && <> · <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-clay-ink underline underline-offset-2 hover:text-ink">verify</a></>}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
