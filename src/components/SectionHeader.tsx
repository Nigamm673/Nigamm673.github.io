import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/** Notebook-style section heading: "§03 — Projects". */
export function SectionHeader({ number, kicker, title, children, id }: { number: string; kicker: string; title: ReactNode; children?: ReactNode; id: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="mb-5 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
        <span className="text-clay-ink">§{number}</span>
        <span className="h-px w-10 bg-line" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <h2 id={`${id}-title`} className="max-w-3xl text-4xl leading-[1.05] font-medium text-ink md:text-6xl">
        {title}
      </h2>
      {children && <div className="mt-5 max-w-2xl text-lg text-ink-muted">{children}</div>}
    </Reveal>
  )
}
