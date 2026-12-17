import type { ReactNode, MouseEventHandler } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-offset-4 select-none'
const variants: Record<Variant, string> = {
  primary: 'bg-ink text-bg hover:bg-clay hover:text-on-clay shadow-soft hover:-translate-y-0.5',
  secondary: 'border border-ink/80 text-ink hover:bg-ink hover:text-bg hover:-translate-y-0.5',
  ghost: 'text-ink-muted hover:text-ink',
}

interface Props {
  children: ReactNode
  href?: string
  onClick?: MouseEventHandler
  variant?: Variant
  external?: boolean
  download?: boolean | string
  className?: string
  ariaLabel?: string
  disabled?: boolean
}

/** A link or button that looks like a button. */
export function Button({ children, href, onClick, variant = 'primary', external, download, className = '', ariaLabel, disabled }: Props) {
  const cls = `${base} ${variants[variant]} ${disabled ? 'opacity-60 cursor-not-allowed hover:translate-y-0' : ''} ${className}`
  if (href && !disabled) {
    return (
      <a href={href} onClick={onClick} className={cls} aria-label={ariaLabel} download={download}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel} disabled={disabled} aria-disabled={disabled}>
      {children}
    </button>
  )
}
