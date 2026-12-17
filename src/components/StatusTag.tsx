import type { SkillStatus } from '../content/types'
import { statusInfo } from '../content/skills'

const styles: Record<SkillStatus | 'planned' | 'next' | 'done' | 'neutral', string> = {
  use: 'bg-sage-wash text-sage-ink border-sage/50',
  studying: 'bg-clay-wash text-clay-ink border-clay/40',
  assisted: 'bg-transparent text-ink-muted border-line border-dashed',
  planned: 'bg-transparent text-ink-muted border-ink-faint/60 border-dashed',
  next: 'bg-transparent text-clay-ink border-clay/50 border-dashed',
  done: 'bg-sage-wash text-sage-ink border-sage/50',
  neutral: 'bg-surface-2 text-ink-muted border-line',
}

const dots: Partial<Record<keyof typeof styles, string>> = {
  use: 'bg-sage-ink',
  studying: 'bg-clay',
  assisted: 'border border-ink-faint',
  planned: 'border border-ink-faint',
  done: 'bg-sage-ink',
  next: 'border border-clay',
}

/** Small pill that says how real/finished something is. */
export function StatusTag({ status, label, className = '' }: { status: keyof typeof styles; label?: string; className?: string }) {
  const text = label ?? (status in statusInfo ? statusInfo[status as SkillStatus].label : status)
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-wide ${styles[status]} ${className}`}>
      {dots[status] && <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} aria-hidden="true" />}
      {text}
    </span>
  )
}
