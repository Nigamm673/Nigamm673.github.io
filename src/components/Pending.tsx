import { PenLine } from 'lucide-react'

/** Shown wherever real details haven't been added yet. Honest, not empty. */
export function Pending({ what = 'Details', className = '' }: { what?: string; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 font-mono text-xs text-ink-faint ${className}`}>
      <PenLine size={14} aria-hidden="true" />
      {what} to be added
    </p>
  )
}
