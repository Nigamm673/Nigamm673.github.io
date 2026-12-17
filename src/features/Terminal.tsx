import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { profile } from '../content/profile'
import { skillCategories, statusInfo } from '../content/skills'
import { projects, plannedProjects } from '../content/projects'
import { university, courses } from '../content/education'
import { community } from '../content/community'
import { certifications } from '../content/certifications'
import { sections, scrollToSection } from '../lib/sections'
import { useTheme } from '../hooks/useTheme'

/* ------------------------------------------------------------------
   A small working terminal. Every answer is built from the same
   content files as the rest of the site, so it never goes out of date.
   ------------------------------------------------------------------ */

type Line = { id: number; kind: 'cmd' | 'out'; body: ReactNode }

const COMMANDS: Record<string, string> = {
  help: 'list available commands',
  about: 'who I am',
  skills: 'skills, grouped by category and status',
  projects: 'projects (completed, academic and planned)',
  education: 'university and courses',
  contact: 'how to reach me',
  community: 'community involvement and certifications',
  open: 'open a project page, e.g. "open 1"',
  goto: 'scroll to a section, e.g. "goto journey"',
  theme: 'switch theme: "theme dark" or "theme light"',
  clear: 'clear the screen',
}

const K = ({ children }: { children: ReactNode }) => <span className="text-clay">{children}</span>
const Dim = ({ children }: { children: ReactNode }) => <span className="text-[#8D9188]">{children}</span>
const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="underline decoration-[#9BAF9A]/60 underline-offset-4 hover:text-[#9BAF9A]"
    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
)

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIndex, setHIndex] = useState(-1)
  const idRef = useRef(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { setTheme } = useTheme()

  const push = (kind: Line['kind'], body: ReactNode) =>
    setLines((l) => [...l, { id: idRef.current++, kind, body }])

  useEffect(() => {
    push('out', (
      <span>
        Welcome to <K>nigam.sh</K>, an interactive way to explore this portfolio.
        <br />Type <K>help</K> to see what you can do, or try <K>about</K>.
      </span>
    ))
  }, [])

  // Keep the newest output in view (scrolls only inside the terminal, not the page).
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  function respond(raw: string): ReactNode | 'clear' {
    const [cmd, ...args] = raw.trim().split(/\s+/)
    const arg = args.join(' ').toLowerCase()
    switch (cmd.toLowerCase()) {
      case 'help':
        return (
          <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-0.5">
            {Object.entries(COMMANDS).map(([c, d]) => (<Fragment key={c}><K>{c}</K><Dim>{d}</Dim></Fragment>))}
            <span className="col-span-2 mt-2"><Dim>Tip: use ↑ / ↓ for history and Tab to autocomplete.</Dim></span>
          </div>
        )
      case 'about':
        return (
          <div className="space-y-2">
            <p><K>{profile.name}</K>, {profile.location}</p>
            <p>{profile.headline.join(' | ')}</p>
            <p><Dim>{profile.about[0]}</Dim></p>
            <p>{profile.objective}</p>
          </div>
        )
      case 'skills':
        return (
          <div className="grid gap-x-4 gap-y-1.5 sm:grid-cols-[13rem_1fr]">
            {skillCategories.map((c) => (
              <Fragment key={c.id}>
                <K>{c.label}</K>
                <span>
                  {c.skills.map((s) => s.name).join(', ')}{' '}
                  <Dim>[{[...new Set(c.skills.map((s) => statusInfo[s.status].label))].join(' / ')}]</Dim>
                </span>
              </Fragment>
            ))}
          </div>
        )
      case 'projects':
        return (
          <div className="space-y-1">
            {projects.map((p, i) => (
              <p key={p.slug}><K>[{i + 1}]</K> {p.title} <Dim>({p.status})</Dim></p>
            ))}
            <p className="pt-2"><Dim>Planned, not built yet:</Dim> {plannedProjects.map((p) => p.title).join(', ')}</p>
            <p className="pt-1"><Dim>Type</Dim> <K>open 1</K> <Dim>to read a project’s story.</Dim></p>
          </div>
        )
      case 'open': {
        const n = Number(arg)
        const p = Number.isInteger(n) ? projects[n - 1] : projects.find((x) => x.slug.includes(arg) && arg)
        if (!p) return <span>Usage: <K>open 1</K>, <K>open 2</K> or <K>open 3</K> (see <K>projects</K>)</span>
        setTimeout(() => navigate(`/projects/${p.slug}`), 350)
        return <span>Opening <K>{p.title}</K>…</span>
      }
      case 'education':
        return (
          <div className="space-y-1">
            <p><K>{university.name}</K> ({university.short}), {university.city}</p>
            <p>{university.degree} · {university.start} – {university.end} · {university.semester}</p>
            <p className="pt-1"><Dim>Courses:</Dim> {courses.map((c) => c.name).join(', ')}</p>
          </div>
        )
      case 'community':
        return (
          <div className="space-y-1">
            {community.map((c) => <p key={c.organization}><K>{c.organization}</K>, {c.role}. <Dim>{c.description}</Dim></p>)}
            {certifications.map((c) => <p key={c.title}><K>certificate</K> {c.title} <Dim>({c.issuer}, {c.date})</Dim></p>)}
          </div>
        )
      case 'contact':
        return (
          <div className="grid grid-cols-[6rem_1fr] gap-y-0.5 break-all">
            <K>email</K><A href={`mailto:${profile.email}`}>{profile.email}</A>
            <K>linkedin</K><A href={profile.links.linkedin}>{profile.links.linkedin.replace('https://www.', '')}</A>
            <K>github</K><A href={profile.links.github}>{profile.links.github.replace('https://', '')}</A>
            <K>location</K><span>{profile.location}</span>
          </div>
        )
      case 'goto': {
        const s = sections.find((x) => x.id === arg || x.label.toLowerCase() === arg)
        if (!s) return <span>Usage: <K>goto</K> {sections.map((x) => x.id).join(' | ')}</span>
        setTimeout(() => scrollToSection(s.id), 200)
        return <span>Scrolling to <K>{s.label}</K>…</span>
      }
      case 'theme':
        if (arg !== 'dark' && arg !== 'light') return <span>Usage: <K>theme dark</K> or <K>theme light</K></span>
        setTheme(arg)
        return <span>Theme set to <K>{arg}</K>.</span>
      case 'clear':
        return 'clear'
      case 'sudo':
        return <span>Nice try. This terminal only reads the portfolio, it can’t change anything.</span>
      case '':
        return null
      default:
        return <span>Command not found: <K>{cmd}</K>. Type <K>help</K> for the list.</span>
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const value = input
    setInput('')
    setHIndex(-1)
    if (value.trim()) setHistory((h) => [value, ...h].slice(0, 50))
    const result = respond(value)
    if (result === 'clear') { setLines([]); return }
    push('cmd', value)
    if (result) push('out', result)
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(hIndex + 1, history.length - 1)
      if (history[i] !== undefined) { setHIndex(i); setInput(history[i]) }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIndex - 1
      setHIndex(Math.max(i, -1))
      setInput(i >= 0 ? history[i] : '')
    } else if (e.key === 'Tab') {
      const match = Object.keys(COMMANDS).find((c) => input && c.startsWith(input.toLowerCase()))
      if (match) { e.preventDefault(); setInput(match + (['open', 'goto', 'theme'].includes(match) ? ' ' : '')) }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault(); setLines([])
    }
  }

  const quick = ['help', 'about', 'skills', 'projects', 'education', 'contact']

  return (
    <div className="overflow-hidden rounded-2xl border border-[#3A3E37] bg-[#161815] font-mono text-[13px] leading-relaxed text-[#E6E3DA] shadow-soft md:text-sm">
      <div className="flex items-center gap-2 border-b border-[#2C302B] bg-[#1E211D] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#C98268]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#D9C9A3]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#9BAF9A]" aria-hidden="true" />
        <span className="ml-3 text-xs text-[#8D9188]">nigam@portfolio: ~</span>
      </div>

      <div
        ref={scrollRef}
        className="h-[380px] space-y-3 overflow-y-auto p-5 md:h-[420px]"
        onClick={() => window.getSelection()?.toString() || inputRef.current?.focus({ preventScroll: true })}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((l) =>
          l.kind === 'cmd' ? (
            <p key={l.id}><span className="text-[#9BAF9A]">➜</span> <span className="text-[#8D9188]">~</span> {l.body}</p>
          ) : (
            <div key={l.id} className="text-[#D6D3CA]">{l.body}</div>
          ),
        )}
        <form onSubmit={submit} className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0"><span className="text-[#9BAF9A]">➜</span> <span className="text-[#8D9188]">~</span><span className="sr-only">Type a command</span></label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="type a command…"
            className="w-full bg-transparent text-[#F2EFE7] caret-[#C98268] outline-none placeholder:text-[#7E8279]"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-[#2C302B] px-4 py-3" aria-label="Quick commands">
        {quick.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => {
              const result = respond(q)
              if (result === 'clear') return setLines([])
              push('cmd', q); if (result) push('out', result)
            }}
            className="rounded-md border border-[#3A3E37] px-2.5 py-1 text-xs text-[#B3B6AD] transition-colors hover:border-[#C98268] hover:text-[#F2EFE7]"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
