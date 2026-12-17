import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { Terminal } from '../features/Terminal'

export function TerminalSection() {
  return (
    <section id="terminal" aria-labelledby="terminal-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <SectionHeader id="terminal" number="07" kicker="Terminal" title="Prefer the command line?">
            This is a working terminal. Type <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-clay-ink">help</code> to
            explore the portfolio, or use the shortcut buttons.
          </SectionHeader>
        </div>
        <Reveal className="lg:col-span-8">
          <Terminal />
        </Reveal>
      </div>
    </section>
  )
}
