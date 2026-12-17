import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink, ImageIcon, Info } from 'lucide-react'
import { projects } from '../content/projects'
import type { Project } from '../content/types'
import { GithubIcon } from '../components/BrandIcons'
import { Pending } from '../components/Pending'
import { Reveal } from '../components/Reveal'
import { StatusTag } from '../components/StatusTag'
import { Button } from '../components/Button'
import { ArchitectureDiagram } from '../features/ArchitectureDiagram'
import { asset } from '../lib/sections'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useEffect(() => {
    window.scrollTo(0, 0)
    if (project) document.title = `${project.title} | Nigam Siddiqui`
  }, [project])

  if (!project) return <NotFound />
  const next = projects[(index + 1) % projects.length]

  // Table of contents, built from whatever this project has.
  const toc = [
    ...(project.details ?? []).map((d) => ({ id: d.id, title: d.title })),
    ...(project.hasArchitectureDiagram ? [{ id: 'architecture', title: 'Architecture' }] : []),
    ...(project.workflow ? [{ id: 'workflow', title: 'Model workflow' }] : []),
    { id: 'story', title: 'Development story' },
    { id: 'screenshots', title: 'Screenshots' },
  ]

  return (
    <article className="pt-24 pb-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Link to="/" state={{ scrollTo: 'projects' }} className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-ink">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" /> All projects
        </Link>

        {/* Header */}
        <motion.header initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-10 grid gap-10 border-b border-line pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay-ink">{project.kind}</p>
            <h1 className="mt-4 text-5xl leading-[1.02] font-medium md:text-7xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-muted">{project.summary}</p>
          </div>
          <div className="space-y-6 self-end lg:col-span-4">
          <dl className="space-y-6">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">Status</dt>
              <dd className="mt-2"><StatusTag status={project.featured ? 'done' : 'neutral'} label={project.status} /></dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">Technologies</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.tech.length ? project.tech.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-muted">{t}</span>
                )) : <Pending what="Technologies" />}
              </dd>
            </div>
          </dl>
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && <Button href={project.liveUrl} external variant="primary"><ExternalLink size={16} aria-hidden="true" /> Visit live site</Button>}
              {!project.hideCodeLink && (project.githubUrl
                ? <Button href={project.githubUrl} external variant={project.liveUrl ? 'secondary' : 'primary'}><GithubIcon size={16} /> View code on GitHub</Button>
                : <Button disabled variant="secondary"><GithubIcon size={16} /> Code link coming soon</Button>)}
            </div>
          </div>
        </motion.header>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Sticky contents */}
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-28 space-y-2 border-l border-line pl-5 text-sm">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#/projects/${project.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="flex gap-3 text-ink-muted transition-colors hover:text-ink">
                    <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span>{t.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-20 lg:col-span-9">
            {project.myRole && (
              <Reveal>
                <div className="rounded-3xl border border-line bg-surface-2 p-7 md:p-9">
                  <h2 className="text-2xl font-medium">What I worked on</h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.myRole.map((r) => (
                      <li key={r} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />{r}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {project.details?.map((d) => (
              <Reveal key={d.id}>
                <section id={d.id} aria-labelledby={`${d.id}-h`}>
                  <h2 id={`${d.id}-h`} className="text-3xl font-medium md:text-4xl">{d.title}</h2>
                  {d.body.length > 0 && <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-muted">{d.body.map((p, i) => <p key={i}>{p}</p>)}</div>}
                  {d.list && (
                    <ul className="mt-5 space-y-3">
                      {d.list.map((item) => (
                        <li key={item} className="flex gap-3 text-[17px] leading-relaxed text-ink-muted">
                          <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />{item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {d.image && (
                    <figure className="mt-8">
                      <a href={asset(d.image.src)} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-soft md:p-8" aria-label={`Open full-size image: ${d.image.caption}`}>
                        <img src={asset(d.image.src)} alt={d.image.caption} loading="lazy" className="mx-auto h-auto w-full max-w-xl" />
                      </a>
                      <figcaption className="mt-3 font-mono text-xs text-ink-faint">{d.image.caption}</figcaption>
                    </figure>
                  )}
                </section>
              </Reveal>
            ))}

            {project.hasArchitectureDiagram && (
              <Reveal>
                <section id="architecture" aria-labelledby="architecture-h">
                  <h2 id="architecture-h" className="text-3xl font-medium md:text-4xl">Architecture</h2>
                  <p className="mt-4 text-lg text-ink-muted">Three parts, each with one job. Requests travel right; predictions travel back left.</p>
                  <div className="relative mt-8 overflow-hidden rounded-3xl border border-line bg-surface-2 p-6 md:p-10">
                    <div className="rule-dots absolute inset-0 opacity-50" aria-hidden="true" />
                    <ArchitectureDiagram className="relative" />
                  </div>
                </section>
              </Reveal>
            )}

            {project.workflow && (
              <Reveal>
                <section id="workflow" aria-labelledby="workflow-h">
                  <h2 id="workflow-h" className="text-3xl font-medium md:text-4xl">Model workflow</h2>
                  <ol className="relative mt-8 space-y-0">
                    {project.workflow.map((w, i) => (
                      <li key={w.title} className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-8 last:pb-0">
                        {i < project.workflow!.length - 1 && <span className="absolute top-11 bottom-0 left-[1.375rem] w-px bg-line" aria-hidden="true" />}
                        <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface-2 font-mono text-xs text-clay-ink">{i + 1}</span>
                        <div className="pt-2">
                          <p className="font-display text-xl">{w.title}</p>
                          <p className="mt-1 text-ink-muted">{w.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              </Reveal>
            )}

            <Story project={project} />

            <Reveal>
              <section id="screenshots" aria-labelledby="screenshots-h">
                <h2 id="screenshots-h" className="text-3xl font-medium md:text-4xl">Screenshots</h2>
                <ul className={`mt-8 grid gap-5 ${project.screenshots.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                  {project.screenshots.map((s, i) => (
                    <li key={i}>
                      <figure>
                        {s.src ? (
                          <a href={asset(s.src)} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-soft" aria-label={`Open full-size screenshot: ${s.caption}`}>
                            <img src={asset(s.src)} alt={s.caption} loading="lazy" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
                          </a>
                        ) : (
                          <div className="paper-grain flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-surface-2 text-ink-faint">
                            <ImageIcon size={26} aria-hidden="true" />
                            <span className="font-mono text-xs">Screenshot to be added</span>
                          </div>
                        )}
                        <figcaption className="mt-3 font-mono text-xs text-ink-faint">fig. {i + 1}: {s.caption}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            {project.disclosure && (
              <Reveal>
                <aside className="flex gap-4 rounded-2xl border border-line p-6 text-ink-muted">
                  <Info size={20} className="mt-0.5 shrink-0 text-sage-ink" aria-hidden="true" />
                  <p><span className="font-medium text-ink">A note on how this was built. </span>{project.disclosure}</p>
                </aside>
              </Reveal>
            )}
          </div>
        </div>

        {/* Next project */}
        <Link to={`/projects/${next.slug}`} className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-10">
          <span>
            <span className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">Next project</span>
            <span className="mt-2 block font-display text-3xl transition-colors group-hover:text-clay-ink md:text-5xl">{next.title}</span>
          </span>
          <ArrowRight size={32} className="shrink-0 text-ink-faint transition-all group-hover:translate-x-2 group-hover:text-clay" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

/** The development story: problem, approach, technologies, challenges, learned.
    Parts set to null in the content file are simply not shown. */
function Story({ project }: { project: Project }) {
  const s = project.story
  const parts: { label: string; content: string | string[] | null }[] = [
    { label: 'The problem', content: s.problem },
    { label: 'My approach', content: s.approach },
    { label: 'Technologies explored', content: s.technologies },
    { label: 'Challenges', content: s.challenges },
    { label: 'What I learned', content: s.learned },
  ]
  return (
    <Reveal>
      <section id="story" aria-labelledby="story-h">
        <h2 id="story-h" className="text-3xl font-medium md:text-4xl">Development story</h2>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {parts.filter((p) => p.content !== null).map((p, i) => (
            <li key={p.label} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
              <h3 className="flex items-baseline gap-3 font-display text-xl">
                <span className="font-mono text-xs text-clay-ink">{String(i + 1).padStart(2, '0')}</span>{p.label}
              </h3>
              <div className="text-ink-muted">
                {Array.isArray(p.content) ? (
                    <ul className="space-y-2">{p.content.map((c) => <li key={c} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-ink" aria-hidden="true" />{c}</li>)}</ul>
                ) : <p className="text-lg leading-relaxed">{p.content}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </Reveal>
  )
}
