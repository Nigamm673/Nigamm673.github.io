import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'
const KEY = 'ns-theme'

function current(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/** Light/dark theme. The choice is saved in localStorage so it persists between visits. */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => (typeof document === 'undefined' ? 'light' : current()))

  // Keep every component in sync (e.g. the navbar toggle and the terminal "theme" command).
  useEffect(() => {
    const onChange = () => setThemeState(current())
    window.addEventListener('themechange', onChange)
    return () => window.removeEventListener('themechange', onChange)
  }, [])

  const setTheme = useCallback((t: Theme) => {
    document.documentElement.classList.toggle('dark', t === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#1A1C19' : '#F7F5EF')
    try { localStorage.setItem(KEY, t) } catch { /* storage may be blocked */ }
    window.dispatchEvent(new Event('themechange'))
  }, [])

  const toggle = useCallback(() => setTheme(current() === 'dark' ? 'light' : 'dark'), [setTheme])

  return { theme, setTheme, toggle }
}
