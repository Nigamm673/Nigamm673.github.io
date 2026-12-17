import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      className={`relative grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted transition-colors hover:border-ink/40 hover:text-ink ${className}`}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
    >
      <Sun size={16} className={`absolute transition-all duration-300 ${dark ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0'}`} aria-hidden="true" />
      <Moon size={16} className={`absolute transition-all duration-300 ${dark ? 'scale-50 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'}`} aria-hidden="true" />
    </button>
  )
}
