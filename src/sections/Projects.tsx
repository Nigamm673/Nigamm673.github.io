import { Link } from 'react-router-dom'
import { ArrowUpRight, FlaskConical, Lightbulb } from 'lucide-react'
import { projects, labNotes, plannedProjects } from '../content/projects'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { StatusTag } from '../components/StatusTag'
import { ArchitectureDiagram } from '../features/ArchitectureDiagram'
import { asset } from '../lib/sections'

export function Projects() {
  const featured = projects.find((p) => p.featured)!
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeader id="projects" number="03" kicker="Projects" title={<>Things I’ve built, <em className="font-light text-clay-ink">and what they taught me.</em></>}>
        Student and academic projects, presented as they are. Open any of them to read the story behind it: the problem, my approach, the challenges and what I learned.
      </SectionHeader>

      {/* ---------- Featured project ---------- */}
      <Reveal>
        <Link
          to={`/projects/${featured.slug}`}
          className="group relative block overflow-hidden rounded-[2rem] border border-line bg-surface-2 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-ink/30"
        >
          <div className="grid lg:grid-cols-12">
            <div className="p-7 md:p-12 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-clay-ink">Featured · {featured.kind}</span>
                <StatusTag status="done" label={featured.status} />
              </div>
              <h3 className="mt-6 text-4xl leading-tight font-medium md:text-5xl">{featured.title}</h3>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">{featured.summary}</p>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
                {featured.tech.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-ink-muted">{t}</li>
                ))}
              </ul>
              <span className="mt-10 inline-flex items-center gap-2 font-medium text-ink">
                Read the full project story
                <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
              </span>
            </div>
            <div className="relative flex items-center border-t border-line bg-bg/60 p-6 md:p-10 lg:col-span-6 lg:border-t-0 lg:border-l">
              <div className="rule-dots absolute inset-0 opacity-50" aria-hidden="true" />
              <ArchitectureDiagram className="relative w-full" />
            </div>
          </div>
        </Link>
      </Reveal>

      {/* ---------- Academic projects ---------- */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {others.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link to={`/projects/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line transition-all duration-300 hover:-translate-y-1 hover:bg-surface-2 hover:shadow-soft">
              {p.screenshots[0]?.src && (
                <div className="relative aspect-[2.1/1] overflow-hidden border-b border-line bg-surface-2">
                  <img
                    src={asset(p.screenshots[0].src)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-7 md:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">0{i + 2} · {p.kind}</span>
                  <ArrowUpRight size={20} className="shrink-0 text-ink-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-clay" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-3xl font-medium">{p.title}</h3>
                <p className="mt-3 flex-1 text-ink-muted">{p.summary}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <StatusTag status="neutral" label={p.status} />
                  {p.tech.map((t) => (
                    <span key={t} className="font-mono text-xs text-ink-faint">{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      {/* ---------- Deep learning lab notes (learning, not projects) ---------- */}
      <div id="experiments" data-anchor className="mt-24">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="flex items-center gap-3 text-3xl font-medium">
              <FlaskConical size={22} className="text-sage-ink" aria-hidden="true" /> Deep learning lab notes
            </h3>
            <p className="mt-2 max-w-2xl text-ink-muted">Topics I’m studying and experimenting with in Python. These are learning in progress, not finished projects.</p>
          </div>
          <StatusTag status="studying" label="Learning, not projects" />
        </Reveal>
        <Reveal>
          <ol className="grid overflow-hidden rounded-3xl border border-line sm:grid-cols-2 lg:grid-cols-3">
            {labNotes.map((n, i) => (
              <li key={n.topic} className="group relative -mt-px -ml-px border-t border-l border-line p-6 transition-colors hover:bg-sage-wash/60 md:p-7">
                <span className="font-mono text-[11px] text-ink-faint">note {String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 font-display text-xl">{n.topic}</p>
                <p className="mt-1.5 text-[15px] text-ink-muted">{n.note}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      {/* ---------- Planned ---------- */}
      <div className="mt-24">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="flex items-center gap-3 text-3xl font-medium">
              <Lightbulb size={22} className="text-clay" aria-hidden="true" /> On the drawing board
            </h3>
            <p className="mt-2 max-w-2xl text-ink-muted">Project ideas I plan to build next. None of these exist yet.</p>
          </div>
          <StatusTag status="planned" label="Planned" />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plannedProjects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06} className="flex h-full flex-col rounded-2xl border border-dashed border-ink-faint/50 p-6 transition-colors hover:border-clay">
                <StatusTag status="planned" label="Planned" className="self-start" />
                <p className="mt-5 font-display text-xl leading-snug">{p.title}</p>
                <p className="mt-2 text-[15px] text-ink-muted">{p.note}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
